"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Inbox,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  UserMinus,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type NetworkTab = "sugestoes" | "conexoes" | "pendentes";

interface SuggestionUser {
  id: string;
  name: string;
  title: string;
  area: string;
  location: string;
  mutual: number;
  skills: string[];
}

interface ConnectionUser {
  id: string;
  name: string;
  title: string;
  lastActive: string;
  online: boolean;
}

interface PendingRequest {
  id: string;
  name: string;
  title: string;
  mutual: number;
  timeAgo: string;
}

const NETWORK_TABS: { id: NetworkTab; label: string }[] = [
  { id: "sugestoes", label: "Sugestões" },
  { id: "conexoes", label: "Conexões" },
  { id: "pendentes", label: "Pedidos Pendentes" },
];

const AREAS = [
  "Todas as áreas",
  "Tecnologia",
  "Design",
  "Marketing",
  "Vendas",
  "Finanças",
  "RH",
  "Saúde",
  "Educação",
];

const LOCATIONS = [
  "Todas as locações",
  "São Paulo, SP",
  "Rio de Janeiro, RJ",
  "Belo Horizonte, MG",
  "Curitiba, PR",
  "Porto Alegre, RS",
  "Salvador, BA",
  "Recife, PE",
  "Remoto",
];

const DISCOVER_CATEGORIES = [
  "Todas",
  "Tecnologia",
  "Design",
  "Marketing",
  "Vendas",
  "Finanças",
  "RH",
  "Saúde",
  "Educação",
];

const SUGGESTIONS: SuggestionUser[] = [
  {
    id: "s1",
    name: "Ana Beatriz Rocha",
    title: "Desenvolvedora Front-end | TOTVS",
    area: "Tecnologia",
    location: "São Paulo, SP",
    mutual: 14,
    skills: ["React", "TypeScript", "Next.js"],
  },
  {
    id: "s2",
    name: "Bruno Cardoso",
    title: "Analista de Marketing Digital | Agência Pulse",
    area: "Marketing",
    location: "Rio de Janeiro, RJ",
    mutual: 8,
    skills: ["SEO", "Google Ads", "Copywriting"],
  },
  {
    id: "s3",
    name: "Carla Nogueira",
    title: "Designer de Produto | Conta Azul",
    area: "Design",
    location: "Curitiba, PR",
    mutual: 21,
    skills: ["Figma", "UX Research", "Prototipação"],
  },
  {
    id: "s4",
    name: "Diego Fontes",
    title: "Engenheiro de Dados | Stone",
    area: "Tecnologia",
    location: "Belo Horizonte, MG",
    mutual: 5,
    skills: ["Python", "SQL", "Airflow"],
  },
  {
    id: "s5",
    name: "Eduarda Martins",
    title: "Recrutadora de TI | Gupy",
    area: "RH",
    location: "Remoto",
    mutual: 11,
    skills: ["Tech Hiring", "Onboarding", "Employer Branding"],
  },
  {
    id: "s6",
    name: "Felipe Barbosa",
    title: "Gerente de Vendas | RD Station",
    area: "Vendas",
    location: "São Paulo, SP",
    mutual: 3,
    skills: ["Vendas B2B", "CRM", "Negociação"],
  },
  {
    id: "s7",
    name: "Gabriela Torres",
    title: "Analista Financeira Sênior | Gerdau",
    area: "Finanças",
    location: "Porto Alegre, RS",
    mutual: 9,
    skills: ["FP&A", "Excel", "Power BI"],
  },
  {
    id: "s8",
    name: "Henrique Dias",
    title: "DevOps Engineer | CloudWalk",
    area: "Tecnologia",
    location: "Florianópolis, SC",
    mutual: 17,
    skills: ["Kubernetes", "AWS", "CI/CD"],
  },
  {
    id: "s9",
    name: "Isabela Freitas",
    title: "UX Researcher | Mercado Livre",
    area: "Design",
    location: "Remoto",
    mutual: 6,
    skills: ["Pesquisa com Usuários", "Testes de Usabilidade"],
  },
  {
    id: "s10",
    name: "João Pedro Alves",
    title: "Especialista em SEO | Hotmart",
    area: "Marketing",
    location: "Salvador, BA",
    mutual: 4,
    skills: ["SEO Técnico", "Content Strategy"],
  },
  {
    id: "s11",
    name: "Larissa Pinto",
    title: "Coordenadora de RH | iFood",
    area: "RH",
    location: "Campinas, SP",
    mutual: 12,
    skills: ["Gestão de Pessoas", "Cultura Organizacional"],
  },
  {
    id: "s12",
    name: "Marcos Vinícius Lima",
    title: "Consultor Financeiro Independente",
    area: "Finanças",
    location: "Rio de Janeiro, RJ",
    mutual: 7,
    skills: ["Investimentos", "Planejamento Financeiro"],
  },
  {
    id: "s13",
    name: "Natália Campos",
    title: "Fisioterapeuta | Clínica Movimento",
    area: "Saúde",
    location: "Brasília, DF",
    mutual: 2,
    skills: ["RPG", "Reabilitação Esportiva"],
  },
  {
    id: "s14",
    name: "Otávio Nunes",
    title: "Professor de Inglês | Cultura Inglesa",
    area: "Educação",
    location: "Recife, PE",
    mutual: 5,
    skills: ["IELTS", "Business English"],
  },
];

