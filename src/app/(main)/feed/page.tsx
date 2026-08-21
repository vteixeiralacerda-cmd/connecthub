"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Bookmark,
  Calendar,
  Check,
  Heart,
  Image as ImageIcon,
  ImagePlus,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  PenLine,
  Send,
  Share2,
  TrendingUp,
  UserPlus,
  Users,
  Video,
  X,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useAuthStore } from "@/stores";
import { cn } from "@/lib/utils";

type FeedTab = "para-voce" | "seguindo" | "popular";
type MediaType = "none" | "image" | "video";

interface MockComment {
  id: string;
  author: string;
  title: string;
  text: string;
  timeAgo: string;
  likes: number;
}

interface MockPost {
  id: string;
  author: string;
  authorTitle: string;
  timeAgo: string;
  content: string;
  tags?: string[];
  image?: { gradient: string; label: string };
  likes: number;
  comments: MockComment[];
  following: boolean;
}

interface FeaturedPerson {
  id: string;
  name: string;
  title: string;
  followers: string;
}

interface TrendTopic {
  id: string;
  tag: string;
  posts: string;
  growth: string;
}

interface UpcomingEvent {
  id: string;
  day: string;
  month: string;
  title: string;
  location: string;
  attendees: number;
  online: boolean;
}

const FEED_TABS: { id: FeedTab; label: string }[] = [
  { id: "para-voce", label: "Para Você" },
  { id: "seguindo", label: "Seguindo" },
  { id: "popular", label: "Popular" },
];

const MEDIA_OPTIONS: { id: Exclude<MediaType, "none">; label: string; icon: typeof ImagePlus }[] = [
  { id: "image", label: "Imagem", icon: ImagePlus },
  { id: "video", label: "Vídeo", icon: Video },
];

const COMPOSER_ACTIONS = [
  { id: "image", label: "Imagem", icon: ImagePlus, color: "text-brand-500" },
  { id: "video", label: "Vídeo", icon: Video, color: "text-violet-500" },
  { id: "article", label: "Artigo", icon: PenLine, color: "text-amber-500" },
] as const;

