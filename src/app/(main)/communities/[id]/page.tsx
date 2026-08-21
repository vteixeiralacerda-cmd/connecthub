"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  Check,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Heart,
  Link2,
  MapPin,
  MessageCircle,
  PlayCircle,
  Send,
  Share2,
  Users,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  CATEGORY_STYLES,
  COMMUNITIES,
  getCommunityById,
  type Community,
} from "@/lib/mock-communities";
import { cn, formatCount } from "@/lib/utils";

type CommunityTab = "feed" | "membros" | "eventos" | "materiais";

type MemberRole = "Admin" | "Moderador(a)" | "Membro";

interface CommunityMember {
  id: string;
  name: string;
  title: string;
  role: MemberRole;
  online: boolean;
}

interface CommunityPost {
  id: string;
  author: string;
  headline: string;
  timeAgo: string;
  content: string;
  likes: number;
  comments: number;
  pinned?: boolean;
}

interface MaterialItem {
  id: string;
  kind: "pdf" | "video" | "link";
  title: string;
  meta: string;
}

interface CommunityEvent {
  id: string;
  title: string;
  dayLabel: string;
  monthLabel: string;
  time: string;
  mode: string;
  interested: number;
  online: boolean;
}

const MEMBERS: CommunityMember[] = [
  { id: "m1", name: "Ricardo Menezes", title: "Tech Lead · PicPay", role: "Admin", online: true },
  { id: "m2", name: "Carla Nogueira", title: "Product Designer · Conta Azul", role: "Moderador(a)", online: true },
  { id: "m3", name: "Diego Fontes", title: "Engenheiro de Dados · Stone", role: "Moderador(a)", online: false },
  { id: "m4", name: "Ana Beatriz Rocha", title: "Dev Front-end · TOTVS", role: "Membro", online: true },
  { id: "m5", name: "Bruno Cardoso", title: "Analista de Marketing · Pulse", role: "Membro", online: false },
  { id: "m6", name: "Helena Castilho", title: "Professora · USP", role: "Membro", online: false },
  { id: "m7", name: "Thiago Ramalho", title: "Front-end Engineer · Stone", role: "Membro", online: true },
  { id: "m8", name: "Isabela Freitas", title: "UX Researcher · Mercado Livre", role: "Membro", online: false },
  { id: "m9", name: "Paulo César Andrade", title: "CTO · Fintech Prime", role: "Membro", online: false },
];

const INITIAL_POSTS: CommunityPost[] = [
  {
    id: "p1",
    author: "Ricardo Menezes",
    headline: "Tech Lead · PicPay",
    timeAgo: "há 2 horas",
    content:
      "Pessoal, semana que vem teremos uma live sobre Server Components no Next.js 15. Deixem suas dúvidas nos comentários que eu respondo durante a transmissão. Quem participar ganha o material de apoio completo.",
    likes: 84,
    comments: 23,
    pinned: true,
  },
  {
    id: "p2",
    author: "Ana Beatriz Rocha",
    headline: "Dev Front-end · TOTVS",
    timeAgo: "há 5 horas",
    content:
      "Consegui minha primeira vaga plena depois de 8 meses estudando por aqui. As dicas de portfólio e os mocks de entrevista da comunidade fizeram toda a diferença. Obrigada a todos pelo apoio nessa jornada!",
    likes: 156,
    comments: 41,
  },
  {
    id: "p3",
    author: "Thiago Ramalho",
    headline: "Front-end Engineer · Stone",
    timeAgo: "há 1 dia",
    content:
      "Dica rápida de performance: usem o hook useOptimistic para atualizações otimistas em formulários. Reduzi bastante o boilerplate no projeto atual e a experiência do usuário melhorou demais.",
    likes: 67,
    comments: 12,
  },
  {
    id: "p4",
    author: "Helena Castilho",
    headline: "Professora · USP",
    timeAgo: "há 2 dias",
    content:
      "Compartilhando o material completo da minha aula sobre acessibilidade em componentes React. Temos muito a melhorar nesse assunto no Brasil. Feedbacks são sempre bem-vindos.",
    likes: 98,
    comments: 19,
  },
];

