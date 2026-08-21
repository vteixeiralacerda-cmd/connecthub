"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Eye,
  FileText,
  Flag,
  FolderKanban,
  Star,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn, formatCurrency } from "@/lib/utils";
import toast from "react-hot-toast";

interface StatItem {
  label: string;
  value: string;
  trendUp: boolean;
  trendText: string;
  icon: typeof Wallet;
  iconBg: string;
}

interface ClientProject {
  id: string;
  title: string;
  freelancer: string;
  freelancerRole: string;
  progress: number;
  nextMilestone: string;
  milestoneDate: string;
}

interface ReceivedProposal {
  id: string;
  freelancer: string;
  role: string;
  rating: number;
  amount: number;
  preview: string;
  timeAgo: string;
}

interface FavoriteProfessional {
  id: string;
  name: string;
  title: string;
  rating: number;
  projects: number;
  hourlyRate: number;
}

interface SpendingMonth {
  month: string;
  value: number;
}

const STATS: StatItem[] = [
  { label: "Projetos ativos", value: "4", trendUp: true, trendText: "+1", icon: FolderKanban, iconBg: "bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400" },
  { label: "Propostas recebidas", value: "12", trendUp: true, trendText: "+5", icon: FileText, iconBg: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400" },
  { label: "Profissionais contratados", value: "6", trendUp: true, trendText: "+2", icon: Users, iconBg: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400" },
  { label: "Gastos do mês", value: formatCurrency(8740), trendUp: false, trendText: "-8,3%", icon: Wallet, iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
];

const ACTIVE_PROJECTS: ClientProject[] = [
  {
    id: "cp1",
    title: "Plataforma de Cursos Online",
    freelancer: "Lucas Oliveira",
    freelancerRole: "Desenvolvedor Full-stack",
    progress: 72,
    nextMilestone: "Lançamento da versão beta",
    milestoneDate: "20/09/2026",
  },
  {
    id: "cp2",
    title: "Identidade Visual Completa",
    freelancer: "Camila Rodrigues",
    freelancerRole: "Designer Gráfica",
    progress: 45,
    nextMilestone: "Entrega da paleta e tipografia",
    milestoneDate: "28/08/2026",
  },
  {
    id: "cp3",
    title: "App de Gestão Financeira",
    freelancer: "Pedro Santos",
    freelancerRole: "Dev Mobile",
    progress: 15,
    nextMilestone: "Protótipo navegável",
    milestoneDate: "10/09/2026",
  },
];

const RECEIVED_PROPOSALS: ReceivedProposal[] = [
  {
    id: "rp1",
    freelancer: "Ana Beatriz Souza",
    role: "UX Designer Sênior",
    rating: 4.9,
    amount: 4500,
    preview: "Tenho 6 anos de experiência em produtos digitais e já liderei o redesign de 3 plataformas de educação...",
    timeAgo: "há 3h",
  },
  {
    id: "rp2",
    freelancer: "Ricardo Menezes",
    role: "Desenvolvedor Full-stack",
    rating: 4.8,
    amount: 7200,
    preview: "Já desenvolvi 3 plataformas de e-learning do zero, incluindo pagamentos e área de alunos...",
    timeAgo: "há 5h",
  },
  {
    id: "rp3",
    freelancer: "Letícia Amaral",
    role: "Redatora de Conteúdo",
    rating: 4.7,
    amount: 1800,
    preview: "Especialista em conteúdo educacional com SEO. Produzo mais de 40 artigos por mês para edtechs...",
    timeAgo: "ontem",
  },
  {
    id: "rp4",
    freelancer: "Fernando Queiroz",
    role: "Motion Designer",
    rating: 5.0,
    amount: 3900,
    preview: "Portfólio com mais de 80 animações para cursos online. Entrego em formatos prontos para LMS...",
    timeAgo: "há 2 dias",
  },
];

const FAVORITE_PROFESSIONALS: FavoriteProfessional[] = [
  { id: "fp1", name: "Mariana Costa", title: "Product Designer", rating: 4.9, projects: 32, hourlyRate: 120 },
  { id: "fp2", name: "Rafael Almeida", title: "Engenheiro de Software", rating: 4.8, projects: 27, hourlyRate: 180 },
  { id: "fp3", name: "Juliana Ferreira", title: "Especialista em Marketing", rating: 5.0, projects: 41, hourlyRate: 95 },
];

const SPENDING_BY_MONTH: SpendingMonth[] = [
  { month: "Fev", value: 5200 },
  { month: "Mar", value: 6800 },
  { month: "Abr", value: 5900 },
  { month: "Mai", value: 7400 },
  { month: "Jun", value: 8100 },
  { month: "Jul", value: 8740 },
];

export default function ClientDashboardPage() {
  const [invitedIds, setInvitedIds] = useState<Set<string>>(new Set());
  const [acceptedProposalIds, setAcceptedProposalIds] = useState<Set<string>>(new Set());

  const maxSpending = Math.max(...SPENDING_BY_MONTH.map((m) => m.value));

  function invite(professional: FavoriteProfessional) {
    if (invitedIds.has(professional.id)) return;
    setInvitedIds((prev) => new Set(prev).add(professional.id));
    toast.success(`Convite enviado para ${professional.name}!`);
  }

  function acceptProposal(proposal: ReceivedProposal) {
    if (acceptedProposalIds.has(proposal.id)) return;
    setAcceptedProposalIds((prev) => new Set(prev).add(proposal.id));
    toast.success(`Proposta de ${proposal.freelancer} aceita!`);
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 lg:px-8 lg:py-8">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">
            Painel do Cliente
          </h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">
            Acompanhe seus projetos, propostas e os profissionais que você contratou.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.3 }}
            >
              <Card hover className="p-5">
                <div className="flex items-start justify-between">
                  <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl", stat.iconBg)}>
                    <stat.icon className="h-5 w-5" />
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-bold",
                      stat.trendUp
                        ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
                        : "bg-sky-50 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400"
                    )}
                  >
                    {stat.trendUp ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                    {stat.trendText}
                  </span>
                </div>
                <p className="mt-4 text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">{stat.value}</p>
                <p className="mt-0.5 text-sm text-surface-500 dark:text-surface-400">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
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
                transition={{ delay: 0.27 + index * 0.06 }}
              >
                <Card hover className="flex h-full flex-col">
                  <h3 className="text-sm font-bold leading-snug text-surface-900 dark:text-surface-100">{project.title}</h3>
                  <div className="mt-3 flex items-center gap-2.5">
                    <Avatar name={project.freelancer} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-surface-900 dark:text-surface-100">{project.freelancer}</p>
                      <p className="truncate text-[11px] text-surface-400">{project.freelancerRole}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-surface-500">Progresso</span>
                      <span className="font-bold text-surface-900 dark:text-surface-100">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} size="sm" color={project.progress >= 70 ? "success" : "brand"} />
                  </div>
                  <div className="mt-4 space-y-1.5 border-t border-surface-100 pt-3 dark:border-surface-800">
                    <p className="flex items-start gap-1.5 text-xs text-surface-500 dark:text-surface-400">
                      <Flag className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-500" />
                      Próximo marco: {project.nextMilestone}
                    </p>
                    <p className="text-xs text-surface-400">Prazo: {project.milestoneDate}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <Card padding="none">
            <div className="flex items-center justify-between px-6 pb-3 pt-5">
              <div>
                <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Propostas recebidas</h2>
                <p className="text-xs text-surface-400">Projeto: Plataforma de Cursos Online</p>
              </div>
              <Badge variant="primary" dot>
                12 no total
              </Badge>
            </div>
            <div className="divide-y divide-surface-100 dark:divide-surface-800">
              {RECEIVED_PROPOSALS.map((proposal) => {
                const accepted = acceptedProposalIds.has(proposal.id);
                return (
                  <div key={proposal.id} className="flex flex-wrap items-start gap-4 px-6 py-4 transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50">
                    <Avatar name={proposal.freelancer} size="lg" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <p className="text-sm font-bold text-surface-900 dark:text-surface-100">{proposal.freelancer}</p>
                        <Badge variant="warning">
                          <Star className="mr-1 h-3 w-3 fill-current" />
                          {proposal.rating.toFixed(1)}
                        </Badge>
                        <span className="text-xs text-surface-400">{proposal.timeAgo}</span>
                      </div>
                      <p className="text-xs text-surface-400">{proposal.role}</p>
                      <p className="mt-1.5 line-clamp-2 text-sm text-surface-600 dark:text-surface-300">{proposal.preview}</p>
                    </div>
                    <div className="ml-auto flex flex-col items-end gap-2">
                      <p className="text-base font-extrabold text-surface-900 dark:text-surface-100">{formatCurrency(proposal.amount)}</p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" icon={<Eye className="h-3.5 w-3.5" />}>
                          Ver perfil
                        </Button>
                        <Button
                          size="sm"
                          variant={accepted ? "secondary" : "primary"}
                          icon={accepted ? <Check className="h-3.5 w-3.5" /> : <UserCheck className="h-3.5 w-3.5" />}
                          onClick={() => acceptProposal(proposal)}
                          disabled={accepted}
                        >
                          {accepted ? "Aceita" : "Aceitar"}
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-5">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="lg:col-span-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">Profissionais favoritos</h2>
              <Link href="/network" className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
                Ver rede
              </Link>
            </div>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {FAVORITE_PROFESSIONALS.map((professional) => {
                const invited = invitedIds.has(professional.id);
                return (
                  <Card key={professional.id} hover className="flex flex-col items-center p-5 text-center">
                    <Avatar name={professional.name} size="xl" showOnline isOnline />
                    <p className="mt-3 text-sm font-bold text-surface-900 dark:text-surface-100">{professional.name}</p>
                    <p className="text-xs text-surface-400">{professional.title}</p>
                    <div className="mt-2 flex items-center gap-3 text-xs text-surface-500 dark:text-surface-400">
                      <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        {professional.rating.toFixed(1)}
                      </span>
                      <span>{professional.projects} projetos</span>
                    </div>
                    <p className="mt-2 text-sm font-extrabold text-surface-900 dark:text-surface-100">
                      {formatCurrency(professional.hourlyRate)}
                      <span className="text-xs font-medium text-surface-400">/hora</span>
                    </p>
                    <Button
                      size="sm"
                      variant={invited ? "secondary" : "primary"}
                      className="mt-3 w-full"
                      icon={invited ? <Check className="h-3.5 w-3.5" /> : <UserPlus className="h-3.5 w-3.5" />}
                      onClick={() => invite(professional)}
                      disabled={invited}
                    >
                      {invited ? "Convite enviado" : "Convidar"}
                    </Button>
                  </Card>
                );
              })}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="lg:col-span-2">
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Gastos mensais</h2>
                  <p className="text-xs text-surface-400">Últimos 6 meses</p>
                </div>
                <Badge variant="neutral">{formatCurrency(SPENDING_BY_MONTH.reduce((acc, m) => acc + m.value, 0))}</Badge>
              </div>

              <div className="mt-6 flex h-44 items-end gap-2 sm:gap-3">
                {SPENDING_BY_MONTH.map((item, index) => (
                  <div key={item.month} className="group flex h-full flex-1 flex-col justify-end gap-2">
                    <span className="text-center text-[10px] font-bold text-surface-400 opacity-0 transition-opacity group-hover:opacity-100">
                      {(item.value / 1000).toFixed(1).replace(".", ",")}k
                    </span>
                    <motion.div
                      initial={{ height: "0%" }}
                      animate={{ height: `${(item.value / maxSpending) * 100}%` }}
                      transition={{ duration: 0.6, delay: index * 0.07, ease: "easeOut" }}
                      className={cn(
                        "w-full rounded-t-xl bg-gradient-to-t transition-colors",
                        index === SPENDING_BY_MONTH.length - 1
                          ? "from-accent-600 to-accent-400"
                          : "from-brand-600 to-brand-400 group-hover:from-brand-700 group-hover:to-brand-500"
                      )}
                    />
                    <span className="text-center text-xs font-semibold text-surface-500">{item.month}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl bg-surface-50 px-4 py-3 text-xs text-surface-500 dark:bg-surface-800 dark:text-surface-400">
                Você investiu <span className="font-bold text-surface-900 dark:text-surface-100">{formatCurrency(8740)}</span> este mês,{" "}
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">8,3% menos</span> que em junho.
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
}