const INITIAL_POSTS: MockPost[] = [
  {
    id: "p1",
    author: "Mariana Costa",
    authorTitle: "Product Designer Sênior | Nubank",
    timeAgo: "há 2 horas",
    content:
      "Depois de 8 meses de muito trabalho, nosso time acabou de lançar o novo design system do app!\n\nForam mais de 120 componentes documentados, 40 telas redesenhadas e muita colaboração entre engenharia e produto. O resultado: o tempo de desenvolvimento de novas features caiu 35%.\n\nQuem quiser trocar ideias sobre design systems escaláveis, estou à disposição nos comentários.",
    tags: ["DesignSystem", "ProductDesign", "Carreira"],
    image: {
      gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
      label: "Capa do projeto — Design System",
    },
    likes: 342,
    following: false,
    comments: [
      {
        id: "p1c1",
        author: "Ricardo Menezes",
        title: "Tech Lead | PicPay",
        text: "Parabéns, Mariana! A documentação de componentes é sempre o maior gargalo. Vocês usaram Storybook?",
        timeAgo: "há 1 hora",
        likes: 12,
      },
      {
        id: "p1c2",
        author: "Patrícia Lopes",
        title: "UX Designer | Porto Digital",
        text: "Que inspiração! Estou liderando uma iniciativa parecida na minha empresa e seus pontos sobre governança vão me ajudar demais.",
        timeAgo: "há 45 min",
        likes: 8,
      },
      {
        id: "p1c3",
        author: "Thiago Ramalho",
        title: "Front-end Engineer | Stone",
        text: "35% de redução no tempo de dev é um número impressionante. Vocês mediram antes/depois com qual método?",
        timeAgo: "há 20 min",
        likes: 5,
      },
    ],
  },
  {
    id: "p2",
    author: "Rafael Almeida",
    authorTitle: "Engenheiro de Software | Mercado Livre",
    timeAgo: "há 4 horas",
    content:
      "5 lições que aprendi migrando um monólito legado para microsserviços (do jeito difícil):\n\n1. Comece pela observabilidade, não pelo código\n2. Não transforme tudo em microsserviço — extraia apenas o que dói\n3. Contratos primeiro, implementação depois\n4. Feature flags são seus melhores amigos\n5. Documente a decisão, não só a arquitetura\n\nE você, o que adicionaria à lista?",
    tags: ["ArquiteturaDeSoftware", "CleanCode"],
    likes: 218,
    following: true,
    comments: [
      {
        id: "p2c1",
        author: "Marcela Duarte",
        title: "Engenheira de Backend | iFood",
        text: "O item 2 deveria estar gravado na parede de todo time. Já vi tanto over-engineering por causa disso...",
        timeAgo: "há 3 horas",
        likes: 19,
      },
      {
        id: "p2c2",
        author: "Paulo César Andrade",
        title: "CTO | Fintech Prime",
        text: "Excelente resumo. Eu adicionaria: invista em testes de contrato desde o dia um.",
        timeAgo: "há 2 horas",
        likes: 7,
      },
    ],
  },
  {
    id: "p3",
    author: "Juliana Ferreira",
    authorTitle: "Tech Recruiter | Itaú",
    timeAgo: "há 6 horas",
    content:
      "Pergunta sincera para a comunidade tech:\n\nNa sua opinião, o que pesa MAIS hoje numa contratação júnior?\n\n- Portfólio com projetos reais\n- Certificações e cursos\n- Habilidades comportamentais\n- Experiência anterior (mesmo que informal)\n\nEstou revisando nossos critérios de triagem e a resposta de vocês pode influenciar decisões reais. Vou compartilhar os resultados na próxima semana!",
    tags: ["RH", "VagasTech", "Carreira"],
    likes: 156,
    following: true,
    comments: [
      {
        id: "p3c1",
        author: "Letícia Amaral",
        title: "Dev Júnior | Em transição de carreira",
        text: "Como pessoa em transição, aposto tudo no portfólio. Certificações abrem portas, mas projetos mostram que eu entrego.",
        timeAgo: "há 5 horas",
        likes: 24,
      },
      {
        id: "p3c2",
        author: "Fernando Queiroz",
        title: "Engineering Manager | Gupy",
        text: "Comportamental, sem dúvida. Parte técnica a gente ensina, postura não.",
        timeAgo: "há 4 horas",
        likes: 31,
      },
      {
        id: "p3c3",
        author: "Aline Vasques",
        title: "QA Analyst | Zup Innovation",
        text: "Portfólio + comportamental. Meu último time contratou 3 devs exatamente assim.",
        timeAgo: "há 3 horas",
        likes: 9,
      },
    ],
  },
  {
    id: "p4",
    author: "Pedro Santos",
    authorTitle: "Cientista de Dados | iFood",
    timeAgo: "há 9 horas",
    content:
      "Oficialmente mestre!\n\nDefendi hoje minha dissertação sobre detecção de fraudes em pagamentos usando graph neural networks. Foram 2 anos intensos conciliando o mestrado com o trabalho em tempo integral.\n\nAos que acham impossível estudar enquanto trabalham: é difícil, mas com 1 hora por dia de consistência você chega lá. A prova sou eu.",
    tags: ["Mestrado", "DataScience", "GNN"],
    image: {
      gradient: "from-cyan-500 via-sky-500 to-blue-600",
      label: "Foto da defesa de dissertação",
    },
    likes: 489,
    following: true,
    comments: [
      {
        id: "p4c1",
        author: "Helena Castilho",
        title: "Docente | USP",
        text: "Orgulho de você, Pedro! Uma das melhores defesas que já acompanhei.",
        timeAgo: "há 8 horas",
        likes: 42,
      },
      {
        id: "p4c2",
        author: "Rodrigo Nascimento",
        title: "Data Scientist | Nubank",
        text: "Parabéns! Estou começando um projeto com GNN aqui na empresa, podemos trocar uma ideia?",
        timeAgo: "há 7 horas",
        likes: 11,
      },
    ],
  },
  {
    id: "p5",
    author: "Camila Rodrigues",
    authorTitle: "UX Writer | Freelancer",
    timeAgo: "há 12 horas",
    content:
      "Dica de ouro para quem está montando o portfólio de UX (vale para qualquer área criativa):\n\nNão mostre só o resultado final. Mostre o PROCESSO.\n\nRuim: \"Redesenhei o checkout e aumentou a conversão\"\nBom: \"Identifiquei via testes que 60% dos usuários abandonavam no passo 3. Reescrevi os microtextos, simplifiquei os campos e a conversão subiu 18%\"\n\nQuem contrata quer saber como você pensa, não só o que você entrega.",
    tags: ["UXWriting", "Portfolio", "DicasDeCarreira"],
    likes: 274,
    following: false,
    comments: [
      {
        id: "p5c1",
        author: "Gustavo Pinheiro",
        title: "Product Designer | Loja Integrada",
        text: "Salvando essa dica para a próxima revisão do meu portfólio. O formato antes/depois com números faz toda diferença.",
        timeAgo: "há 10 horas",
        likes: 15,
      },
      {
        id: "p5c2",
        author: "Renata Fonseca",
        title: "Content Designer | Banco Inter",
        text: "Concordo demais! Processo bem narrado vale mais que dez telas bonitas sem contexto.",
        timeAgo: "há 9 horas",
        likes: 13,
      },
    ],
  },
  {
    id: "p6",
    author: "Lucas Oliveira",
    authorTitle: "Fundador & CEO | AgroTrack",
    timeAgo: "há 1 dia",
    content:
      "É com enorme alegria que anuncio: a AgroTrack acaba de captar nossa rodada seed de R$ 4,5 milhões!\n\nComeçamos há 3 anos numa pequena cidade do interior de Goiás com a missão de levar tecnologia de precisão ao pequeno produtor. Hoje já somos 32 pessoas impactando mais de 1.800 fazendas.\n\nObrigado ao time que acredita nessa jornada. Isso é só o começo.",
    tags: ["Startup", "AgroTech", "Investimento"],
    image: {
      gradient: "from-emerald-500 via-green-500 to-lime-500",
      label: "Equipe AgroTrack — anúncio da rodada",
    },
    likes: 631,
    following: false,
    comments: [
      {
        id: "p6c1",
        author: "Débora Machado",
        title: "Analista de Venture Capital | KPTL",
        text: "Parabéns, Lucas! O crescimento de vocês no agro brasileiro tem sido impressionante de acompanhar.",
        timeAgo: "há 22 horas",
        likes: 27,
      },
      {
        id: "p6c2",
        author: "Eduardo Tavares",
        title: "CEO | AgriSmart",
        text: "Grande conquista! O mercado de agrotech precisa de mais histórias como a de vocês.",
        timeAgo: "há 20 horas",
        likes: 14,
      },
      {
        id: "p6c3",
        author: "Sofia Barreto",
        title: "Product Manager | Solinftec",
        text: "Muitos parabéns ao time todo! Se precisarem de apoio em produto, é só chamar.",
        timeAgo: "há 18 horas",
        likes: 6,
      },
    ],
  },
];