const MATERIALS: MaterialItem[] = [
  {
    id: "mat-1",
    kind: "pdf",
    title: "Guia de Preparação para Entrevistas Técnicas",
    meta: "PDF · 2,4 MB · atualizado há 3 dias",
  },
  {
    id: "mat-2",
    kind: "video",
    title: "Workshop: Testes com Testing Library (gravação)",
    meta: "Vídeo · 1h 12min · membros",
  },
  {
    id: "mat-3",
    kind: "link",
    title: "Roadmap de Estudos Front-end 2026",
    meta: "Link externo · atualizado há 1 semana",
  },
];

const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: "ce-1",
    title: "Live: Arquitetura Front-end em 2026",
    dayLabel: "27",
    monthLabel: "AGO",
    time: "19:00 – 20:30",
    mode: "Online · Transmissão ao vivo",
    interested: 234,
    online: true,
  },
  {
    id: "ce-2",
    title: "Coffee & Code São Paulo",
    dayLabel: "02",
    monthLabel: "SET",
    time: "09:00 – 12:00",
    mode: "São Paulo, SP · Café Terraço",
    interested: 87,
    online: false,
  },
];

const TABS: { id: CommunityTab; label: string }[] = [
  { id: "feed", label: "Feed" },
  { id: "membros", label: "Membros" },
  { id: "eventos", label: "Eventos" },
  { id: "materiais", label: "Materiais" },
];

const ROLE_VARIANTS: Record<MemberRole, "primary" | "success" | "neutral"> = {
  Admin: "primary",
  "Moderador(a)": "success",
  Membro: "neutral",
};

