"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  Bookmark,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  Flag,
  Handshake,
  Layers,
  MapPin,
  MessageCircle,
  Send,
  Share2,
  ShieldCheck,
  Star,
  ThumbsDown,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Progress } from "@/components/ui/progress";
import { WORK_MODE_OPTIONS } from "@/lib/constants";
import {
  FEATURED_PROJECT_ID,
  MOCK_ACTIVITIES,
  MOCK_MILESTONES,
  MOCK_PROJECTS,
  MOCK_PROPOSALS,
  getPostedDate,
  getProjectDeadline,
  type MockProject,
} from "@/lib/mock-projects";
import { formatCurrency, formatDate, formatRelativeTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

const ACTIVITY_ICONS: Record<string, React.ElementType> = {
  PROPOSAL: Send,
  MESSAGE: MessageCircle,
  STATUS: Flag,
  VIEW: Eye,
  INVITE: UserPlus,
  PUBLISHED: Bell,
};

const ACTIVITY_COLORS: Record<string, string> = {
  PROPOSAL: "bg-brand-500",
  MESSAGE: "bg-violet-500",
  STATUS: "bg-emerald-500",
  VIEW: "bg-surface-400",
  INVITE: "bg-accent-500",
  PUBLISHED: "bg-cyan-500",
};

function ProposalStatusBadge({ status }: { status: "PENDING" | "ACCEPTED" | "REJECTED" }) {
  if (status === "ACCEPTED") return <Badge variant="success" dot>Aceita</Badge>;
  if (status === "REJECTED") return <Badge variant="danger" dot>Recusada</Badge>;
  return <Badge variant="warning" dot>Em análise</Badge>;
}

interface ProposalCardProps {
  proposal: (typeof MOCK_PROPOSALS)[number];
  onAccept: () => void;
  onReject: () => void;
}

function ProposalCard({ proposal, onAccept, onReject }: ProposalCardProps) {
  const { freelancer } = proposal;
  const submittedAt = getPostedDate(proposal.submittedHoursAgo);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
    >
      <Card padding="md" className={cn(
        proposal.status === "ACCEPTED" && "!border-emerald-300 dark:!border-emerald-800"
      )}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar name={freelancer.name} size="lg" showOnline isOnline />
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 truncate text-sm font-bold text-surface-900 dark:text-surface-100">
                {freelancer.name}
                <BadgeCheck className="h-4 w-4 shrink-0 text-brand-500" />
              </p>
              <p className="truncate text-xs text-surface-500 dark:text-surface-400">{freelancer.title}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-surface-400">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {freelancer.rating.toFixed(1)} ({freelancer.reviews})
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {freelancer.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> {freelancer.completedProjects} projetos
                </span>
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-extrabold text-surface-900 dark:text-surface-50">
              {formatCurrency(proposal.amount)}
            </p>
            <p className="text-[11px] font-medium text-surface-400">
              entrega em {proposal.deliveryDays} dias
            </p>
            <p className="mt-0.5 text-[11px] text-surface-400">
              enviada há {formatRelativeTime(submittedAt)}
            </p>
          </div>
        </div>

        <p className="mt-3 rounded-xl bg-surface-50 p-3.5 text-sm leading-relaxed text-surface-600 dark:bg-surface-800/60 dark:text-surface-300">
          {proposal.message}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
          <ProposalStatusBadge status={proposal.status} />
          {proposal.status === "PENDING" && (
            <div className="flex gap-2">
              <Button size="sm" variant="outline" icon={<ThumbsDown className="h-4 w-4" />} onClick={onReject}>
                Recusar
              </Button>
              <Button size="sm" icon={<Handshake className="h-4 w-4" />} onClick={onAccept}>
                Aceitar proposta
              </Button>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = typeof params.id === "string" ? params.id : FEATURED_PROJECT_ID;

  const project = useMemo<MockProject>(
    () => MOCK_PROJECTS.find((p) => p.id === projectId) ?? MOCK_PROJECTS[0],
    [projectId]
  );

  const [proposals, setProposals] = useState(MOCK_PROPOSALS);
  const [isSaved, setIsSaved] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [proposalForm, setProposalForm] = useState({ coverLetter: "", amount: "", deliveryDays: "" });

  const deadline = getProjectDeadline(project);
  const postedAt = getPostedDate(project.postedHoursAgo);
  const daysLeft = Math.ceil((deadline.getTime() - Date.now()) / (24 * 60 * 60 * 1000));
  const budgetLabel =
    project.budgetType === "fixed"
      ? formatCurrency(project.budgetMin)
      : `${formatCurrency(project.budgetMin)} – ${formatCurrency(project.budgetMax)}`;
  const workModeLabel =
    WORK_MODE_OPTIONS.find((m) => m.value === project.workMode)?.label ?? project.workMode;

  const pendingCount = proposals.filter((p) => p.status === "PENDING").length;
  const acceptedCount = proposals.filter((p) => p.status === "ACCEPTED").length;
  const totalMilestonesValue = MOCK_MILESTONES.reduce((sum, m) => sum + m.amount, 0);

  function handleAccept(proposalId: string) {
    setProposals((prev) =>
      prev.map((p) =>
        p.id === proposalId
          ? { ...p, status: "ACCEPTED" }
          : p.status === "PENDING"
            ? { ...p, status: "REJECTED" }
            : p
      )
    );
    toast.success("Proposta aceita! O freelancer foi notificado para iniciar o contrato.");
  }

  function handleReject(proposalId: string) {
    setProposals((prev) => prev.map((p) => (p.id === proposalId ? { ...p, status: "REJECTED" } : p)));
    toast("Proposta recusada. O freelancer foi notificado.");
  }

  function handleSubmitProposal(e: React.FormEvent) {
    e.preventDefault();
    if (!proposalForm.coverLetter.trim() || !proposalForm.amount || !proposalForm.deliveryDays) {
      toast.error("Preencha todos os campos da proposta.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setModalOpen(false);
      setProposalForm({ coverLetter: "", amount: "", deliveryDays: "" });
      toast.success("Proposta enviada com sucesso! Boa sorte! 🍀");
    }, 1200);
  }

  function toggleSave() {
    setIsSaved((prev) => {
      toast.success(prev ? "Removido dos salvos" : "Projeto salvo!");
      return !prev;
    });
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
        <Link
          href="/projects"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-surface-500 transition-colors hover:text-brand-600 dark:text-surface-400 dark:hover:text-brand-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para projetos
        </Link>

        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <Card padding="lg">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="success" dot>Aberto</Badge>
                  <Badge variant="neutral">Publicado há {formatRelativeTime(postedAt)}</Badge>
                  <Badge variant="primary">
                    <Send className="mr-1 h-3 w-3" /> {project.proposalCount} propostas
                  </Badge>
                </div>
                <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-surface-900 dark:text-surface-50 sm:text-3xl">
                  {project.title}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-surface-500 dark:text-surface-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-4 w-4" /> {workModeLabel}
                    {project.location && ` · ${project.location}`}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" /> {project.client.location}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toast("Link copiado para compartilhar!")}
                  className="rounded-xl border border-surface-200 p-2.5 text-surface-500 transition-colors hover:border-brand-300 hover:text-brand-600 dark:border-surface-700 dark:text-surface-400"
                  aria-label="Compartilhar projeto"
                >
                  <Share2 className="h-5 w-5" />
                </button>
                <button
                  onClick={toggleSave}
                  className={cn(
                    "rounded-xl border border-surface-200 p-2.5 transition-colors dark:border-surface-700",
                    isSaved
                      ? "border-brand-300 bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300"
                      : "text-surface-500 hover:border-brand-300 hover:text-brand-600 dark:text-surface-400"
                  )}
                  aria-label="Salvar projeto"
                >
                  <Bookmark className={cn("h-5 w-5", isSaved && "fill-current")} />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl bg-surface-50 p-3.5 dark:bg-surface-800/60">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-surface-400">
                  <Wallet className="h-3.5 w-3.5" /> Orçamento
                </p>
                <p className="mt-1 truncate text-base font-extrabold text-surface-900 dark:text-surface-50">
                  {budgetLabel}
                </p>
              </div>
              <div className="rounded-xl bg-surface-50 p-3.5 dark:bg-surface-800/60">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-surface-400">
                  <CalendarClock className="h-3.5 w-3.5" /> Prazo final
                </p>
                <p className="mt-1 truncate text-base font-extrabold text-surface-900 dark:text-surface-50">
                  {formatDate(deadline)}
                </p>
                <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  faltam {daysLeft} dias
                </p>
              </div>
              <div className="rounded-xl bg-surface-50 p-3.5 dark:bg-surface-800/60">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-surface-400">
                  <Clock className="h-3.5 w-3.5" /> Duração estimada
                </p>
                <p className="mt-1 truncate text-base font-extrabold text-surface-900 dark:text-surface-50">
                  45 dias
                </p>
              </div>
              <div className="rounded-xl bg-surface-50 p-3.5 dark:bg-surface-800/60">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-surface-400">
                  <Users className="h-3.5 w-3.5" /> Propostas
                </p>
                <p className="mt-1 truncate text-base font-extrabold text-surface-900 dark:text-surface-50">
                  {project.proposalCount} recebidas
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0 space-y-6">
            <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
              <Card padding="lg">
                <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">Descrição do projeto</h2>
                <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-surface-600 dark:text-surface-300">
                  {project.description}
                </p>

                <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-surface-400">
                  Habilidades necessárias
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.section>

            {project.hasMilestones && (
              <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <Card padding="lg">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                      Marcos do projeto
                    </h2>
                    <Badge variant="primary">
                      Total: {formatCurrency(totalMilestonesValue)}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-surface-500">
                    Pagamentos liberados por etapa, mediante aprovação das entregas.
                  </p>

                  <ol className="mt-5 space-y-0">
                    {MOCK_MILESTONES.map((milestone, index) => {
                      const dueDate = new Date(Date.now() + milestone.dueDaysFromNow * 24 * 60 * 60 * 1000);
                      const isLast = index === MOCK_MILESTONES.length - 1;
                      return (
                        <li key={milestone.id} className="relative flex gap-4 pb-6 last:pb-0">
                          {!isLast && (
                            <span className="absolute left-[15px] top-9 h-full w-0.5 bg-surface-200 dark:bg-surface-700" />
                          )}
                          <span
                            className={cn(
                              "z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white shadow-sm",
                              milestone.status === "DONE"
                                ? "bg-emerald-500"
                                : milestone.status === "IN_PROGRESS"
                                  ? "bg-amber-500"
                                  : "bg-surface-300 dark:bg-surface-600"
                            )}
                          >
                            {milestone.status === "DONE" ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              <span className="text-xs font-extrabold">{index + 1}</span>
                            )}
                          </span>
                          <div className="min-w-0 flex-1 rounded-xl border border-surface-200 p-4 transition-colors hover:border-brand-200 dark:border-surface-700 dark:hover:border-brand-800">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-surface-900 dark:text-surface-100">
                                  {milestone.title}
                                </p>
                                <p className="mt-0.5 text-xs text-surface-400">
                                  Entrega até {formatDate(dueDate)}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-extrabold text-surface-900 dark:text-surface-50">
                                  {formatCurrency(milestone.amount)}
                                </p>
                                {milestone.status === "DONE" && <Badge variant="success">Concluído</Badge>}
                                {milestone.status === "IN_PROGRESS" && <Badge variant="warning">Em execução</Badge>}
                                {milestone.status === "PENDING" && <Badge variant="neutral">Aguardando</Badge>}
                              </div>
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-surface-500 dark:text-surface-400">
                              {milestone.description}
                            </p>
                            {milestone.status === "IN_PROGRESS" && (
                              <div className="mt-3">
                                <Progress value={55} size="sm" color="warning" showLabel />
                              </div>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </Card>
              </motion.section>
            )}

            <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <Card padding="lg">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                      Propostas recebidas ({proposals.length})
                    </h2>
                    <p className="mt-0.5 text-sm text-surface-500">
                      Visão do cliente · {pendingCount} em análise · {acceptedCount} aceita{acceptedCount !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <Badge variant="primary" dot>Modo contratante</Badge>
                </div>

                <div className="mt-5 space-y-4">
                  <AnimatePresence mode="popLayout">
                    {proposals.map((proposal) => (
                      <ProposalCard
                        key={proposal.id}
                        proposal={proposal}
                        onAccept={() => handleAccept(proposal.id)}
                        onReject={() => handleReject(proposal.id)}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </Card>
            </motion.section>
          </div>

          <aside className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
              <Card padding="lg">
                <div className="flex flex-col items-center text-center">
                  <Avatar name={project.client.name} size="2xl" showOnline isOnline />
                  <p className="mt-3 flex items-center gap-1.5 text-base font-bold text-surface-900 dark:text-surface-100">
                    {project.client.name}
                    {project.client.verified && (
                      <BadgeCheck className="h-5 w-5 shrink-0 text-brand-500" />
                    )}
                  </p>
                  <p className="text-xs text-surface-400">{project.client.location}</p>
                  <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    Taxa de contratação: {project.client.hireRate}%
                  </div>
                </div>

                <dl className="mt-5 space-y-3 border-t border-surface-100 pt-4 text-sm dark:border-surface-800">
                  <div className="flex items-center justify-between">
                    <dt className="text-surface-500">Membro desde</dt>
                    <dd className="font-semibold text-surface-800 dark:text-surface-200">
                      {project.client.memberSince}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-surface-500">Projetos publicados</dt>
                    <dd className="font-semibold text-surface-800 dark:text-surface-200">
                      {project.client.projectsPosted}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-surface-500">Tempo de resposta</dt>
                    <dd className="font-semibold text-surface-800 dark:text-surface-200">
                      ~{project.client.responseTime.replace("responde em ", "")}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 space-y-2">
                  <Button icon={<Send className="h-4 w-4" />} className="w-full" onClick={() => setModalOpen(true)}>
                    Enviar proposta
                  </Button>
                  <Button
                    variant="secondary"
                    icon={<MessageCircle className="h-4 w-4" />}
                    className="w-full"
                    onClick={() => toast.success("Chat aberto com o cliente!")}
                  >
                    Mensagem
                  </Button>
                </div>

                <p className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-[11px] leading-relaxed text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  Pagamento protegido via escrow. Os valores são retidos pela plataforma e liberados apenas após a sua aprovação.
                </p>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
              <Card padding="lg">
                <h3 className="text-base font-bold text-surface-900 dark:text-surface-100">
                  Atividade recente
                </h3>
                <div className="mt-4 space-y-0">
                  {MOCK_ACTIVITIES.slice(0, 7).map((activity, index, arr) => {
                    const Icon = ACTIVITY_ICONS[activity.type] ?? Eye;
                    const colorClass = ACTIVITY_COLORS[activity.type] ?? "bg-surface-400";
                    const isLast = index === arr.length - 1;
                    return (
                      <div key={activity.id} className="relative flex gap-3 pb-5 last:pb-0">
                        {!isLast && (
                          <span className="absolute left-[13px] top-7 h-full w-0.5 bg-surface-200 dark:bg-surface-700" />
                        )}
                        <span
                          className={cn(
                            "z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white shadow-sm",
                            colorClass
                          )}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0 pt-0.5">
                          <p className="text-xs leading-snug text-surface-600 dark:text-surface-300">
                            <span className="font-bold text-surface-900 dark:text-surface-100">
                              {activity.actor}
                            </span>{" "}
                            {activity.message}
                          </p>
                          <p className="mt-0.5 text-[11px] text-surface-400">
                            há {formatRelativeTime(getPostedDate(activity.hoursAgo))}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
              <Card padding="md" className="!bg-gradient-to-br !from-brand-600 !to-violet-700 !border-0">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-white/15 p-2.5 backdrop-blur">
                    <TrendingUp className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Destaque sua proposta</p>
                    <p className="mt-1 text-xs leading-relaxed text-blue-100">
                      Propostas destacadas recebem 5x mais visualizações do cliente e resposta em média 3x mais rápida.
                    </p>
                    <button
                      onClick={() => toast.success("Sua próxima proposta será destacada!")}
                      className="mt-3 rounded-lg bg-white px-3.5 py-2 text-xs font-extrabold text-brand-700 shadow-sm transition-transform hover:scale-[1.03] active:scale-95"
                    >
                      Impulsionar por R$ 19,90
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </aside>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Enviar proposta"
        description={`Para o projeto "${project.title}"`}
        size="lg"
      >
        <form onSubmit={handleSubmitProposal} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
              Carta de apresentação
            </label>
            <textarea
              rows={6}
              value={proposalForm.coverLetter}
              onChange={(e) => setProposalForm((f) => ({ ...f, coverLetter: e.target.value }))}
              placeholder="Explique por que você é a pessoa ideal para este projeto. Cite experiências relevantes, abordagem de trabalho e tire dúvidas do briefing..."
              className="w-full resize-none rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-900 placeholder:text-surface-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-100"
            />
            <p className="mt-1 text-right text-xs text-surface-400">
              {proposalForm.coverLetter.length}/2000 caracteres
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Valor da proposta (R$)"
              type="number"
              min={0}
              step={100}
              placeholder={`Ex.: ${project.budgetMin}`}
              value={proposalForm.amount}
              onChange={(e) => setProposalForm((f) => ({ ...f, amount: e.target.value }))}
              helperText={`Orçamento do cliente: ${budgetLabel}`}
            />
            <Input
              label="Prazo de entrega (dias)"
              type="number"
              min={1}
              placeholder="Ex.: 40"
              value={proposalForm.deliveryDays}
              onChange={(e) => setProposalForm((f) => ({ ...f, deliveryDays: e.target.value }))}
              helperText={`Cliente precisa até ${formatDate(deadline)}`}
            />
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-surface-50 p-3.5 dark:bg-surface-800/60">
            <input type="checkbox" defaultChecked className="mt-0.5 h-4 w-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500 dark:border-surface-600" />
            <span className="text-xs leading-relaxed text-surface-600 dark:text-surface-300">
              Quero destacar minha proposta por R$ 19,90 — aparece no topo da lista com selo especial e recebe 5x mais visualizações.
            </span>
          </label>

          <div className="flex gap-3 pt-1">
            <Button type="button" variant="ghost" className="flex-1" onClick={() => setModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" loading={submitting} icon={<FileText className="h-4 w-4" />} className="flex-1">
              Enviar proposta
            </Button>
          </div>
        </form>
      </Modal>

      <div className="fixed inset-x-0 bottom-16 z-40 border-t border-surface-200 bg-white/95 p-3 backdrop-blur dark:border-surface-800 dark:bg-surface-900/95 md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3 px-2">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-surface-500">{budgetLabel}</p>
            <p className="truncate text-[11px] text-surface-400">Prazo: {daysLeft} dias restantes</p>
          </div>
          <Button size="sm" icon={<Send className="h-4 w-4" />} onClick={() => setModalOpen(true)}>
            Enviar proposta
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
