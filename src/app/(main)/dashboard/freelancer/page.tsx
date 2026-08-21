"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  FolderKanban,
  MousePointerClick,
  Plus,
  Search,
  Send,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn, formatCurrency } from "@/lib/utils";
import { useAuthStore } from "@/stores";

interface StatItem {
  label: string;
  value: string;
  trendUp: boolean;
  trendText: string;
  icon: typeof Wallet;
  iconBg: string;
}

interface EarningsMonth {
  month: string;
  value: number;
}

interface ActiveProject {
  id: string;
  title: string;
  client: string;
  progress: number;
  deadline: string;
  status: "Em andamento" | "Entrega final" | "Aguardando aprovação";
  statusVariant: "primary" | "warning" | "success";
}

interface ProposalRow {
  id: string;
  project: string;
  client: string;
  amount: number;
  status: "Pendente" | "Visualizada" | "Aceita" | "Recusada";
  date: string;
}

interface Opportunity {
  id: string;
  title: string;
  client: string;
  budgetMin: number;
  budgetMax: number;
  tags: string[];
  match: number;
}

interface Conversation {
  id: string;
  name: string;
  role: string;
  preview: string;
  timeAgo: string;
  unread: number;
}

const STATS: StatItem[] = [
  { label: "Ganhos este mês", value: formatCurrency(4250), trendUp: true, trendText: "+12,5%", icon: Wallet, iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
  { label: "Projetos ativos", value: "3", trendUp: true, trendText: "+1", icon: FolderKanban, iconBg: "bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400" },
  { label: "Propostas pendentes", value: "7", trendUp: false, trendText: "-2", icon: FileText, iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" },
  { label: "Visualizações do perfil", value: "342", trendUp: true, trendText: "+18%", icon: Eye, iconBg: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400" },
  { label: "Cliques nos serviços", value: "89", trendUp: true, trendText: "+9%", icon: MousePointerClick, iconBg: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400" },
  { label: "Avaliação", value: "4.8", trendUp: true, trendText: "+0.2", icon: Star, iconBg: "bg-accent-100 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400" },
];

const EARNINGS_BY_MONTH: EarningsMonth[] = [
  { month: "Jan", value: 1850 },
  { month: "Fev", value: 2400 },
  { month: "Mar", value: 2100 },
  { month: "Abr", value: 3150 },
  { month: "Mai", value: 3680 },
  { month: "Jun", value: 4250 },
];

const ACTIVE_PROJECTS: ActiveProject[] = [
  {
    id: "pr1",
    title: "Redesign completo de E-commerce",
    client: "Loja Vitrine Digital",
    progress: 65,
    deadline: "15/09/2026",
    status: "Em andamento",
    statusVariant: "primary",
  },
  {
    id: "pr2",
    title: "Aplicativo de Delivery",
    client: "Sabores Express",
    progress: 40,
    deadline: "30/09/2026",
    status: "Em andamento",
    statusVariant: "primary",
  },
  {
    id: "pr3",
    title: "Landing Page para SaaS",
    client: "TechFlow Solutions",
    progress: 85,
    deadline: "05/09/2026",
    status: "Entrega final",
    statusVariant: "warning",
  },
];

const PROPOSALS: ProposalRow[] = [
  { id: "pp1", project: "Sistema de Gestão para Clínicas", client: "Clínica VidaMais", amount: 6800, status: "Pendente", date: "12/08/2026" },
  { id: "pp2", project: "Blog corporativo com SEO", client: "Agência Impulso", amount: 2400, status: "Visualizada", date: "10/08/2026" },
  { id: "pp3", project: "App de Finanças Pessoais", client: "FinPro", amount: 9500, status: "Aceita", date: "07/08/2026" },
  { id: "pp4", project: "Loja virtual Shopify", client: "Doceria Doce Lar", amount: 3200, status: "Recusada", date: "03/08/2026" },
  { id: "pp5", project: "Dashboard analítico", client: "DataViz Brasil", amount: 5700, status: "Pendente", date: "01/08/2026" },
];

const PROPOSAL_STATUS_VARIANT: Record<ProposalRow["status"], "warning" | "primary" | "success" | "danger"> = {
  Pendente: "warning",
  Visualizada: "primary",
  Aceita: "success",
  Recusada: "danger",
};

const PROPOSAL_FILTERS = ["Todas", "Pendentes", "Aceitas", "Recusadas"] as const;

const OPPORTUNITIES: Opportunity[] = [
  {
    id: "op1",
    title: "Desenvolvimento de Marketplace NFT",
    client: "BlockArt Brasil",
    budgetMin: 8000,
    budgetMax: 12000,
    tags: ["React", "Web3", "Solidity"],
    match: 92,
  },
  {
    id: "op2",
    title: "Redesign de App Bancário",
    client: "Banco Digital Plus",
    budgetMin: 10000,
    budgetMax: 15000,
    tags: ["Figma", "UI/UX", "Design System"],
    match: 88,
  },
  {
    id: "op3",
    title: "Automação de Processos com IA",
    client: "Logística Ágil LTDA",
    budgetMin: 6500,
    budgetMax: 9000,
    tags: ["Python", "OpenAI", "Zapier"],
    match: 84,
  },
];

const CONVERSATIONS: Conversation[] = [
  {
    id: "cv1",
    name: "Carlos Mendes",
    role: "TechFlow Solutions",
    preview: "Perfeito! Pode enviar o deploy hoje ainda?",
    timeAgo: "há 20min",
    unread: 2,
  },
  {
    id: "cv2",
    name: "Mariana Costa",
    role: "Loja Vitrine Digital",
    preview: "Adorei a nova home! Só ajustar o banner principal...",
    timeAgo: "há 2h",
    unread: 0,
  },
  {
    id: "cv3",
    name: "Rafael Almeida",
    role: "Sabores Express",
    preview: "Bom dia! Conseguimos adiantar a sprint dessa semana?",
    timeAgo: "ontem",
    unread: 1,
  },
];

export default function FreelancerDashboardPage() {
  const user = useAuthStore((state) => state.user);
  const [selectedMonth, setSelectedMonth] = useState(EARNINGS_BY_MONTH.length - 1);
  const [proposalFilter, setProposalFilter] = useState<(typeof PROPOSAL_FILTERS)[number]>("Todas");

  const firstName = user?.name?.split(" ")[0] ?? "Ana";
  const maxEarnings = Math.max(...EARNINGS_BY_MONTH.map((e) => e.value));
  const selectedEarnings = EARNINGS_BY_MONTH[selectedMonth];
  const previousEarnings = selectedMonth > 0 ? EARNINGS_BY_MONTH[selectedMonth - 1].value : null;

  const filteredProposals = useMemo(() => {
    if (proposalFilter === "Todas") return PROPOSALS;
    if (proposalFilter === "Pendentes") return PROPOSALS.filter((p) => p.status === "Pendente");
    if (proposalFilter === "Aceitas") return PROPOSALS.filter((p) => p.status === "Aceita");
    return PROPOSALS.filter((p) => p.status === "Recusada");
  }, [proposalFilter]);

  const proposalCounts = useMemo(
    () => ({
      Todas: PROPOSALS.length,
      Pendentes: PROPOSALS.filter((p) => p.status === "Pendente").length,
      Aceitas: PROPOSALS.filter((p) => p.status === "Aceita").length,
      Recusadas: PROPOSALS.filter((p) => p.status === "Recusada").length,
    }),
    []
  );

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 lg:px-8 lg:py-8">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-500 to-accent-500 p-6 shadow-medium sm:p-8"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-24 right-24 h-40 w-40 rounded-full bg-white/5" />
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div>
              <Badge variant="neutral" className="!bg-white/20 !text-white backdrop-blur">
                <Sparkles className="mr-1 h-3 w-3" />
                Painel do Freelancer
              </Badge>
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Bem-vindo de volta, {firstName}!
              </h1>
              <p className="mt-1 max-w-xl text-sm text-white/85">
                Você tem <span className="font-bold text-white">7 propostas pendentes</span> e{" "}
                <span className="font-bold text-white">3 projetos em andamento</span>. Seu faturamento cresceu 12,5% este mês.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/services/create">
                <Button variant="secondary" icon={<Plus className="h-4 w-4" />} className="!bg-white !text-brand-700 hover:!bg-white/90 !border-transparent">
                  Criar serviço
                </Button>
              </Link>
              <Link href="/search">
                <Button variant="outline" icon={<Search className="h-4 w-4" />} className="!border-white/50 !text-white hover:!border-white hover:!text-white !bg-white/10 backdrop-blur">
                  Explorar oportunidades
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
            >
              <Card hover className="p-4 sm:p-5">
                <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", stat.iconBg)}>
                  <stat.icon className="h-5 w-5" />
                </span>
                <p className="mt-3 truncate text-xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50 sm:text-2xl">
                  {stat.value}
                </p>
                <p className="truncate text-xs text-surface-500 dark:text-surface-400">{stat.label}</p>
                <span
                  className={cn(
                    "mt-2 inline-flex items-center gap-0.5 text-xs font-bold",
                    stat.trendUp ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                  )}
                >
                  {stat.trendUp ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                  {stat.trendText}
                </span>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Ganhos dos últimos 6 meses</h2>
                <p className="text-xs text-surface-400">Clique em um mês para ver os detalhes</p>
              </div>
              <Badge variant="success" dot>
                Total: {formatCurrency(EARNINGS_BY_MONTH.reduce((acc, e) => acc + e.value, 0))}
              </Badge>
            </div>

            <div className="mt-6 flex h-52 items-end gap-2 sm:gap-4">
              {EARNINGS_BY_MONTH.map((item, index) => (
                <button
                  key={item.month}
                  onClick={() => setSelectedMonth(index)}
                  className="group flex h-full flex-1 cursor-pointer flex-col justify-end gap-2"
                  aria-label={`Ganhos de ${item.month}`}
                >
                  <span
                    className={cn(
                      "text-center text-[10px] font-bold transition-opacity sm:text-xs",
                      selectedMonth === index
                        ? "text-brand-600 opacity-100 dark:text-brand-400"
                        : "text-surface-400 opacity-0 group-hover:opacity-100"
                    )}
                  >
                    {formatCurrency(item.value)}
                  </span>
                  <motion.div
                    initial={{ height: "0%" }}
                    animate={{ height: `${(item.value / maxEarnings) * 100}%` }}
                    transition={{ duration: 0.6, delay: index * 0.07, ease: "easeOut" }}
                    className={cn(
                      "w-full rounded-t-xl transition-colors",
                      selectedMonth === index
                        ? "bg-gradient-to-t from-brand-600 to-accent-500"
                        : "bg-brand-500/60 group-hover:bg-brand-500 dark:bg-brand-500/40 dark:group-hover:bg-brand-500"
                    )}
                  />
                  <span
                    className={cn(
                      "text-center text-xs font-semibold",
                      selectedMonth === index ? "text-brand-600 dark:text-brand-400" : "text-surface-500"
                    )}
                  >
                    {item.month}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl bg-surface-50 px-4 py-3 text-sm dark:bg-surface-800">
              <span className="font-bold text-surface-900 dark:text-surface-100">{selectedEarnings.month}</span>
              <span className="font-semibold text-brand-600 dark:text-brand-400">{formatCurrency(selectedEarnings.value)}</span>
              {previousEarnings !== null && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-bold",
                    selectedEarnings.value >= previousEarnings
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  )}
                >
                  {selectedEarnings.value >= previousEarnings ? (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  )}
                  {Math.abs(((selectedEarnings.value - previousEarnings) / previousEarnings) * 100).toFixed(1).replace(".", ",")}%
                  vs. mês anterior
                </span>
              )}
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">Projetos ativos</h2>
            <Link href="/projects" className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
              Ver todos
            </Link>
          </div>
          <div className="mt-3 grid gap-4 lg:grid-cols-3">
            {ACTIVE_PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32 + index * 0.06 }}
              >
                <Card hover className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold leading-snug text-surface-900 dark:text-surface-100">{project.title}</h3>
                    <Badge variant={project.statusVariant}>{project.status}</Badge>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <Avatar name={project.client} size="xs" />
                    <span className="truncate text-xs text-surface-500 dark:text-surface-400">{project.client}</span>
                  </div>
                  <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-surface-500">Progresso</span>
                      <span className="font-bold text-surface-900 dark:text-surface-100">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} size="sm" color={project.progress >= 80 ? "accent" : "brand"} />
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 border-t border-surface-100 pt-3 text-xs text-surface-400 dark:border-surface-800">
                    <Calendar className="h-3.5 w-3.5" />
                    Prazo: {project.deadline}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <Card padding="none">
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 pb-3 pt-5">
              <div>
                <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Propostas recentes</h2>
                <p className="text-xs text-surface-400">Acompanhe o status das suas candidaturas</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PROPOSAL_FILTERS.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setProposalFilter(filter)}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                      proposalFilter === filter
                        ? "bg-brand-600 text-white"
                        : "bg-surface-100 text-surface-500 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-400 dark:hover:bg-surface-700"
                    )}
                  >
                    {filter} ({proposalCounts[filter]})
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-y border-surface-100 bg-surface-50 text-xs uppercase tracking-wide text-surface-400 dark:border-surface-800 dark:bg-surface-800/50">
                    <th className="px-6 py-3 font-semibold">Projeto</th>
                    <th className="px-6 py-3 font-semibold">Cliente</th>
                    <th className="px-6 py-3 font-semibold">Valor</th>
                    <th className="px-6 py-3 font-semibold">Status</th>
                    <th className="px-6 py-3 font-semibold">Data</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                  {filteredProposals.map((proposal) => (
                    <tr key={proposal.id} className="transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50">
                      <td className="max-w-[260px] truncate px-6 py-4 font-semibold text-surface-900 dark:text-surface-100">
                        {proposal.project}
                      </td>
                      <td className="px-6 py-4 text-surface-500 dark:text-surface-400">{proposal.client}</td>
                      <td className="px-6 py-4 font-bold text-surface-900 dark:text-surface-100">{formatCurrency(proposal.amount)}</td>
                      <td className="px-6 py-4">
                        <Badge variant={PROPOSAL_STATUS_VARIANT[proposal.status]} dot>
                          {proposal.status}
                        </Badge>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-surface-400">{proposal.date}</td>
                    </tr>
                  ))}
                  {filteredProposals.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-sm text-surface-400">
                        Nenhuma proposta encontrada nesse filtro.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">Oportunidades recomendadas</h2>
              <Link href="/search" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
                Ver mais
              </Link>
            </div>
            <div className="mt-3 space-y-4">
              {OPPORTUNITIES.map((opportunity) => (
                <Card key={opportunity.id} hover className="flex flex-wrap items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white">
                    <Briefcase className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">{opportunity.title}</h3>
                      <Badge variant="success">{opportunity.match}% compatível</Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-surface-400">{opportunity.client}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {opportunity.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-surface-100 px-2 py-0.5 text-[11px] font-medium text-surface-500 dark:bg-surface-800 dark:text-surface-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="ml-auto text-right">
                    <p className="text-sm font-extrabold text-surface-900 dark:text-surface-100">
                      {formatCurrency(opportunity.budgetMin)}–{formatCurrency(opportunity.budgetMax)}
                    </p>
                    <Button size="sm" className="mt-2" icon={<Send className="h-3.5 w-3.5" />}>
                      Enviar proposta
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
            <Card padding="none">
              <div className="flex items-center justify-between px-5 pb-2 pt-5">
                <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Mensagens</h2>
                <Link href="/messages" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400">
                  Ver todas
                </Link>
              </div>
              <div className="divide-y divide-surface-100 dark:divide-surface-800">
                {CONVERSATIONS.map((conversation) => (
                  <Link key={conversation.id} href="/messages" className="block">
                    <div className="flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50">
                      <Avatar name={conversation.name} size="md" showOnline isOnline={conversation.unread > 0} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-bold text-surface-900 dark:text-surface-100">{conversation.name}</p>
                          <span className="shrink-0 text-[11px] text-surface-400">{conversation.timeAgo}</span>
                        </div>
                        <p className="truncate text-xs text-surface-400">{conversation.role}</p>
                        <p className="mt-1 truncate text-xs text-surface-500 dark:text-surface-400">{conversation.preview}</p>
                      </div>
                      {conversation.unread > 0 && (
                        <span className="mt-1 flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 px-1.5 text-[11px] font-bold text-white">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
              <div className="border-t border-surface-100 px-5 py-3 dark:border-surface-800">
                <div className="flex items-center gap-2 text-xs text-surface-400">
                  <Clock className="h-3.5 w-3.5" />
                  Tempo médio de resposta: 1h
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Selo "Responde rápido" ativo
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
}