const MATERIAL_ICONS = {
  pdf: { icon: FileText, classes: "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-300" },
  video: { icon: PlayCircle, classes: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-300" },
  link: { icon: Link2, classes: "bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-300" },
};

interface DetailViewProps {
  community: Community;
}

function CommunityDetailView({ community }: DetailViewProps) {
  const router = useRouter();
  const styles = CATEGORY_STYLES[community.category];

  const [activeTab, setActiveTab] = useState<CommunityTab>("feed");
  const [isMember, setIsMember] = useState(community.defaultJoined);
  const [notificationsOn, setNotificationsOn] = useState(false);
  const [posts, setPosts] = useState<CommunityPost[]>(INITIAL_POSTS);
  const [postText, setPostText] = useState("");
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [interestedIds, setInterestedIds] = useState<Set<string>>(new Set(["ce-1"]));

  const tabCounts: Record<CommunityTab, number> = {
    feed: posts.length,
    membros: MEMBERS.length,
    eventos: COMMUNITY_EVENTS.length,
    materiais: MATERIALS.length,
  };

  function toggleMembership() {
    if (isMember) {
      setIsMember(false);
      setNotificationsOn(false);
      toast(`Você saiu da comunidade ${community.name}.`);
    } else {
      setIsMember(true);
      toast.success(`Bem-vindo(a) à comunidade ${community.name}!`);
    }
  }

  function toggleNotifications() {
    setNotificationsOn((prev) => {
      toast.success(prev ? "Notificações desativadas." : "Você será avisado(a) das novidades!");
      return !prev;
    });
  }

  function publishPost() {
    if (!postText.trim()) return;
    setPosts((prev) => [
      {
        id: `p-${Date.now()}`,
        author: "Mariana Costa",
        headline: "Designer de Produto · Freelancer",
        timeAgo: "agora",
        content: postText.trim(),
        likes: 0,
        comments: 0,
      },
      ...prev,
    ]);
    setPostText("");
    toast.success("Publicação enviada para a comunidade!");
  }

  function toggleLike(postId: string) {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(postId)) next.delete(postId);
      else next.add(postId);
      return next;
    });
  }

  function toggleInterest(eventId: string) {
    setInterestedIds((prev) => {
      const next = new Set(prev);
      if (next.has(eventId)) {
        next.delete(eventId);
        toast("Participação cancelada.");
      } else {
        next.add(eventId);
        toast.success("Presença confirmada! Você receberá os detalhes por e-mail.");
      }
      return next;
    });
  }

  function shareCommunity() {
    toast.success("Link da comunidade copiado!");
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-5xl px-4 py-6 lg:px-8 lg:py-8">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <div className={cn("relative overflow-hidden rounded-3xl bg-gradient-to-br", styles.gradient)}>
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
            <div className="absolute -bottom-16 left-1/3 h-44 w-44 rounded-full bg-black/10" />
            <div className="relative flex h-40 flex-col justify-between p-5 md:h-48 md:p-6">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => router.push("/communities")}
                  aria-label="Voltar para comunidades"
                  className="rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/30"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={toggleNotifications}
                  aria-label="Ativar notificações"
                  className={cn(
                    "rounded-full p-2 backdrop-blur transition",
                    notificationsOn
                      ? "bg-white text-surface-900"
                      : "bg-white/20 text-white hover:bg-white/30"
                  )}
                >
                  <Bell className={cn("h-4 w-4", notificationsOn && "fill-current")} />
                </button>
              </div>
              <div className="flex items-end gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-xl font-black text-surface-900 shadow-lg md:h-16 md:w-16 md:text-2xl">
                  {community.name.charAt(0)}
                </div>
                <div className="min-w-0 pb-1">
                  <h1 className="truncate text-xl font-extrabold text-white md:text-2xl">{community.name}</h1>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-white/85">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {formatCount(community.members)} membros
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
                      {community.onlineNow} online agora
                    </span>
                    <span className="hidden items-center gap-1 sm:inline-flex">
                      <CalendarDays className="h-3.5 w-3.5" />
                      desde {community.createdYear}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide",
                    styles.chip
                  )}
                >
                  {community.category}
                </span>
                {isMember && (
                  <Badge variant="success" dot>
                    Você é membro
                  </Badge>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-surface-600 dark:text-surface-400">
                {community.description}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant={isMember ? "outline" : "primary"}
                icon={isMember ? <Check className="h-4 w-4" /> : <Users className="h-4 w-4" />}
                onClick={toggleMembership}
              >
                {isMember ? "Membro" : "Entrar na comunidade"}
              </Button>
              <Button variant="ghost" onClick={shareCommunity} aria-label="Compartilhar comunidade" className="px-3">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        </motion.div>

        <Card padding="none" className="mt-5 flex gap-1 overflow-x-auto p-1.5 [scrollbar-width:none] [-ms-overflow-style:none]">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative flex-1 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold transition-colors sm:text-sm",
                activeTab === tab.id
                  ? "text-white"
                  : "text-surface-500 hover:text-surface-800 dark:text-surface-400 dark:hover:text-surface-200"
              )}
            >
              {activeTab === tab.id && (
                <motion.span
                  layoutId="community-tab-pill"
                  className="absolute inset-0 rounded-xl bg-brand-600 shadow-sm"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {tab.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                    activeTab === tab.id ? "bg-white/25" : "bg-surface-100 dark:bg-surface-800"
                  )}
                >
                  {tabCounts[tab.id]}
                </span>
              </span>
            </button>
          ))}
        </Card>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "feed" && (
              <div className="mt-5 space-y-4">
                <Card>
                  <div className="flex items-start gap-3">
                    <Avatar name="Mariana Costa" size="md" />
                    <div className="flex-1">
                      <Input
                        value={postText}
                        onChange={(event) => setPostText(event.target.value)}
                        placeholder="Compartilhe algo com a comunidade..."
                      />
                      <div className="mt-3 flex justify-end">
                        <Button
                          size="sm"
                          icon={<Send className="h-4 w-4" />}
                          disabled={!postText.trim()}
                          onClick={publishPost}
                        >
                          Publicar
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>

                {posts.map((post) => {
                  const liked = likedIds.has(post.id);
                  return (
                    <motion.div key={post.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <Card>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <Avatar name={post.author} size="lg" showOnline isOnline />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-bold text-surface-900 dark:text-surface-100">
                                {post.author}
                              </p>
                              <p className="truncate text-xs text-surface-400">
                                {post.headline} · {post.timeAgo}
                              </p>
                            </div>
                          </div>
                          {post.pinned && (
                            <Badge variant="warning" dot>
                              Fixado
                            </Badge>
                          )}
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-surface-700 dark:text-surface-300">
                          {post.content}
                        </p>
                        <div className="mt-4 flex items-center gap-5 border-t border-surface-100 pt-3 dark:border-surface-800">
                          <button
                            onClick={() => toggleLike(post.id)}
                            className={cn(
                              "inline-flex items-center gap-1.5 text-xs font-semibold transition-colors",
                              liked ? "text-rose-500" : "text-surface-400 hover:text-rose-500"
                            )}
                          >
                            <Heart className={cn("h-4 w-4", liked && "fill-current")} />
                            {post.likes + (liked ? 1 : 0)}
                          </button>
                          <button
                            onClick={() => toast("Os comentários chegam em breve!")}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-surface-400 transition-colors hover:text-brand-600"
                          >
                            <MessageCircle className="h-4 w-4" />
                            {post.comments}
                          </button>
                          <button
                            onClick={() => toast.success("Publicação compartilhada!")}
                            className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-surface-400 transition-colors hover:text-brand-600"
                          >
                            <Share2 className="h-4 w-4" />
                            Compartilhar
                          </button>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {activeTab === "membros" && (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {MEMBERS.map((member, index) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.04, 0.3) }}
                  >
                    <Card hover padding="none" className="flex h-full flex-col items-center p-5 text-center">
                      <Avatar name={member.name} size="xl" showOnline isOnline={member.online} />
                      <h3 className="mt-3 text-sm font-bold text-surface-900 dark:text-surface-100">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-surface-400">{member.title}</p>
                      <Badge variant={ROLE_VARIANTS[member.role]} className="mt-2">
                        {member.role}
                      </Badge>
                      <Button
                        size="sm"
                        variant="secondary"
                        icon={<MessageCircle className="h-4 w-4" />}
                        onClick={() => toast(`Abrindo conversa com ${member.name}...`)}
                        className="mt-4 w-full"
                      >
                        Mensagem
                      </Button>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === "eventos" && (
              <div className="mt-5 space-y-3">
                {COMMUNITY_EVENTS.map((event, index) => {
                  const interested = interestedIds.has(event.id);
                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.06 }}
                    >
                      <Card padding="none" className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                        <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-brand-50 leading-none dark:bg-brand-900/30">
                          <span className="text-xl font-extrabold text-brand-700 dark:text-brand-300">
                            {event.dayLabel}
                          </span>
                          <span className="mt-1 text-[10px] font-bold uppercase tracking-wide text-brand-500">
                            {event.monthLabel}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-sm font-bold text-surface-900 dark:text-surface-100">
                            {event.title}
                          </h3>
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-surface-500 dark:text-surface-400">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" />
                              {event.time}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              {event.online ? <Globe className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}
                              {event.mode}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Users className="h-3.5 w-3.5" />
                              {event.interested} interessados
                            </span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant={interested ? "secondary" : "primary"}
                          icon={interested ? <Check className="h-4 w-4" /> : <CalendarDays className="h-4 w-4" />}
                          onClick={() => toggleInterest(event.id)}
                          className="shrink-0"
                        >
                          {interested ? "Inscrito" : "Participar"}
                        </Button>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {activeTab === "materiais" && (
              <div className="mt-5 space-y-3">
                {MATERIALS.map((material, index) => {
                  const config = MATERIAL_ICONS[material.kind];
                  const IconComponent = config.icon;
                  return (
                    <motion.div
                      key={material.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.06 }}
                    >
                      <Card padding="none" className="flex items-center gap-4 p-4">
                        <span
                          className={cn(
                            "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
                            config.classes
                          )}
                        >
                          <IconComponent className="h-6 w-6" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-sm font-bold text-surface-900 dark:text-surface-100">
                            {material.title}
                          </h3>
                          <p className="truncate text-xs text-surface-400">{material.meta}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          aria-label={material.kind === "link" ? "Abrir material" : "Baixar material"}
                          onClick={() =>
                            material.kind === "link"
                              ? toast("Abrindo material...")
                              : toast.success("Download iniciado!")
                          }
                          className="shrink-0 px-3"
                        >
                          {material.kind === "link" ? (
                            <ExternalLink className="h-4 w-4" />
                          ) : (
                            <Download className="h-4 w-4" />
                          )}
                        </Button>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </AppLayout>
  );
}

export default function CommunityDetailPage() {
  const params = useParams();
  const communityId = typeof params.id === "string" ? params.id : "";
  const community = useMemo(() => getCommunityById(communityId) ?? COMMUNITIES[0], [communityId]);

  return <CommunityDetailView key={community.id} community={community} />;
}