const INITIAL_CONNECTIONS: ConnectionUser[] = [
  { id: "c1", name: "Ricardo Menezes", title: "Tech Lead | PicPay", lastActive: "online agora", online: true },
  { id: "c2", name: "Marcela Duarte", title: "Engenheira de Backend | iFood", lastActive: "há 5 min", online: true },
  { id: "c3", name: "Thiago Ramalho", title: "Front-end Engineer | Stone", lastActive: "há 30 min", online: true },
  { id: "c4", name: "Fernando Queiroz", title: "Engineering Manager | Gupy", lastActive: "há 2 horas", online: false },
  { id: "c5", name: "Helena Castilho", title: "Docente | USP", lastActive: "há 5 horas", online: false },
  { id: "c6", name: "Aline Vasques", title: "QA Analyst | Zup Innovation", lastActive: "ontem", online: false },
  { id: "c7", name: "Patrícia Lopes", title: "UX Designer | Porto Digital", lastActive: "há 3 dias", online: false },
  { id: "c8", name: "Paulo César Andrade", title: "CTO | Fintech Prime", lastActive: "há 1 semana", online: false },
];

const INITIAL_PENDING: PendingRequest[] = [
  {
    id: "r1",
    name: "Renata Bianchi",
    title: "Head de Growth | Hotmart",
    mutual: 11,
    timeAgo: "há 5 horas",
  },
  {
    id: "r2",
    name: "Sérgio Teixeira",
    title: "Product Manager | Loggi",
    mutual: 6,
    timeAgo: "há 1 dia",
  },
  {
    id: "r3",
    name: "Vinícius Teles",
    title: "Mobile Developer | PicPay",
    mutual: 3,
    timeAgo: "há 2 dias",
  },
  {
    id: "r4",
    name: "Priscila Monteiro",
    title: "Especialista em CX | Magazine Luiza",
    mutual: 8,
    timeAgo: "há 3 dias",
  },
];

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div className="relative w-full sm:w-52">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full appearance-none rounded-xl border border-surface-200 bg-white px-4 py-2.5 pr-10 text-sm font-medium text-surface-700 transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-200"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
    </div>
  );
}