const FEATURED_PEOPLE: FeaturedPerson[] = [
  { id: "f1", name: "Fernanda Lima", title: "Head de Produto | Stone", followers: "8,4 mil seguidores" },
  { id: "f2", name: "Carlos Mendes", title: "Arquiteto de Soluções | AWS", followers: "12,1 mil seguidores" },
  { id: "f3", name: "Beatriz Souza", title: "Gerente de Marketing | Ambev", followers: "5,7 mil seguidores" },
  { id: "f4", name: "André Pereira", title: "Especialista em Dados | Petrobras", followers: "9,3 mil seguidores" },
];

const TRENDING_TOPICS: TrendTopic[] = [
  { id: "t1", tag: "#InteligênciaArtificial", posts: "12,4 mil publicações", growth: "+38%" },
  { id: "t2", tag: "#CarreiraEmTech", posts: "8,2 mil publicações", growth: "+21%" },
  { id: "t3", tag: "#MarketingDigital", posts: "6,7 mil publicações", growth: "+15%" },
  { id: "t4", tag: "#GestãoDeProjetos", posts: "5,1 mil publicações", growth: "+9%" },
  { id: "t5", tag: "#UXUIDesign", posts: "4,3 mil publicações", growth: "+12%" },
];

const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: "e1",
    day: "28",
    month: "AGO",
    title: "Meetup React & Next.js SP",
    location: "São Paulo, SP",
    attendees: 234,
    online: false,
  },
  {
    id: "e2",
    day: "05",
    month: "SET",
    title: "Webinar: Transição de Carreira para Dados",
    location: "Online",
    attendees: 512,
    online: true,
  },
];

