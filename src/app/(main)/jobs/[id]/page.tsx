"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  BadgeCheck,
  Banknote,
  Bookmark,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Clock3,
  ExternalLink,
  FileUp,
  Globe,
  Heart,
  Layers,
  ListChecks,
  MapPin,
  Send,
  Share2,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Progress } from "@/components/ui/progress";
import {
  getJobById,
  getSimilarJobs,
  type JobSeniority,
  type JobWorkMode,
} from "@/lib/mock-jobs";
import { formatCurrency, formatDate, getInitials } from "@/lib/utils";
import { cn } from "@/lib/utils";

const SENIORITY_LABELS: Record<JobSeniority, string> = {
  INTERN: "Estágio",
  JUNIOR: "Júnior",
  MID: "Pleno",
  SENIOR: "Sênior",
  LEAD: "Liderança",
};

const WORK_MODE_LABELS: Record<JobWorkMode, string> = {
  REMOTE: "Remoto",
  ONSITE: "Presencial",
  HYBRID: "Híbrido",
};

function formatSalary(job: { salaryMin: number; salaryMax: number; salaryType: string }) {
  const suffix =
    job.salaryType === "hourly" ? "/hora" : job.salaryType === "annual" ? "/ano" : "/mês";
  return `${formatCurrency(job.salaryMin)} – ${formatCurrency(job.salaryMax)}${suffix}`;
}

interface SimilarJobCardProps {
  job: NonNullable<ReturnType<typeof getJobById>>;
}