export default function NetworkPage() {
  const [activeTab, setActiveTab] = useState<NetworkTab>("sugestoes");
  const [invitedIds, setInvitedIds] = useState<Set<string>>(new Set());
  const [connections, setConnections] = useState<ConnectionUser[]>(INITIAL_CONNECTIONS);
  const [pending, setPending] = useState<PendingRequest[]>(INITIAL_PENDING);
  const [searchQuery, setSearchQuery] = useState("");
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [areaFilter, setAreaFilter] = useState(AREAS[0]);
  const [locationFilter, setLocationFilter] = useState(LOCATIONS[0]);
  const [discoverCategory, setDiscoverCategory] = useState("Todas");

  const filteredSuggestions = useMemo(() => {
    return SUGGESTIONS.filter((user) => {
      const matchesArea = areaFilter === "Todas as áreas" || user.area === areaFilter;
      const matchesLocation =
        locationFilter === "Todas as locações" || user.location === locationFilter;
      return matchesArea && matchesLocation;
    });
  }, [areaFilter, locationFilter]);

  const filteredConnections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return connections.filter((connection) => {
      const matchesQuery =
        !query ||
        connection.name.toLowerCase().includes(query) ||
        connection.title.toLowerCase().includes(query);
      const matchesOnline = !onlineOnly || connection.online;
      return matchesQuery && matchesOnline;
    });
  }, [connections, searchQuery, onlineOnly]);

  const discoverUsers = useMemo(() => {
    if (discoverCategory === "Todas") return SUGGESTIONS;
    return SUGGESTIONS.filter((user) => user.area === discoverCategory);
  }, [discoverCategory]);

  function toggleInvite(user: SuggestionUser) {
    if (invitedIds.has(user.id)) return;
    setInvitedIds((prev) => new Set(prev).add(user.id));
    toast.success(`Convite enviado para ${user.name}!`);
  }

  function acceptRequest(request: PendingRequest) {
    setPending((prev) => prev.filter((item) => item.id !== request.id));
    setConnections((prev) => [
      { id: `conn-${request.id}`, name: request.name, title: request.title, lastActive: "agora", online: true },
      ...prev,
    ]);
    toast.success(`Você e ${request.name} agora estão conectados!`);
  }

  function declineRequest(request: PendingRequest) {
    setPending((prev) => prev.filter((item) => item.id !== request.id));
    toast(`Pedido de ${request.name} recusado.`);
  }

  function removeConnection(connection: ConnectionUser) {
    setConnections((prev) => prev.filter((item) => item.id !== connection.id));
    toast(`${connection.name} foi removido(a) da sua rede.`);
  }

  function messageConnection(connection: ConnectionUser) {
    toast.success(`Abrindo conversa com ${connection.name}...`);
  }

  function clearFilters() {
    setAreaFilter(AREAS[0]);
    setLocationFilter(LOCATIONS[0]);
  }

  const tabCounts: Record<NetworkTab, number> = {
    sugestoes: SUGGESTIONS.length,
    conexoes: connections.length,
    pendentes: pending.length,
  };

  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">
            Minha rede
          </h1>
          <p className="mt-1 text-sm text-surface-500">
            Gerencie conexões, convites e descubra novos profissionais.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-5 grid grid-cols-3 gap-3"
        >
          {[
            { icon: Users, label: "Conexões", value: connections.length, color: "bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300" },
            { icon: UserPlus, label: "Pedidos pendentes", value: pending.length, color: "bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300" },
            { icon: Sparkles, label: "Sugestões", value: SUGGESTIONS.length, color: "bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300" },
          ].map((stat) => (
            <Card key={stat.label} padding="none" className="flex items-center gap-3 p-4">
              <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", stat.color)}>
                <stat.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xl font-extrabold leading-tight text-surface-900 dark:text-surface-50">
                  {stat.value}
                </p>
                <p className="truncate text-xs text-surface-400">{stat.label}</p>
              </div>
            </Card>
          ))}
        </motion.div>

        <Card padding="none" className="mt-5 flex gap-1 p-1.5">
          {NETWORK_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative flex-1 rounded-xl px-2 py-2 text-xs font-semibold transition-colors sm:text-sm",
                activeTab === tab.id
                  ? "text-white"
                  : "text-surface-500 hover:text-surface-800 dark:text-surface-400 dark:hover:text-surface-200"
              )}
            >
              {activeTab === tab.id && (
                <motion.span
                  layoutId="network-tab-pill"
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
            {activeTab === "sugestoes" && (
              <div className="mt-5 space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Select value={areaFilter} onChange={setAreaFilter} options={AREAS} />
                  <Select value={locationFilter} onChange={setLocationFilter} options={LOCATIONS} />
                  <span className="text-xs text-surface-400 sm:ml-auto">
                    {filteredSuggestions.length} profissional(is) encontrado(s)
                  </span>
                </div>

                {filteredSuggestions.length === 0 ? (
                  <Card padding="lg" className="border-dashed text-center">
                    <p className="text-sm font-medium text-surface-500">
                      Nenhum profissional encontrado com esses filtros.
                    </p>
                    <Button variant="outline" size="sm" className="mt-3" onClick={clearFilters}>
                      Limpar filtros
                    </Button>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredSuggestions.map((user, index) => {
                      const invited = invitedIds.has(user.id);
                      return (
                        <motion.div
                          key={user.id}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: Math.min(index * 0.04, 0.3) }}
                        >
                          <Card hover padding="none" className="flex h-full flex-col items-center p-5 text-center">
                            <Badge variant="neutral" className="mb-3">
                              {user.area}
                            </Badge>
                            <Avatar name={user.name} size="xl" />
                            <h3 className="mt-3 text-sm font-bold text-surface-900 dark:text-surface-100">
                              {user.name}
                            </h3>
                            <p className="mt-0.5 line-clamp-2 min-h-[2.5rem] text-xs text-surface-500 dark:text-surface-400">
                              {user.title}
                            </p>
                            <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-surface-400">
                              <Users className="h-3 w-3" /> {user.mutual} conexões em comum
                            </p>
                            <p className="inline-flex items-center gap-1 text-[11px] text-surface-400">
                              <MapPin className="h-3 w-3" /> {user.location}
                            </p>
                            <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                              {user.skills.map((skill) => (
                                <Badge key={skill} variant="primary">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                            <Button
                              size="sm"
                              variant={invited ? "secondary" : "primary"}
                              icon={invited ? <Check className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
                              disabled={invited}
                              onClick={() => toggleInvite(user)}
                              className="mt-4 w-full"
                            >
                              {invited ? "Convite enviado" : "Conectar"}
                            </Button>
                          </Card>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab === "conexoes" && (
              <div className="mt-5 space-y-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                  <div className="flex-1">
                    <Input
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      placeholder="Buscar por nome ou cargo..."
                      icon={<Search className="h-4 w-4" />}
                    />
                  </div>
                  <div className="flex gap-1.5">
                    {[
                      { label: "Todos", active: !onlineOnly },
                      { label: "Online", active: onlineOnly },
                    ].map((chip) => (
                      <button
                        key={chip.label}
                        onClick={() => setOnlineOnly(chip.label === "Online")}
                        className={cn(
                          "rounded-full border px-3.5 py-2 text-xs font-semibold transition-all",
                          chip.active
                            ? "border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300"
                            : "border-surface-200 text-surface-500 hover:border-brand-300 dark:border-surface-700 dark:text-surface-400"
                        )}
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-surface-400">
                  {filteredConnections.length} de {connections.length} conexões
                </p>

                <Card padding="none" className="overflow-hidden">
                  <div className="divide-y divide-surface-100 dark:divide-surface-800">
                    {filteredConnections.map((connection, index) => (
                      <motion.div
                        key={connection.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.03 }}
                        className="flex flex-wrap items-center gap-4 p-4 transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50"
                      >
                        <Avatar name={connection.name} size="lg" showOnline isOnline={connection.online} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-surface-900 dark:text-surface-100">
                            {connection.name}
                          </p>
                          <p className="truncate text-xs text-surface-500 dark:text-surface-400">
                            {connection.title}
                          </p>
                          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-surface-400">
                            <Clock className="h-3 w-3" /> {connection.lastActive}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <Button
                            size="sm"
                            variant="secondary"
                            icon={<MessageCircle className="h-4 w-4" />}
                            onClick={() => messageConnection(connection)}
                          >
                            Mensagem
                          </Button>
                          <button
                            onClick={() => removeConnection(connection)}
                            title="Remover conexão"
                            aria-label={`Remover ${connection.name}`}
                            className="rounded-lg p-2 text-surface-400 transition-colors hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/10"
                          >
                            <UserMinus className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                    {filteredConnections.length === 0 && (
                      <div className="p-10 text-center text-sm text-surface-400">
                        Nenhuma conexão encontrada para "{searchQuery || "este filtro"}".
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            )}

            {activeTab === "pendentes" && (
              <div className="mt-5 space-y-3">
                <p className="text-xs text-surface-400">
                  {pending.length} pedido(s) aguardando sua resposta
                </p>
                <AnimatePresence initial={false}>
                  {pending.map((request, index) => (
                    <motion.div
                      key={request.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ delay: index * 0.04 }}
                    >
                      <Card padding="none" className="flex flex-wrap items-center gap-4 p-4">
                        <Avatar name={request.name} size="lg" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-surface-900 dark:text-surface-100">
                            {request.name}
                          </p>
                          <p className="truncate text-xs text-surface-500 dark:text-surface-400">
                            {request.title}
                          </p>
                          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-surface-400">
                            <Users className="h-3 w-3" /> {request.mutual} conexões em comum · {request.timeAgo}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            icon={<Check className="h-4 w-4" />}
                            onClick={() => acceptRequest(request)}
                          >
                            Aceitar
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            icon={<X className="h-4 w-4" />}
                            onClick={() => declineRequest(request)}
                          >
                            Recusar
                          </Button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {pending.length === 0 && (
                  <Card padding="lg" className="text-center">
                    <Inbox className="mx-auto h-10 w-10 text-surface-300 dark:text-surface-600" />
                    <p className="mt-3 text-sm font-medium text-surface-500">
                      Nenhum pedido pendente. Você está em dia!
                    </p>
                  </Card>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-8">
          <Card padding="lg">
            <div className="flex items-start gap-3">
              <span className="rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 p-2.5 text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                  Descobrir profissionais
                </h2>
                <p className="text-sm text-surface-500">
                  Explore talentos por área de atuação e expanda sua rede estratégica.
                </p>
              </div>
            </div>

            <div className="mt-5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none]">
              {DISCOVER_CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setDiscoverCategory(category)}
                  className={cn(
                    "whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold transition-all",
                    discoverCategory === category
                      ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                      : "border-surface-200 text-surface-600 hover:border-brand-300 hover:text-brand-600 dark:border-surface-700 dark:text-surface-400"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {discoverUsers.slice(0, 8).map((user) => (
                <button
                  key={user.id}
                  onClick={() => toast(`Abrindo perfil de ${user.name}...`)}
                  className="group flex items-center gap-3 rounded-xl border border-surface-200 p-3 text-left transition-all hover:border-brand-400 hover:shadow-soft dark:border-surface-800"
                >
                  <Avatar name={user.name} size="md" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-surface-900 transition-colors group-hover:text-brand-600 dark:text-surface-100">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-surface-400">{user.area}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-surface-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-500" />
                </button>
              ))}
            </div>
          </Card>
        </motion.section>
      </div>
    </AppLayout>
  );
}
