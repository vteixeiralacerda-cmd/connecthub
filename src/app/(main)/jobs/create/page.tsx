"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  AlertCircle,
  ArrowLeft,
  Banknote,
  Building2,
  CalendarClock,
  Check,
  EyeOff,
  FileText,
  Globe,
  ListChecks,
  MapPin,
  Plus,
  Rocket,
  Save,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { SKILL_SUGGESTIONS, WORK_MODE_OPTIONS } from "@/lib/constants";
import { JOB_CATEGORIES, type JobSeniority, type SalaryType } from "@/lib/mock-jobs";
import { cn } from "@/lib/utils";

type WorkMode = "REMOTE" | "ONSITE" | "HYBRID";

const SENIORITY_SELECT: { value: JobSeniority; label: string }[] = [
  { value: "INTERN", label: "Estágio" },
  { value: "JUNIOR", label: "Júnior" },
  { value: "MID", label: "Pleno" },
  { value: "SENIOR", label: "Sênior" },
  { value: "LEAD", label: "Liderança (Tech Lead / Gerente)" },
];

const SALARY_TYPES: { value: SalaryType; label: string; suffix: string }[] = [
  { value: "hourly", label: "Por hora", suffix: "/hora" },
  { value: "monthly", label: "Mensal", suffix: "/mês" },
  { value: "annual", label: "Anual", suffix: "/ano" },
];

const COMPANY_SIZES = [
  "1-10 funcionários",
  "11-50 funcionários",
  "51-200 funcionários",
  "201-500 funcionários",
  "501-1.000 funcionários",
  "1.001-5.000 funcionários",
  "5.000+ funcionários",
];

const initialForm = {
  title: "",
  categorySlug: "",
  seniority: "PLENO" as JobSeniority,
  workMode: "REMOTE" as WorkMode,
  location: "",
  companyName: "",
  companyIndustry: "",
  companySize: COMPANY_SIZES[2],
  companyWebsite: "",
  description: "",
  requirementsText: "",
  benefitsText: "",
  salaryType: "monthly" as SalaryType,
  salaryMin: "",
  salaryMax: "",
  hideSalary: false,
  skills: [] as string[],
  deadline: "",
};