interface PostCardProps {
  post: MockPost;
  index: number;
  liked: boolean;
  saved: boolean;
  expanded: boolean;
  draft: string;
  currentUserName: string;
  onToggleLike: () => void;
  onToggleSave: () => void;
  onToggleComments: () => void;
  onDraftChange: (value: string) => void;
  onSubmitComment: () => void;
}

function PostCard({
  post,
  index,
  liked,
  saved,
  expanded,
  draft,
  currentUserName,
  onToggleLike,
  onToggleSave,
  onToggleComments,
  onDraftChange,
  onSubmitComment,
}: PostCardProps) {
  const likeCount = post.likes + (liked ? 1 : 0);

  function handleShare() {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/feed/${post.id}`).catch(() => {});
    }
    toast.success("Link da publicação copiado!");
  }

  const actions = [
    {
      key: "like",
      label: "Curtir",
      icon: Heart,
      active: liked,
      activeClass: "bg-rose-50 text-rose-500 dark:bg-rose-500/10 dark:text-rose-400",
      onClick: onToggleLike,
    },
    {
      key: "comment",
      label: "Comentar",
      icon: MessageCircle,
      active: expanded,
      activeClass: "bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300",
      onClick: onToggleComments,
    },
    {
      key: "share",
      label: "Compartilhar",
      icon: Share2,
      active: false,
      activeClass: "",
      onClick: handleShare,
    },
    {
      key: "save",
      label: "Salvar",
      icon: Bookmark,
      active: saved,
      activeClass: "bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-300",
      onClick: onToggleSave,
    },
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.06, 0.3) }}
    >
      <Card padding="none" className="overflow-hidden">
        <div className="p-5 pb-3">
          <div className="flex items-start gap-3">
            <Avatar name={post.author} size="lg" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-surface-900 dark:text-surface-100">
                {post.author}
              </p>
              <p className="truncate text-xs text-surface-500 dark:text-surface-400">{post.authorTitle}</p>
              <p className="mt-0.5 text-xs text-surface-400">{post.timeAgo}</p>
            </div>
            <button
              className="rounded-lg p-1.5 text-surface-400 transition-colors hover:bg-surface-100 hover:text-surface-600 dark:hover:bg-surface-800"
              aria-label="Mais opções"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-surface-700 dark:text-surface-300">
            {post.content}
          </p>

          {post.tags && post.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {post.tags.map((tag) => (
                <span key={tag} className="cursor-pointer text-sm font-medium text-accent-600 hover:underline dark:text-accent-400">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {post.image && (
          <div className="px-5 pb-3">
            <div
              className={cn(
                "relative flex h-56 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br",
                post.image.gradient
              )}
            >
              <div className="flex flex-col items-center gap-2 text-white/95">
                <ImageIcon className="h-10 w-10 opacity-90" />
                <span className="px-4 text-center text-sm font-medium">{post.image.label}</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between px-5 pb-1 text-xs text-surface-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-rose-500">
              <Heart className="h-2.5 w-2.5 fill-white text-white" />
            </span>
            {likeCount} curtidas
          </span>
          <button onClick={onToggleComments} className="transition-colors hover:text-brand-600 hover:underline">
            {post.comments.length} comentários
          </button>
        </div>

        <div className="mx-5 grid grid-cols-4 gap-1 border-t border-surface-100 pt-1 dark:border-surface-800">
          {actions.map((action) => (
            <button
              key={action.key}
              onClick={action.onClick}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-xl px-1 py-2.5 text-xs font-semibold transition-colors sm:text-sm",
                action.active
                  ? action.activeClass
                  : "text-surface-500 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800"
              )}
            >
              <action.icon className={cn("h-5 w-5 shrink-0", action.active && action.key !== "comment" && "fill-current")} />
              <span className="hidden sm:inline">{action.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="comments"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="space-y-4 border-t border-surface-100 px-5 py-4 dark:border-surface-800">
                {post.comments.length === 0 && (
                  <p className="text-sm text-surface-400">Seja o primeiro a comentar.</p>
                )}

                {post.comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <Avatar name={comment.author} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="rounded-2xl rounded-tl-sm bg-surface-50 px-4 py-2.5 dark:bg-surface-800">
                        <p className="text-sm font-semibold text-surface-900 dark:text-surface-100">
                          {comment.author}
                          <span className="ml-2 text-xs font-normal text-surface-400">{comment.title}</span>
                        </p>
                        <p className="mt-1 text-sm text-surface-600 dark:text-surface-300">{comment.text}</p>
                      </div>
                      <div className="mt-1 flex items-center gap-4 pl-2 text-xs text-surface-400">
                        <span>{comment.timeAgo}</span>
                        <button className="font-medium transition-colors hover:text-brand-600">Responder</button>
                        <span className="inline-flex items-center gap-1">
                          <Heart className="h-3 w-3" /> {comment.likes}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    onSubmitComment();
                  }}
                  className="flex items-center gap-3 pt-1"
                >
                  <Avatar name={currentUserName} size="sm" />
                  <Input
                    value={draft}
                    onChange={(event) => onDraftChange(event.target.value)}
                    placeholder="Escreva um comentário..."
                    className="rounded-full py-2.5"
                    autoComplete="off"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={!draft.trim()}
                    className="shrink-0 rounded-full p-2.5"
                    aria-label="Enviar comentário"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.article>
  );
}

export default function FeedPage() {
  const user = useAuthStore((state) => state.user);
  const displayName = user?.name ?? "Você";

  const [posts, setPosts] = useState<MockPost[]>(INITIAL_POSTS);
  const [activeTab, setActiveTab] = useState<FeedTab>("para-voce");
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set(["p2"]));
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set(["p1"]));
  const [openComments, setOpenComments] = useState<Set<string>>(new Set());
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [mediaType, setMediaType] = useState<MediaType>("none");
  const [featuredFollowed, setFeaturedFollowed] = useState<Set<string>>(new Set(["f2"]));
  const [joinedEvents, setJoinedEvents] = useState<Set<string>>(new Set());

  const visiblePosts = useMemo(() => {
    if (activeTab === "seguindo") return posts.filter((post) => post.following);
    if (activeTab === "popular") return [...posts].sort((a, b) => b.likes - a.likes);
    return posts;
  }, [posts, activeTab]);

  function toggleSetItem(set: Set<string>, id: string): Set<string> {
    const next = new Set(set);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    return next;
  }

  function toggleLike(id: string) {
    setLikedIds((prev) => toggleSetItem(prev, id));
  }

  function toggleSave(id: string) {
    setSavedIds((prev) => toggleSetItem(prev, id));
  }

  function toggleComments(id: string) {
    setOpenComments((prev) => toggleSetItem(prev, id));
  }

  function toggleFeatured(id: string, name: string) {
    const willFollow = !featuredFollowed.has(id);
    setFeaturedFollowed((prev) => toggleSetItem(prev, id));
    if (willFollow) {
      toast.success(`Você agora segue ${name}.`);
    }
  }

  function toggleEvent(event: UpcomingEvent) {
    const willJoin = !joinedEvents.has(event.id);
    setJoinedEvents((prev) => toggleSetItem(prev, event.id));
    if (willJoin) {
      toast.success(`Inscrição confirmada: ${event.title}`);
    } else {
      toast(`Presença cancelada: ${event.title}`);
    }
  }

  function submitComment(postId: string) {
    const text = (commentDrafts[postId] ?? "").trim();
    if (!text) return;

    const newComment: MockComment = {
      id: `c-${Date.now()}`,
      author: displayName,
      title: "Profissional | ConectHub",
      text,
      timeAgo: "agora",
      likes: 0,
    };

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, comments: [...post.comments, newComment] } : post
      )
    );
    setCommentDrafts((prev) => ({ ...prev, [postId]: "" }));
    setOpenComments((prev) => new Set(prev).add(postId));
  }

  function publishPost() {
    const content = draft.trim();
    if (!content) return;

    const newPost: MockPost = {
      id: `user-${Date.now()}`,
      author: displayName,
      authorTitle: "Profissional | ConectHub",
      timeAgo: "agora mesmo",
      content,
      image:
        mediaType === "none"
          ? undefined
          : {
              gradient:
                mediaType === "image"
                  ? "from-brand-500 via-indigo-500 to-violet-500"
                  : "from-rose-500 via-pink-500 to-fuchsia-500",
              label:
                mediaType === "image"
                  ? "Imagem anexada à publicação"
                  : "Vídeo anexado à publicação",
            },
      likes: 0,
      comments: [],
      following: true,
    };

    setPosts((prev) => [newPost, ...prev]);
    setDraft("");
    setMediaType("none");
    setModalOpen(false);
    setActiveTab("para-voce");
    toast.success("Publicação criada com sucesso!");
  }

  function handleComposerAction(actionId: (typeof COMPOSER_ACTIONS)[number]["id"]) {
    if (actionId === "image" || actionId === "video") {
      setMediaType(actionId);
    }
    setModalOpen(true);
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 space-y-5">
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">
                Feed
              </h1>
              <p className="mt-1 text-sm text-surface-500">
                Atualizações dos profissionais e temas que você acompanha.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
              <Card padding="none" className="p-4">
                <div className="flex items-center gap-3">
                  <Avatar name={displayName} size="md" />
                  <button
                    onClick={() => setModalOpen(true)}
                    className="flex-1 rounded-full border border-surface-200 bg-surface-50 px-4 py-2.5 text-left text-sm text-surface-400 transition-colors hover:bg-surface-100 dark:border-surface-700 dark:bg-surface-800 dark:hover:bg-surface-700"
                  >
                    Compartilhe algo...
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-1 border-t border-surface-100 pt-3 dark:border-surface-800">
                  {COMPOSER_ACTIONS.map((action) => (
                    <button
                      key={action.id}
                      onClick={() => handleComposerAction(action.id)}
                      className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-surface-500 transition-colors hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800"
                    >
                      <action.icon className={cn("h-5 w-5", action.color)} />
                      {action.label}
                    </button>
                  ))}
                </div>
              </Card>
            </motion.div>

            <Card padding="none" className="flex gap-1 p-1.5">
              {FEED_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition-colors",
                    activeTab === tab.id
                      ? "text-white"
                      : "text-surface-500 hover:text-surface-800 dark:text-surface-400 dark:hover:text-surface-200"
                  )}
                >
                  {activeTab === tab.id && (
                    <motion.span
                      layoutId="feed-tab-pill"
                      className="absolute inset-0 rounded-xl bg-brand-600 shadow-sm"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </Card>

            <div className="space-y-5">
              {visiblePosts.map((post, index) => (
                <PostCard
                  key={post.id}
                  post={post}
                  index={index}
                  liked={likedIds.has(post.id)}
                  saved={savedIds.has(post.id)}
                  expanded={openComments.has(post.id)}
                  draft={commentDrafts[post.id] ?? ""}
                  currentUserName={displayName}
                  onToggleLike={() => toggleLike(post.id)}
                  onToggleSave={() => toggleSave(post.id)}
                  onToggleComments={() => toggleComments(post.id)}
                  onDraftChange={(value) =>
                    setCommentDrafts((prev) => ({ ...prev, [post.id]: value }))
                  }
                  onSubmitComment={() => submitComment(post.id)}
                />
              ))}
              {visiblePosts.length === 0 && (
                <Card padding="lg" className="text-center">
                  <p className="text-sm font-medium text-surface-500">
                    Nenhuma publicação por aqui ainda. Siga mais profissionais para ver atualizações.
                  </p>
                </Card>
              )}
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-20 space-y-5">
              <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                <Card padding="none" className="overflow-hidden">
                  <div className="px-5 pb-2 pt-5">
                    <h3 className="text-base font-bold text-surface-900 dark:text-surface-100">
                      Profissionais em destaque
                    </h3>
                    <p className="text-xs text-surface-400">Baseado no seu perfil e interações</p>
                  </div>
                  <div className="divide-y divide-surface-100 dark:divide-surface-800">
                    {FEATURED_PEOPLE.map((person) => {
                      const isFollowing = featuredFollowed.has(person.id);
                      return (
                        <div key={person.id} className="flex items-center gap-3 px-5 py-3">
                          <Avatar name={person.name} size="md" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-surface-900 dark:text-surface-100">
                              {person.name}
                            </p>
                            <p className="truncate text-xs text-surface-400">{person.title}</p>
                            <p className="text-[11px] text-surface-400">{person.followers}</p>
                          </div>
                          <Button
                            size="sm"
                            variant={isFollowing ? "secondary" : "primary"}
                            icon={isFollowing ? <Check className="h-3.5 w-3.5" /> : <UserPlus className="h-3.5 w-3.5" />}
                            onClick={() => toggleFeatured(person.id, person.name)}
                          >
                            {isFollowing ? "Seguindo" : "Seguir"}
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                  <button className="w-full border-t border-surface-100 py-3 text-sm font-semibold text-brand-600 transition-colors hover:bg-surface-50 dark:border-surface-800 dark:hover:bg-surface-800">
                    Ver mais profissionais
                  </button>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
                <Card padding="none">
                  <div className="px-5 pb-2 pt-5">
                    <h3 className="text-base font-bold text-surface-900 dark:text-surface-100">Tendências</h3>
                    <p className="text-xs text-surface-400">Assuntos em alta na sua rede</p>
                  </div>
                  <div className="space-y-1 px-3 pb-4">
                    {TRENDING_TOPICS.map((topic) => (
                      <button
                        key={topic.id}
                        className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-surface-50 dark:hover:bg-surface-800"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                          <TrendingUp className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-surface-800 dark:text-surface-200">
                            {topic.tag}
                          </span>
                          <span className="block text-xs text-surface-400">{topic.posts}</span>
                        </span>
                        <Badge variant="success">{topic.growth}</Badge>
                      </button>
                    ))}
                  </div>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <Card padding="none">
                  <div className="px-5 pb-2 pt-5">
                    <h3 className="text-base font-bold text-surface-900 dark:text-surface-100">Próximos eventos</h3>
                    <p className="text-xs text-surface-400">Conecte-se presencialmente</p>
                  </div>
                  <div className="space-y-3 px-5 pb-5">
                    {UPCOMING_EVENTS.map((event) => {
                      const isJoined = joinedEvents.has(event.id);
                      return (
                        <div key={event.id} className="flex gap-3">
                          <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-surface-200 dark:border-surface-700">
                            <span className="text-lg font-extrabold leading-none text-surface-900 dark:text-surface-100">
                              {event.day}
                            </span>
                            <span className="text-[10px] font-bold uppercase text-brand-600 dark:text-brand-400">
                              {event.month}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-surface-900 dark:text-surface-100">
                              {event.title}
                            </p>
                            <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-surface-400">
                              <MapPin className="h-3 w-3" /> {event.location}
                            </p>
                            <p className="inline-flex items-center gap-1 text-xs text-surface-400">
                              <Users className="h-3 w-3" /> {event.attendees} confirmados
                            </p>
                            <div className="mt-1.5 flex items-center gap-2">
                              <Badge variant={event.online ? "primary" : "success"} dot>
                                {event.online ? "Online" : "Presencial"}
                              </Badge>
                              <Button
                                size="sm"
                                variant={isJoined ? "secondary" : "outline"}
                                icon={<Calendar className="h-3.5 w-3.5" />}
                                onClick={() => toggleEvent(event)}
                                className="!px-2.5 !py-1 text-xs"
                              >
                                {isJoined ? "Inscrito" : "Participar"}
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </motion.div>
            </div>
          </aside>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Criar publicação"
        description="Compartilhe conquistas, dúvidas ou conhecimento com a sua rede."
        size="lg"
      >
        <div className="flex items-center gap-3">
          <Avatar name={displayName} size="lg" />
          <div>
            <p className="font-semibold text-surface-900 dark:text-surface-100">{displayName}</p>
            <Badge variant="neutral" className="mt-0.5">
              Visível para todos os profissionais
            </Badge>
          </div>
        </div>

        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rows={6}
          maxLength={3000}
          autoFocus
          placeholder="Sobre o que você quer falar?"
          className="mt-4 w-full resize-none rounded-xl border border-surface-200 bg-white p-4 text-[15px] text-surface-800 placeholder:text-surface-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-200"
        />

        {mediaType !== "none" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className={cn(
              "relative mt-3 flex h-44 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br text-white",
              mediaType === "image"
                ? "from-brand-500 via-indigo-500 to-violet-500"
                : "from-rose-500 via-pink-500 to-fuchsia-500"
            )}
          >
            <div className="flex flex-col items-center gap-2">
              {mediaType === "image" ? <ImageIcon className="h-8 w-8" /> : <Video className="h-8 w-8" />}
              <span className="text-sm font-medium">
                {mediaType === "image" ? "Pré-visualização da imagem" : "Pré-visualização do vídeo"}
              </span>
            </div>
            <button
              onClick={() => setMediaType("none")}
              className="absolute right-3 top-3 rounded-lg bg-black/20 p-1.5 backdrop-blur transition-colors hover:bg-black/40"
              aria-label="Remover anexo"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          {MEDIA_OPTIONS.map((option) => (
            <button
              key={option.id}
              onClick={() => setMediaType(mediaType === option.id ? "none" : option.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
                mediaType === option.id
                  ? "border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300"
                  : "border-surface-200 text-surface-500 hover:border-brand-300 dark:border-surface-700 dark:text-surface-400"
              )}
            >
              <option.icon className="h-3.5 w-3.5" />
              {option.label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-surface-100 pt-4 dark:border-surface-800">
          <span className="text-xs text-surface-400">{draft.length}/3000 caracteres</span>
          <Button onClick={publishPost} disabled={!draft.trim()} iconRight={<Send className="h-4 w-4" />}>
            Publicar
          </Button>
        </div>
      </Modal>
    </AppLayout>
  );
}