function SimilarJobCard({ job }: SimilarJobCardProps) {
  return (
    <Link href={`/jobs/${job.id}`} className="block">
      <div className="group flex items-center gap-3 rounded-xl border border-surface-200 p-3 transition-all hover:border-brand-300 hover:bg-brand-50/50 dark:border-surface-700 dark:hover:border-brand-700 dark:hover:bg-brand-900/20">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white shadow-sm",
            job.company.color
          )}
        >
          {getInitials(job.company.name)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold text-surface-900 transition-colors group-hover:text-brand-600 dark:text-surface-100 dark:group-hover:text-brand-400">
            {job.title}
          </p>
          <p className="truncate text-[11px] text-surface-400">
            {job.company.name} · {WORK_MODE_LABELS[job.workMode]}
          </p>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-surface-300 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-500" />
      </div>
    </Link>
  );
}

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = typeof params.id === "string" ? params.id : "job-001";

  const job = useMemo(() => getJobById(jobId) ?? getJobById("job-001")!, [jobId]);
  const similarJobs = useMemo(() => getSimilarJobs(job, 4), [job]);

  const [applyOpen, setApplyOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeFile, setResumeFile] = useState<string | null>(null);
  const [phone, setPhone] = useState("");

  const postedDate = new Date(Date.now() - job.postedDaysAgo * 24 * 60 * 60 * 1000);
  const deadlineDate = new Date(Date.now() + job.applicationDeadlineDaysFromNow * 24 * 60 * 60 * 1000);
  const daysLeft = Math.ceil(
    (deadlineDate.getTime() - Date.now()) / (24 * 60 * 60 * 1000)
  );
  const applicationLimit = 150;
  const fillPercent = Math.min(Math.round((job.applicationCount / applicationLimit) * 100), 100);

  function handleSelectResume(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Arquivo muito grande. Limite de 5MB.");
      return;
    }
    setResumeFile(file.name);
    toast.success("Currículo anexado!");
  }

  function handleSubmitApplication(e: React.FormEvent) {
    e.preventDefault();
    if (!coverLetter.trim()) {
      toast.error("Escreva uma carta de apresentação.");
      return;
    }
    if (!resumeFile) {
      toast.error("Anexe seu currículo em PDF ou DOCX.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setApplyOpen(false);
      setCoverLetter("");
      setResumeFile(null);
      toast.success("Candidatura enviada! A empresa responderá em até 7 dias. 🎉");
    }, 1400);
  }

  function toggleSave() {
    setIsSaved((prev) => {
      toast.success(prev ? "Vaga removida dos salvos" : "Vaga salva!");
      return !prev;
    });
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
        <Link
          href="/jobs"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-surface-500 transition-colors hover:text-brand-600 dark:text-surface-400 dark:hover:text-brand-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para vagas
        </Link>

        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <Card padding="lg">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div
                className={cn(
                  "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-extrabold text-white shadow-medium",
                  job.company.color
                )}
              >
                {getInitials(job.company.name)}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={job.seniority === "SENIOR" || job.seniority === "LEAD" ? "warning" : "primary"}>
                    {SENIORITY_LABELS[job.seniority]}
                  </Badge>
                  <Badge variant="neutral">
                    {job.workMode === "REMOTE" ? (
                      <Globe className="mr-1 h-3 w-3" />
                    ) : job.workMode === "HYBRID" ? (
                      <Layers className="mr-1 h-3 w-3" />
                    ) : (
                      <Building2 className="mr-1 h-3 w-3" />
                    )}
                    {WORK_MODE_LABELS[job.workMode]}
                  </Badge>
                  <Badge variant="success" dot>Aberta</Badge>
                </div>

                <h1 className="mt-2.5 text-2xl font-extrabold leading-tight tracking-tight text-surface-900 dark:text-surface-50 sm:text-3xl">
                  {job.title}
                </h1>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-surface-500 dark:text-surface-400">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-surface-700 dark:text-surface-300">
                    {job.company.name}
                    <BadgeCheck className="h-4 w-4 text-brand-500" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" /> {job.company.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="h-4 w-4" /> Publicada{" "}
                    {job.postedDaysAgo <= 1 ? "hoje" : `há ${job.postedDaysAgo} dias`}
                  </span>
                </p>
              </div>

              <div className="flex shrink-0 gap-2 sm:flex-col">
                <button
                  onClick={() => toast("Link da vaga copiado!")}
                  className="rounded-xl border border-surface-200 p-2.5 text-surface-500 transition-colors hover:border-brand-300 hover:text-brand-600 dark:border-surface-700 dark:text-surface-400"
                  aria-label="Compartilhar vaga"
                >
                  <Share2 className="h-5 w-5" />
                </button>
                <button
                  onClick={toggleSave}
                  className={cn(
                    "rounded-xl border border-surface-200 p-2.5 transition-colors dark:border-surface-700",
                    isSaved
                      ? "border-rose-200 bg-rose-50 text-rose-500 dark:bg-rose-900/30"
                      : "text-surface-500 hover:border-rose-300 hover:text-rose-500 dark:text-surface-400"
                  )}
                  aria-label="Salvar vaga"
                >
                  <Heart className={cn("h-5 w-5", isSaved && "fill-current")} />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="rounded-xl bg-emerald-50 p-3.5 dark:bg-emerald-900/20">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                  <Banknote className="h-3.5 w-3.5" /> Faixa salarial
                </p>
                <p className="mt-1 truncate text-base font-extrabold text-emerald-800 dark:text-emerald-200">
                  {formatSalary(job)}
                </p>
              </div>
              <div className="rounded-xl bg-surface-50 p-3.5 dark:bg-surface-800/60">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-surface-400">
                  <CalendarClock className="h-3.5 w-3.5" /> Candidaturas até
                </p>
                <p className="mt-1 truncate text-base font-extrabold text-surface-900 dark:text-surface-50">
                  {formatDate(deadlineDate)}
                </p>
                <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  faltam {daysLeft} dias
                </p>
              </div>
              <div className="rounded-xl bg-surface-50 p-3.5 dark:bg-surface-800/60">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-surface-400">
                  <Users className="h-3.5 w-3.5" /> Candidaturas
                </p>
                <p className="mt-1 truncate text-base font-extrabold text-surface-900 dark:text-surface-50">
                  {job.applicationCount} pessoas
                </p>
                <Progress value={fillPercent} size="sm" color={fillPercent > 80 ? "danger" : "brand"} className="mt-1.5" />
              </div>
              <div className="rounded-xl bg-surface-50 p-3.5 dark:bg-surface-800/60">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-surface-400">
                  <Sparkles className="h-3.5 w-3.5" /> Tipo de contrato
                </p>
                <p className="mt-1 truncate text-base font-extrabold text-surface-900 dark:text-surface-50">
                  CLT Efetivo
                </p>
              </div>
            </div>

            <Button
              size="lg"
              icon={<Send className="h-5 w-5" />}
              onClick={() => setApplyOpen(true)}
              className="mt-6 w-full sm:w-auto"
            >
              Candidatar-se agora
            </Button>
          </Card>
        </motion.div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0 space-y-6">
            <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
              <Card padding="lg">
                <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">Sobre a vaga</h2>
                <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-surface-600 dark:text-surface-300">
                  {job.description}
                </p>

                <h3 className="mt-6 flex items-center gap-2 text-base font-bold text-surface-900 dark:text-surface-100">
                  <ListChecks className="h-4 w-4 text-brand-500" />
                  Principais responsabilidades
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-surface-600 dark:text-surface-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>

                <h3 className="mt-6 flex items-center gap-2 text-base font-bold text-surface-900 dark:text-surface-100">
                  <BadgeCheck className="h-4 w-4 text-brand-500" />
                  Requisitos obrigatórios
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {job.requirements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-surface-600 dark:text-surface-300">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      {item}
                    </li>
                  ))}
                </ul>

                <h3 className="mt-6 flex items-center gap-2 text-base font-bold text-surface-900 dark:text-surface-100">
                  <Sparkles className="h-4 w-4 text-accent-500" />
                  Benefícios
                </h3>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {job.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-start gap-2.5 rounded-xl bg-surface-50 p-3 text-sm leading-relaxed text-surface-600 dark:bg-surface-800/60 dark:text-surface-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                      {benefit}
                    </div>
                  ))}
                </div>

                <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-surface-400">
                  Habilidades esperadas
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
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
          </div>

          <aside className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
              <Card padding="lg">
                <h3 className="text-base font-bold text-surface-900 dark:text-surface-100">Sobre a empresa</h3>
                <div className="mt-4 flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow-sm",
                      job.company.color
                    )}
                  >
                    {getInitials(job.company.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-surface-900 dark:text-surface-100">
                      {job.company.name}
                    </p>
                    <p className="truncate text-xs text-surface-400">{job.company.industry}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-surface-500 dark:text-surface-400">
                  {job.company.about}
                </p>

                <dl className="mt-4 space-y-3 border-t border-surface-100 pt-4 text-sm dark:border-surface-800">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="shrink-0 text-surface-500">Porte</dt>
                    <dd className="truncate text-right font-semibold text-surface-800 dark:text-surface-200">
                      {job.company.size}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="shrink-0 text-surface-500">Sede</dt>
                    <dd className="truncate text-right font-semibold text-surface-800 dark:text-surface-200">
                      {job.company.location}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="shrink-0 text-surface-500">Site</dt>
                    <dd className="truncate text-right">
                      <a
                        href={`https://${job.company.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline dark:text-brand-400"
                      >
                        {job.company.website}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </dd>
                  </div>
                </dl>

                <Button
                  variant="secondary"
                  icon={<Building2 className="h-4 w-4" />}
                  className="mt-4 w-full"
                  onClick={() => toast.success("Perfil completo da empresa em breve!")}
                >
                  Ver perfil da empresa
                </Button>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
              <Card padding="lg">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-surface-900 dark:text-surface-100">Vagas similares</h3>
                  <Link href="/jobs" className="text-xs font-bold text-brand-600 hover:underline dark:text-brand-400">
                    Ver todas
                  </Link>
                </div>
                <div className="mt-4 space-y-2.5">
                  {similarJobs.map((similar) => (
                    <SimilarJobCard key={similar.id} job={similar} />
                  ))}
                </div>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
              <Card padding="md" className="!bg-gradient-to-br !from-brand-600 !to-indigo-700 !border-0">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-white/15 p-2.5 backdrop-blur">
                    <Bookmark className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Aumente suas chances</p>
                    <p className="mt-1 text-xs leading-relaxed text-blue-100">
                      Candidatos com carta de apresentação personalizada têm <strong>2,8x mais chances</strong> de serem chamados para entrevista.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </aside>
        </div>
      </div>

      <Modal
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
        title={`Candidatar-se: ${job.title}`}
        description={`${job.company.name} · ${WORK_MODE_LABELS[job.workMode]} · ${job.company.location}`}
        size="lg"
      >
        <form onSubmit={handleSubmitApplication} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
              Carta de apresentação
            </label>
            <textarea
              rows={6}
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              placeholder={`Olá, equipe do ${job.company.name}! Conte por que você é ideal para esta vaga: experiências relevantes, projetos que já fez e o que te motiva nessa oportunidade...`}
              className="w-full resize-none rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-900 placeholder:text-surface-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-100"
            />
            <p className="mt-1 text-right text-xs text-surface-400">{coverLetter.length}/3000 caracteres</p>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
              Currículo (PDF ou DOCX, máx. 5MB)
            </label>
            <label
              htmlFor="resume-upload"
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-8 text-center transition-all",
                resumeFile
                  ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20"
                  : "border-surface-300 hover:border-brand-400 hover:bg-brand-50/50 dark:border-surface-600 dark:hover:bg-brand-900/20"
              )}
            >
              <input
                id="resume-upload"
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleSelectResume}
              />
              {resumeFile ? (
                <>
                  <FileUp className="h-8 w-8 text-emerald-500" />
                  <p className="mt-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                    {resumeFile}
                  </p>
                  <p className="mt-0.5 text-xs text-surface-400">
                    Clique para trocar o arquivo
                  </p>
                </>
              ) : (
                <>
                  <Upload className="h-8 w-8 text-surface-400" />
                  <p className="mt-2 text-sm font-semibold text-surface-600 dark:text-surface-300">
                    Arraste seu currículo aqui ou clique para selecionar
                  </p>
                  <p className="mt-0.5 text-xs text-surface-400">PDF, DOC ou DOCX até 5MB</p>
                </>
              )}
            </label>
          </div>

          <Input
            label="Telefone com WhatsApp (opcional)"
            placeholder="(11) 98765-4321"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            helperText="A empresa pode usar este número para agendar a entrevista."
          />

          <div className="flex gap-3 pt-1">
            <Button type="button" variant="ghost" className="flex-1" onClick={() => setApplyOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" loading={submitting} icon={<Send className="h-4 w-4" />} className="flex-1">
              Enviar candidatura
            </Button>
          </div>
        </form>
      </Modal>

      <AnimatePresence>
        {applyOpen && null}
      </AnimatePresence>

      <div className="fixed inset-x-0 bottom-16 z-40 border-t border-surface-200 bg-white/95 p-3 backdrop-blur dark:border-surface-800 dark:bg-surface-900/95 md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3 px-2">
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {formatSalary(job)}
            </p>
            <p className="truncate text-[11px] text-surface-400">
              Encerra em {daysLeft} dias · {job.applicationCount} candidatos
            </p>
          </div>
          <Button size="sm" icon={<Send className="h-4 w-4" />} onClick={() => setApplyOpen(true)}>
            Candidatar-se
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