export default function CreateJobPage() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [skillDraft, setSkillDraft] = useState("");
  const [publishing, setPublishing] = useState(false);

  const skillSuggestions = useMemo(() => {
    const query = skillDraft.trim().toLowerCase();
    return SKILL_SUGGESTIONS.filter(
      (s) => s.toLowerCase().includes(query) && !form.skills.includes(s)
    ).slice(0, 8);
  }, [skillDraft, form.skills]);

  const requirements = useMemo(
    () =>
      form.requirementsText
        .split("\n")
        .map((line) => line.replace(/^[-•*]\s*/, "").trim())
        .filter(Boolean),
    [form.requirementsText]
  );

  const benefits = useMemo(
    () =>
      form.benefitsText
        .split("\n")
        .map((line) => line.replace(/^[-•*]\s*/, "").trim())
        .filter(Boolean),
    [form.benefitsText]
  );

  const completeness = useMemo(() => {
    const checks = [
      form.title.trim().length >= 8,
      Boolean(form.categorySlug),
      Boolean(form.companyName.trim()),
      form.description.trim().length >= 80,
      requirements.length >= 3,
      Number(form.salaryMin) > 0 && Number(form.salaryMax) >= Number(form.salaryMin),
      form.skills.length > 0,
      Boolean(form.deadline),
      form.workMode === "REMOTE" || Boolean(form.location.trim()),
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [form, requirements.length]);

  function updateField<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field as string]) return prev;
      const next = { ...prev };
      delete next[field as string];
      return next;
    });
  }

  function addSkill(skill: string) {
    const clean = skill.trim();
    if (!clean || form.skills.includes(clean)) return;
    if (form.skills.length >= 12) {
      toast.error("Máximo de 12 habilidades por vaga.");
      return;
    }
    updateField("skills", [...form.skills, clean]);
    setSkillDraft("");
  }

  function removeSkill(skill: string) {
    updateField("skills", form.skills.filter((s) => s !== skill));
  }

  function validate(): Record<string, string> {
    const nextErrors: Record<string, string> = {};
    if (form.title.trim().length < 8) {
      nextErrors.title = "O título da vaga deve ter pelo menos 8 caracteres.";
    }
    if (!form.categorySlug) {
      nextErrors.categorySlug = "Selecione a área da vaga.";
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = "Informe o nome da empresa.";
    }
    if (form.description.trim().length < 80) {
      nextErrors.description = "Descreva a vaga com pelo menos 80 caracteres.";
    }
    if (requirements.length < 3) {
      nextErrors.requirementsText = "Liste pelo menos 3 requisitos (um por linha).";
    }
    if (Number(form.salaryMin) <= 0) {
      nextErrors.salaryMin = "Informe o salário mínimo.";
    }
    if (!form.hideSalary && Number(form.salaryMax) < Number(form.salaryMin)) {
      nextErrors.salaryMax = "O salário máximo deve ser maior ou igual ao mínimo.";
    }
    if (form.skills.length === 0) {
      nextErrors.skills = "Adicione ao menos 1 habilidade.";
    }
    if (!form.deadline) {
      nextErrors.deadline = "Defina a data limite para candidaturas.";
    } else if (new Date(form.deadline).getTime() <= Date.now()) {
      nextErrors.deadline = "A data limite deve ser no futuro.";
    }
    if (form.workMode !== "REMOTE" && !form.location.trim()) {
      nextErrors.location = "Informe o local de trabalho.";
    }
    return nextErrors;
  }

  function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      toast.error("Revise os campos destacados antes de publicar.");
      return;
    }
    setPublishing(true);
    setTimeout(() => {
      setPublishing(false);
      toast.success("Vaga publicada! Ela já está visível para os candidatos. 🎉");
      router.push("/jobs");
    }, 1400);
  }

  function handleSaveDraft() {
    toast.success("Rascunho da vaga salvo com sucesso!");
  }

  const today = new Date().toISOString().split("T")[0];
  const activeSuffix = SALARY_TYPES.find((t) => t.value === form.salaryType)?.suffix ?? "";

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl px-4 py-6 lg:px-8 lg:py-8">
        <Link
          href="/jobs"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-surface-500 transition-colors hover:text-brand-600 dark:text-surface-400 dark:hover:text-brand-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para vagas
        </Link>

        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <Badge variant="primary">
            <Sparkles className="mr-1 h-3 w-3" /> Nova vaga
          </Badge>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50 sm:text-3xl">
            Publicar uma vaga
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-surface-500 dark:text-surface-400">
            Vagas completas e transparentes recebem até 40% mais candidaturas qualificadas.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <Progress
              value={completeness}
              size="sm"
              color={completeness === 100 ? "success" : completeness >= 60 ? "brand" : "warning"}
              className="max-w-xs"
            />
            <span className="text-xs font-bold text-surface-500">{completeness}% completo</span>
          </div>
        </motion.div>

        <form onSubmit={handlePublish} className="space-y-6">
          <Card padding="lg">
            <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
              <Tag className="h-5 w-5 text-brand-500" />
              Informações da vaga
            </h2>

            <div className="mt-5 space-y-5">
              <Input
                label="Título da vaga"
                placeholder="Ex.: Desenvolvedor(a) Front-end React Pleno"
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                error={errors.title}
                maxLength={80}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                    Área
                  </label>
                  <div className="relative">
                    <select
                      value={form.categorySlug}
                      onChange={(e) => updateField("categorySlug", e.target.value)}
                      className={cn(
                        "w-full appearance-none rounded-xl border bg-white px-4 py-3 pr-10 text-sm font-medium text-surface-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:bg-surface-900 dark:text-surface-100",
                        errors.categorySlug ? "border-danger-500" : "border-surface-200 dark:border-surface-700"
                      )}
                    >
                      <option value="">Selecione a área...</option>
                      {JOB_CATEGORIES.map((category) => (
                        <option key={category.slug} value={category.slug}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                    <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  {errors.categorySlug && (
                    <p className="mt-1 flex items-center gap-1 text-sm text-danger-500">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.categorySlug}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                    Senioridade
                  </label>
                  <div className="relative">
                    <select
                      value={form.seniority}
                      onChange={(e) => updateField("seniority", e.target.value as JobSeniority)}
                      className="w-full appearance-none rounded-xl border border-surface-200 bg-white px-4 py-3 pr-10 text-sm font-medium text-surface-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-100"
                    >
                      {SENIORITY_SELECT.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-surface-700 dark:text-surface-300">
                  Modelo de trabalho
                </label>
                <div className="grid grid-cols-3 gap-2 rounded-xl bg-surface-100 p-1.5 dark:bg-surface-800">
                  {WORK_MODE_OPTIONS.map((mode) => (
                    <button
                      key={mode.value}
                      type="button"
                      onClick={() => updateField("workMode", mode.value as WorkMode)}
                      className={cn(
                        "rounded-lg px-3 py-2.5 text-sm font-bold transition-all",
                        form.workMode === mode.value
                          ? "bg-white text-brand-700 shadow-sm dark:bg-surface-900 dark:text-brand-300"
                          : "text-surface-500 hover:text-surface-700 dark:text-surface-400"
                      )}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence>
                {form.workMode !== "REMOTE" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <Input
                      label="Local de trabalho"
                      placeholder="Ex.: São Paulo, SP — Pinheiros"
                      value={form.location}
                      onChange={(e) => updateField("location", e.target.value)}
                      error={errors.location}
                      icon={<MapPin className="h-4 w-4" />}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Card>

          <Card padding="lg">
            <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
              <Building2 className="h-5 w-5 text-brand-500" />
              Sobre a empresa
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Input
                label="Nome da empresa"
                placeholder="Ex.: NuvemPay Tecnologia"
                value={form.companyName}
                onChange={(e) => updateField("companyName", e.target.value)}
                error={errors.companyName}
              />
              <Input
                label="Setor / Indústria"
                placeholder="Ex.: Tecnologia Financeira (Fintech)"
                value={form.companyIndustry}
                onChange={(e) => updateField("companyIndustry", e.target.value)}
              />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                  Porte da empresa
                </label>
                <div className="relative">
                  <select
                    value={form.companySize}
                    onChange={(e) => updateField("companySize", e.target.value)}
                    className="w-full appearance-none rounded-xl border border-surface-200 bg-white px-4 py-3 pr-10 text-sm font-medium text-surface-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-100"
                  >
                    {COMPANY_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                  <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <Input
                label="Site da empresa"
                placeholder="Ex.: minhempresa.com.br"
                value={form.companyWebsite}
                onChange={(e) => updateField("companyWebsite", e.target.value)}
                icon={<Globe className="h-4 w-4" />}
              />
            </div>
          </Card>

          <Card padding="lg">
            <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
              <FileText className="h-5 w-5 text-brand-500" />
              Descrição e requisitos
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                  Descrição da vaga
                </label>
                <textarea
                  rows={7}
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="Descreva a posição, o time, os desafios e o impacto esperado do novo profissional..."
                  className={cn(
                    "w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm leading-relaxed text-surface-900 placeholder:text-surface-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:bg-surface-900 dark:text-surface-100",
                    errors.description ? "border-danger-500" : "border-surface-200 dark:border-surface-700"
                  )}
                />
                {errors.description ? (
                  <p className="mt-1 flex items-center gap-1 text-sm text-danger-500">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.description}
                  </p>
                ) : (
                  <p className="mt-1 text-right text-xs text-surface-400">{form.description.length} caracteres</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                  Requisitos obrigatórios{" "}
                  <span className="font-normal text-surface-400">(um por linha)</span>
                </label>
                <textarea
                  rows={5}
                  value={form.requirementsText}
                  onChange={(e) => updateField("requirementsText", e.target.value)}
                  placeholder={"3+ anos de experiência com React\nConhecimento em TypeScript\nInglês técnico intermediário"}
                  className={cn(
                    "w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm leading-relaxed text-surface-900 placeholder:text-surface-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:bg-surface-900 dark:text-surface-100",
                    errors.requirementsText ? "border-danger-500" : "border-surface-200 dark:border-surface-700"
                  )}
                />
                {requirements.length > 0 && !errors.requirementsText && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" /> {requirements.length} requisito{requirements.length !== 1 ? "s" : ""} listado{requirements.length !== 1 ? "s" : ""}
                  </p>
                )}
                {errors.requirementsText && (
                  <p className="mt-1 flex items-center gap-1 text-sm text-danger-500">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.requirementsText}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                  Benefícios{" "}
                  <span className="font-normal text-surface-400">(opcional — um por linha)</span>
                </label>
                <textarea
                  rows={4}
                  value={form.benefitsText}
                  onChange={(e) => updateField("benefitsText", e.target.value)}
                  placeholder={"Plano de saúde e odontológico\nAuxílio home office de R$ 300/mês\nDay off no aniversário"}
                  className="w-full resize-none rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm leading-relaxed text-surface-900 placeholder:text-surface-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-100"
                />
                {benefits.length > 0 && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" /> {benefits.length} benefício{benefits.length !== 1 ? "s" : ""} listado{benefits.length !== 1 ? "s" : ""}
                  </p>
                )}
              </div>
            </div>
          </Card>

          <Card padding="lg">
            <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
              <Banknote className="h-5 w-5 text-brand-500" />
              Remuneração
            </h2>

            <div className="mt-5 space-y-5">
              <div className="flex flex-wrap gap-2">
                {SALARY_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => updateField("salaryType", type.value)}
                    className={cn(
                      "rounded-xl border-2 px-4 py-2.5 text-sm font-bold transition-all",
                      form.salaryType === type.value
                        ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                        : "border-surface-200 text-surface-500 hover:border-brand-300 dark:border-surface-700 dark:text-surface-400"
                    )}
                  >
                    {type.label}
                  </button>
                ))}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label={`Salário mínimo (R$${activeSuffix})`}
                  type="number"
                  min={0}
                  step={100}
                  placeholder="Ex.: 8000"
                  value={form.salaryMin}
                  onChange={(e) => updateField("salaryMin", e.target.value)}
                  error={errors.salaryMin}
                />
                {!form.hideSalary && (
                  <Input
                    label={`Salário máximo (R$${activeSuffix})`}
                    type="number"
                    min={0}
                    step={100}
                    placeholder="Ex.: 12000"
                    value={form.salaryMax}
                    onChange={(e) => updateField("salaryMax", e.target.value)}
                    error={errors.salaryMax}
                  />
                )}
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-surface-50 p-3.5 dark:bg-surface-800/60">
                <input
                  type="checkbox"
                  checked={form.hideSalary}
                  onChange={(e) => updateField("hideSalary", e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500 dark:border-surface-600"
                />
                <span className="text-xs leading-relaxed text-surface-600 dark:text-surface-300">
                  <EyeOff className="mr-1 inline h-3.5 w-3.5" />
                  Ocultar faixa salarial dos candidatos. Vagas com salário visível recebem mais candidaturas.
                </span>
              </label>
            </div>
          </Card>

          <Card padding="lg">
            <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
              <Sparkles className="h-5 w-5 text-brand-500" />
              Habilidades e prazo
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <div className="flex flex-wrap gap-2">
                  {form.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="rounded-full p-0.5 transition-colors hover:bg-white/20"
                        aria-label={`Remover ${skill}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                  {form.skills.length === 0 && (
                    <p className="text-sm text-surface-400">Nenhuma habilidade adicionada ainda.</p>
                  )}
                </div>

                <div className="mt-3">
                  <Input
                    placeholder="Digite uma habilidade e pressione Enter..."
                    value={skillDraft}
                    onChange={(e) => setSkillDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill(skillDraft);
                      }
                    }}
                    icon={<Plus className="h-4 w-4" />}
                  />
                  {errors.skills && (
                    <p className="mt-1 flex items-center gap-1 text-sm text-danger-500">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.skills}
                    </p>
                  )}
                </div>

                {skillSuggestions.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {skillSuggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => addSkill(suggestion)}
                        className="rounded-full border border-dashed border-surface-300 px-3 py-1 text-xs font-semibold text-surface-500 transition-all hover:border-brand-400 hover:bg-brand-50 hover:text-brand-600 dark:border-surface-600 dark:text-surface-400 dark:hover:bg-brand-900/30"
                      >
                        + {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Input
                label="Data limite para candidaturas"
                type="date"
                min={today}
                value={form.deadline}
                onChange={(e) => updateField("deadline", e.target.value)}
                error={errors.deadline}
                icon={<CalendarClock className="h-4 w-4" />}
              />
            </div>
          </Card>

          <div className="sticky bottom-16 z-30 flex gap-3 rounded-2xl border border-surface-200 bg-white/95 p-3 shadow-medium backdrop-blur dark:border-surface-800 dark:bg-surface-900/95 md:bottom-4">
            <Button
              type="submit"
              loading={publishing}
              icon={<Rocket className="h-4 w-4" />}
              className="flex-1"
            >
              Publicar vaga
            </Button>
            <Button
              type="button"
              variant="outline"
              icon={<Save className="h-4 w-4" />}
              onClick={handleSaveDraft}
            >
              Salvar rascunho
            </Button>
          </div>
        </form>

        <Card padding="md" className="mt-6 !bg-gradient-to-br !from-brand-600 !to-violet-700 !border-0">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white/15 p-2.5 backdrop-blur">
              <ListChecks className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Vagas transparentes atraem mais talentos</p>
              <p className="mt-1 text-xs leading-relaxed text-blue-100">
                Anunciar a faixa salarial aumenta as candidaturas qualificadas em até 75% e reduz o tempo de contratação pela metade. Considere manter a faixa visível.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
