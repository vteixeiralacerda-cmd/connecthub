"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Calendar,
  Eye,
  FileText,
  FolderKanban,
  MapPin,
  Plus,
  Users,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn, formatCurrency } from "@/lib/utils";

interface StatItem {
  label: string;
  value: string;
  trendUp: boolean;
  trendText: string;
  icon: typeof Briefcase;
  iconBg: string;
}

interface JobPosting {
  id: string;
  title: string;
  department: string;
  workMode: string;
  contract: string;
  applications: number;
  views: number;
  publishedAgo: string;
  status: "Ativa" | "Pausada" | "Fechada";
}

interface Candidate {
  id: string;
  name: string;
  role: string;
  match: number;
  appliedAgo: string;
  status: "Entrevista agendada" | "Em análise" | "Aprovado(a)" | "Reprovado(a)";
}

interface CompanyProject {
  id: string;
  title: string;
  lead: string;
  progress: number;
  deadline: string;
  budget: number;
  status: "Em andamento" | "Entrega final";
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  isOnline: boolean;
}

const STATS: StatItem[] = [
  { label: "Vagas abertas", value: "5", trendUp: true, trendText: "+2", icon: Briefcase, iconBg: "bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400" },
  { label: "Candidatos", value: "48", trendUp: true, trendText: "+12", icon: Users, iconBg: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400" },
  { label: "Projetos ativos", value: "3", trendUp: true, trendText: "+1", icon: FolderKanban, iconBg: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400" },
  { label: "Funcionários", value: "24", trendUp: true, trendText: "+3", icon: Building2, iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
];

const JOB_POSTINGS: JobPosting[] = [
  {
    id: "jb1",
    title: "Desenvolvedor(a) Front-end Sênior",
    department: "Tecnologia",
    workMode: "Híbrido",
    contract: "CLT",
    applications: 18,
    views: 342,
    publishedAgo: "há 3 dias",
    status: "Ativa",
  },
  {
    id: "jb2",
    title: "Designer de Produto Pleno",
    department: "Design",
    workMode: "Híbrido",
    contract: "CLT",
    applications: 11,
    views: 208,
    publishedAgo: "há 5 dias",
    status: "Ativa",
  },
  {
    id: "jb3",
    title: "Analista de Dados",
    department: "Dados",
    workMode: "Remoto",
    contract: "PJ",
    applications: 9,
    views: 156,
    publishedAgo: "há 1 semana",
    status: "Pausada",
  },
  {
    id: "jb4",
    title: "Gerente de Marketing",
    department: "Marketing",
    workMode: "Presencial",
    contract: "CLT",
    applications: 10,
    views: 189,
    publishedAgo: "há 2 semanas",
    status: "Ativa",
  },
];

const JOB_STATUS_VARIANT: Record<JobPosting["status"], "success" | "warning" | "neutral"> = {
  Ativa: "success",
  Pausada: "warning",
  Fechada: "neutral",
};

const CANDIDATES: Candidate[] = [
  { id: "cd1", name: "Helena Castilho", role: "Front-end Sênior", match: 92, appliedAgo: "há 2h", status: "Entrevista agendada" },
  { id: "cd2", name: "Thiago Ramalho", role: "Front-end Sênior", match: 88, appliedAgo: "há 6h", status: "Em análise" },
  { id: "cd3", name: "Aline Vasques", role: "Analista de Dados", match: 81, appliedAgo: "ontem", status: "Aprovado(a)" },
  { id: "cd4", name: "Gustavo Pinheiro", role: "Designer de Produto", match: 76, appliedAgo: "ontem", status: "Em análise" },
  { id: "cd5", name: "Débora Machado", role: "Gerente de Marketing", match: 71, appliedAgo: "há 2 dias", status: "Reprovado(a)" },
];

const CANDIDATE_STATUS_VARIANT: Record<Candidate["status"], "primary" | "warning" | "success" | "danger"> = {
  "Entrevista agendada": "primary",
  "Em análise": "warning",
  "Aprovado(a)": "success",
  "Reprovado(a)": "danger",
};

const COMPANY_PROJECTS: CompanyProject[] = [
  {
    id: "cpr1",
    title: "Migração para Cloud",
    lead: "Eduardo Tavares",
    progress: 60,
    deadline: "30/09/2026",
    budget: 45000,
    status: "Em andamento",
  },
  {
    id: "cpr2",
    title: "Novo App Mobile",
    lead: "Sofia Barreto",
    progress: 35,
    deadline: "15/10/2026",
    budget: 68000,
    status: "Em andamento",
  },
  {
    id: "cpr3",
    title: "Reformulação do Site Institucional",
    lead: "Marcela Duarte",
    progress: 90,
    deadline: "01/09/2026",
    budget: 22000,
    status: "Entrega final",
  },
];

const TEAM_MEMBERS: TeamMember[] = [
  { id: "tm1", name: "Eduardo Tavares", role: "CTO", department: "Tecnologia", isOnline: true },
  { id: "tm2", name: "Sofia Barreto", role: "Product Manager", department: "Produto", isOnline: true },
  { id: "tm3", name: "Marcela Duarte", role: "Tech Lead", department: "Tecnologia", isOnline: false },
  { id: "tm4", name: "Paulo César Andrade", role: "Engenheiro de Backend", department: "Tecnologia", isOnline: true },
  { id: "tm5", name: "Beatriz Souza", role: "Gerente de Marketing", department: "Marketing", isOnline: false },
];

export default function CompanyDashboardPage() {
  const [jobFilter, setJobFilter] = useState<"Todas" | "Ativas" | "Pausadas">("Todas");

  const filteredJobs = useMemo(() => {
    if (jobFilter === "Ativas") return JOB_POSTINGS.filter((job) => job.status === "Ativa");
    if (jobFilter === "Pausadas") return JOB_POSTINGS.filter((job) => job.status === "Pausada");
    return JOB_POSTINGS;
  }, [jobFilter]);

  const totalApplications = JOB_POSTINGS.reduce((acc, job) => acc + job.applications, 0);

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 lg:px-8 lg:py-8">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <Badge variant="primary">
              <Building2 className="mr-1 h-3 w-3" />
              Painel da Empresa
            </Badge>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">
              TechNova Sistemas
            </h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-surface-500 dark:text-surface-400">
              <MapPin className="h-3.5 w-3.5" />
              São Paulo, SP · 24 funcionários · 5 vagas abertas
            </p>
          </div>
          <Link href="/jobs/create">
            <Button icon={<Plus className="h-4 w-4" />}>Publicar vaga</Button>
          </Link>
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
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {stat.trendText}
                  </span>
                </div>
                <p className="mt-4 text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">{stat.value}</p>
                <p className="mt-0.5 text-sm text-surface-500 dark:text-surface-400">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <Card padding="none">
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 pb-3 pt-5">
                <div>
                  <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Vagas recentes</h2>
                  <p className="text-xs text-surface-400">{totalApplications} candidaturas no total</p>
                </div>
                <div className="flex gap-1.5">
                  {(["Todas", "Ativas", "Pausadas"] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setJobFilter(filter)}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                        jobFilter === filter
                          ? "bg-brand-600 text-white"
                          : "bg-surface-100 text-surface-500 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-400 dark:hover:bg-surface-700"
                      )}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
              <div className="divide-y divide-surface-100 dark:divide-surface-800">
                {filteredJobs.map((job) => (
                  <Link key={job.id} href="/jobs" className="block">
                    <div className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate text-sm font-bold text-surface-900 dark:text-surface-100">{job.title}</p>
                          <Badge variant={JOB_STATUS_VARIANT[job.status]} dot>
                            {job.status}
                          </Badge>
                        </div>
                        <p className="mt-0.5 text-xs text-surface-400">
                          {job.department} · {job.workMode} · {job.contract}
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-surface-400">
                          <Calendar className="h-3 w-3" /> Publicada {job.publishedAgo}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-lg font-extrabold text-surface-900 dark:text-surface-100">{job.applications}</p>
                        <p className="inline-flex items-center gap-1 text-[11px] text-surface-400">
                          <Eye className="h-3 w-3" /> {job.views}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
                {filteredJobs.length === 0 && (
                  <p className="px-6 py-8 text-center text-sm text-surface-400">Nenhuma vaga nesse filtro.</p>
                )}
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card padding="none">
              <div className="flex items-center justify-between px-6 pb-3 pt-5">
                <div>
                  <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Candidatos recentes</h2>
                  <p className="text-xs text-surface-400">Triagem das últimas 48 horas</p>
                </div>
                <Link href="/jobs" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400">
                  Ver todos
                </Link>
              </div>
              <div className="divide-y divide-surface-100 dark:divide-surface-800">
                {CANDIDATES.map((candidate) => (
                  <div key={candidate.id} className="flex items-center gap-3 px-6 py-3.5 transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50">
                    <Avatar name={candidate.name} size="md" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-surface-900 dark:text-surface-100">{candidate.name}</p>
                      <p className="truncate text-xs text-surface-400">{candidate.role}</p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <Progress value={candidate.match} size="sm" color={candidate.match >= 85 ? "success" : candidate.match >= 75 ? "brand" : "warning"} className="max-w-[120px]" />
                        <span className="text-[11px] font-semibold text-surface-500">{candidate.match}% compatível</span>
                      </div>
                    </div>
                    <div className="shrink-0 space-y-1.5 text-right">
                      <Badge variant={CANDIDATE_STATUS_VARIANT[candidate.status]}>{candidate.status}</Badge>
                      <p className="text-[11px] text-surface-400">{candidate.appliedAgo}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="lg:col-span-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">Projetos em andamento</h2>
              <Link href="/projects" className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
                Ver todos
              </Link>
            </div>
            <div className="mt-3 space-y-4">
              {COMPANY_PROJECTS.map((project) => (
                <Card key={project.id} hover>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">{project.title}</h3>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-surface-400">
                        <Avatar name={project.lead} size="xs" />
                        Responsável: {project.lead}
                      </p>
                    </div>
                    <Badge variant={project.status === "Entrega final" ? "warning" : "primary"} dot>
                      {project.status}
                    </Badge>
                  </div>
                  <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-surface-500">Progresso</span>
                      <span className="font-bold text-surface-900 dark:text-surface-100">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} size="sm" color={project.progress >= 90 ? "accent" : "brand"} />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-surface-100 pt-3 text-xs text-surface-400 dark:border-surface-800">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> Prazo: {project.deadline}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5" /> Orçamento: {formatCurrency(project.budget)}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="lg:col-span-2">
            <Card padding="none">
              <div className="flex items-center justify-between px-5 pb-2 pt-5">
                <div>
                  <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Equipe</h2>
                  <p className="text-xs text-surface-400">24 membros · 3 online agora</p>
                </div>
                <Link href="/network" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400">
                  Gerenciar
                </Link>
              </div>
              <div className="divide-y divide-surface-100 dark:divide-surface-800">
                {TEAM_MEMBERS.map((member) => (
                  <div key={member.id} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50">
                    <Avatar name={member.name} size="md" showOnline isOnline={member.isOnline} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-surface-900 dark:text-surface-100">{member.name}</p>
                      <p className="truncate text-xs text-surface-400">{member.role}</p>
                    </div>
                    <Badge variant="neutral">{member.department}</Badge>
                  </div>
                ))}
              </div>
              <div className="border-t border-surface-100 px-5 py-3 dark:border-surface-800">
                <Link href="/jobs/create" className="flex items-center justify-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400">
                  <Plus className="h-4 w-4" />
                  Adicionar novo membro
                </Link>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
}
