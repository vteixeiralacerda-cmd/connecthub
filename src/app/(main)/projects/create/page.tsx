"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  AlertCircle,
  ArrowLeft,
  Bold,
  Building2,
  CalendarClock,
  Check,
  Eye,
  Italic,
  Layers,
  List,
  Laptop,
  MapPin,
  Plus,
  Rocket,
  Save,
  Sparkles,
  Tag,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { SERVICE_CATEGORIES, SKILL_SUGGESTIONS, WORK_MODE_OPTIONS } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

type WorkMode = "REMOTE" | "ONSITE" | "HYBRID";

const WORK_MODE_CARDS: {
  value: WorkMode;
  label: string;
  description: string;
  icon: React.ElementType;
}[] = [
  {
    value: "REMOTE",
    label: "Remoto",
    description: "Trabalho 100% à distância, de qualquer lugar do Brasil.",
    icon: Laptop,
  },
  {
    value: "ONSITE",
    label: "Presencial",
    description: "O freelancer trabalhará no seu endereço todos os dias.",
    icon: Building2,
  },
  {
    value: "HYBRID",
    label: "Híbrido",
    description: "Mix de dias remotos e presenciais combinados com o time.",
    icon: Layers,
  },
];

const BUDGET_SUGGESTIONS = [3000, 5000, 8000, 12000, 20000, 35000];

const initialForm = {
  title: "",
  description: "",
  categorySlug: "",
  budgetType: "range" as "range" | "fixed",
  budgetMin: "",
  budgetMax: "",
  deadline: "",
  skills: [] as string[],
  workMode: "REMOTE" as WorkMode,
  location: "",
};

export default function CreateProjectPage() {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [skillDraft, setSkillDraft] = useState("");
  const [publishing, setPublishing] = useState(false);

  const selectedCategory = useMemo(
    () => SERVICE_CATEGORIES.find((c) => c.slug === form.categorySlug),
    [form.categorySlug]
  );

  const skillSuggestions = useMemo(() => {
    const query = skillDraft.trim().toLowerCase();
    return SKILL_SUGGESTIONS.filter(
      (s) => s.toLowerCase().includes(query) && !form.skills.includes(s)
    ).slice(0, 8);
  }, [skillDraft, form.skills]);

  const completeness = useMemo(() => {
    const checks = [
      form.title.trim().length >= 10,
      form.description.trim().length >= 50,
      Boolean(form.categorySlug),
      Number(form.budgetMin) > 0 && (form.budgetType === "fixed" || Number(form.budgetMax) >= Number(form.budgetMin)),
      Boolean(form.deadline),
      form.skills.length > 0,
      form.workMode === "REMOTE" || Boolean(form.location.trim()),
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [form]);

  function updateField<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field as string]) return prev;
      const next = { ...prev };
      delete next[field as string];
      return next;
    });
  }

  function applyFormat(type: "bold" | "italic" | "list") {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const { selectionStart, selectionEnd, value } = textarea;
    const selected = value.slice(selectionStart, selectionEnd) || (type === "list" ? "\nItem" : "texto");
    let formatted: string;
    if (type === "bold") formatted = `**${selected}**`;
    else if (type === "italic") formatted = `*${selected}*`;
    else formatted = `\n- ${selected}`;
    const nextValue =
      value.slice(0, selectionStart) + formatted + value.slice(selectionEnd);
    updateField("description", nextValue);
    requestAnimationFrame(() => {
      textarea.focus();
      const cursor = selectionStart + formatted.length;
      textarea.setSelectionRange(cursor, cursor);
    });
  }

  function addSkill(skill: string) {
    const clean = skill.trim();
    if (!clean || form.skills.includes(clean)) return;
    if (form.skills.length >= 10) {
      toast.error("Máximo de 10 habilidades por projeto.");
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
    if (form.title.trim().length < 10) {
      nextErrors.title = "O título deve ter pelo menos 10 caracteres.";
    }
    if (form.description.trim().length < 50) {
      nextErrors.description = "Descreva o projeto com pelo menos 50 caracteres.";
    }
    if (!form.categorySlug) {
      nextErrors.categorySlug = "Selecione a categoria do projeto.";
    }
    if (Number(form.budgetMin) <= 0) {
      nextErrors.budgetMin = "Informe um valor maior que zero.";
    }
    if (form.budgetType === "range" && Number(form.budgetMax) < Number(form.budgetMin)) {
      nextErrors.budgetMax = "O valor máximo deve ser maior ou igual ao mínimo.";
    }
    if (!form.deadline) {
      nextErrors.deadline = "Escolha uma data limite para o projeto.";
    } else if (new Date(form.deadline).getTime() <= Date.now()) {
      nextErrors.deadline = "A data limite deve ser no futuro.";
    }
    if (form.skills.length === 0) {
      nextErrors.skills = "Adicione ao menos 1 habilidade.";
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
      toast.success("Projeto publicado! Freelancers já podem enviar propostas. 🚀");
      router.push("/projects");
    }, 1400);
  }

  function handleSaveDraft() {
    toast.success("Rascunho salvo! Você pode continuar depois em Meus Projetos.");
  }

  const today = new Date().toISOString().split("T")[0];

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

        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <Badge variant="primary">
            <Sparkles className="mr-1 h-3 w-3" /> Novo projeto
          </Badge>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50 sm:text-3xl">
            Publicar um projeto
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-surface-500 dark:text-surface-400">
            Descreva o que você precisa com clareza: quanto mais detalhes, melhores serão as propostas recebidas.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <form onSubmit={handlePublish} className="min-w-0 space-y-6">
            <Card padding="lg">
              <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
                <Tag className="h-5 w-5 text-brand-500" />
                Informações básicas
              </h2>

              <div className="mt-5 space-y-5">
                <div>
                  <Input
                    label="Título do projeto"
                    placeholder="Ex.: Desenvolvimento de e-commerce para loja de cafés especiais"
                    value={form.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    error={errors.title}
                    maxLength={90}
                  />
                  <p className="mt-1 text-right text-xs text-surface-400">{form.title.length}/90</p>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                    Descrição detalhada
                  </label>
                  <div className="rounded-xl border border-surface-200 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/50 dark:border-surface-700">
                    <div className="flex items-center gap-1 border-b border-surface-100 px-2 py-1.5 dark:border-surface-800">
                      <button
                        type="button"
                        onClick={() => applyFormat("bold")}
                        className="rounded-md p-1.5 text-surface-500 transition-colors hover:bg-surface-100 hover:text-surface-800 dark:hover:bg-surface-800 dark:hover:text-surface-200"
                        title="Negrito"
                      >
                        <Bold className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => applyFormat("italic")}
                        className="rounded-md p-1.5 text-surface-500 transition-colors hover:bg-surface-100 hover:text-surface-800 dark:hover:bg-surface-800 dark:hover:text-surface-200"
                        title="Itálico"
                      >
                        <Italic className="h-4 w-4" />
                      </button>
                      <span className="mx-1 h-4 w-px bg-surface-200 dark:bg-surface-700" />
                      <button
                        type="button"
                        onClick={() => applyFormat("list")}
                        className="rounded-md p-1.5 text-surface-500 transition-colors hover:bg-surface-100 hover:text-surface-800 dark:hover:bg-surface-800 dark:hover:text-surface-200"
                        title="Lista"
                      >
                        <List className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      ref={textareaRef}
                      rows={8}
                      value={form.description}
                      onChange={(e) => updateField("description", e.target.value)}
                      placeholder="Descreva o escopo, objetivos, entregáveis esperados e qualquer informação relevante para os freelancers..."
                      className={cn(
                        "w-full resize-none rounded-b-xl bg-transparent px-4 py-3 text-sm leading-relaxed text-surface-900 placeholder:text-surface-400 focus:outline-none dark:text-surface-100",
                        errors.description && "text-danger-500"
                      )}
                    />
                  </div>
                  {errors.description ? (
                    <p className="mt-1 flex items-center gap-1 text-sm text-danger-500">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.description}
                    </p>
                  ) : (
                    <p className="mt-1 text-xs text-surface-400">
                      Dica: use **negrito** para destacar pontos importantes.
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                    Categoria
                  </label>
                  <div className="relative">
                    <select
                      value={form.categorySlug}
                      onChange={(e) => updateField("categorySlug", e.target.value)}
                      className={cn(
                        "w-full appearance-none rounded-xl border bg-white px-4 py-3 pr-10 text-sm font-medium text-surface-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:bg-surface-900 dark:text-surface-100",
                        errors.categorySlug
                          ? "border-danger-500"
                          : "border-surface-200 dark:border-surface-700"
                      )}
                    >
                      <option value="">Selecione a categoria...</option>
                      {SERVICE_CATEGORIES.map((category) => (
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
              </div>
            </Card>

            <Card padding="lg">
              <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
                <Wallet className="h-5 w-5 text-brand-500" />
                Orçamento e prazo
              </h2>

              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-surface-100 p-1.5 dark:bg-surface-800">
                  {(["range", "fixed"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => updateField("budgetType", type)}
                      className={cn(
                        "relative rounded-lg px-3 py-2.5 text-sm font-bold transition-all",
                        form.budgetType === type
                          ? "bg-white text-brand-700 shadow-sm dark:bg-surface-900 dark:text-brand-300"
                          : "text-surface-500 hover:text-surface-700 dark:text-surface-400"
                      )}
                    >
                      {type === "range" ? "Faixa de valor" : "Valor fixo"}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {form.budgetType === "range" ? (
                    <motion.div
                      key="range"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="grid grid-cols-2 gap-4"
                    >
                      <Input
                        label="Valor mínimo (R$)"
                        type="number"
                        min={0}
                        step={100}
                        placeholder="Ex.: 5000"
                        value={form.budgetMin}
                        onChange={(e) => updateField("budgetMin", e.target.value)}
                        error={errors.budgetMin}
                      />
                      <Input
                        label="Valor máximo (R$)"
                        type="number"
                        min={0}
                        step={100}
                        placeholder="Ex.: 12000"
                        value={form.budgetMax}
                        onChange={(e) => updateField("budgetMax", e.target.value)}
                        error={errors.budgetMax}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="fixed"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                    >
                      <Input
                        label="Valor fixo (R$)"
                        type="number"
                        min={0}
                        step={100}
                        placeholder="Ex.: 9500"
                        value={form.budgetMin}
                        onChange={(e) => updateField("budgetMin", e.target.value)}
                        error={errors.budgetMin}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-wrap gap-2">
                  {BUDGET_SUGGESTIONS.map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() =>
                        form.budgetType === "fixed"
                          ? updateField("budgetMin", String(value))
                          : updateField("budgetMax", String(value))
                      }
                      className="rounded-full border border-surface-200 px-3 py-1.5 text-xs font-semibold text-surface-500 transition-all hover:border-brand-400 hover:text-brand-600 dark:border-surface-700 dark:text-surface-400"
                    >
                      {formatCurrency(value)}
                    </button>
                  ))}
                </div>

                <Input
                  label="Data limite de entrega"
                  type="date"
                  min={today}
                  value={form.deadline}
                  onChange={(e) => updateField("deadline", e.target.value)}
                  error={errors.deadline}
                  helperText="Prazo final para conclusão de todas as entregas do projeto."
                />
              </div>
            </Card>

            <Card padding="lg">
              <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
                <Sparkles className="h-5 w-5 text-brand-500" />
                Habilidades necessárias
              </h2>
              <p className="mt-1 text-sm text-surface-500">Adicione até 10 habilidades.</p>

              <div className="mt-4 flex flex-wrap gap-2">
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

              <div className="mt-4">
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
            </Card>

            <Card padding="lg">
              <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
                <Layers className="h-5 w-5 text-brand-500" />
                Modalidade de trabalho
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {WORK_MODE_CARDS.map((mode) => {
                  const Icon = mode.icon;
                  const isActive = form.workMode === mode.value;
                  return (
                    <button
                      key={mode.value}
                      type="button"
                      onClick={() => updateField("workMode", mode.value)}
                      className={cn(
                        "relative rounded-2xl border-2 p-4 text-left transition-all",
                        isActive
                          ? "border-brand-500 bg-brand-50 shadow-glow dark:bg-brand-900/30"
                          : "border-surface-200 hover:border-brand-300 dark:border-surface-700"
                      )}
                    >
                      {isActive && (
                        <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                      <Icon
                        className={cn(
                          "h-6 w-6",
                          isActive ? "text-brand-600 dark:text-brand-300" : "text-surface-400"
                        )}
                      />
                      <p
                        className={cn(
                          "mt-2 text-sm font-bold",
                          isActive ? "text-brand-700 dark:text-brand-200" : "text-surface-800 dark:text-surface-200"
                        )}
                      >
                        {mode.label}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-surface-500 dark:text-surface-400">
                        {mode.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {form.workMode !== "REMOTE" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4">
                      <Input
                        label="Local de trabalho"
                        placeholder="Ex.: São Paulo, SP — Vila Olímpia"
                        value={form.location}
                        onChange={(e) => updateField("location", e.target.value)}
                        error={errors.location}
                        icon={<MapPin className="h-4 w-4" />}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>

            <div className="sticky bottom-16 z-30 flex gap-3 rounded-2xl border border-surface-200 bg-white/95 p-3 shadow-medium backdrop-blur dark:border-surface-800 dark:bg-surface-900/95 md:bottom-4">
              <Button
                type="submit"
                loading={publishing}
                icon={<Rocket className="h-4 w-4" />}
                className="flex-1"
              >
                Publicar projeto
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

          <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
            <Card padding="lg">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-base font-bold text-surface-900 dark:text-surface-100">
                  <Eye className="h-4 w-4 text-brand-500" />
                  Pré-visualização
                </h3>
                <Badge variant={completeness === 100 ? "success" : "warning"}>
                  {completeness}% completo
                </Badge>
              </div>
              <Progress
                value={completeness}
                size="sm"
                color={completeness === 100 ? "success" : completeness >= 60 ? "brand" : "warning"}
                className="mt-3"
              />

              <div className="mt-5 rounded-2xl border border-surface-200 p-4 dark:border-surface-700">
                <div className="flex items-center justify-between">
                  <Badge variant="success" dot>Aberto</Badge>
                  <span className="text-[11px] font-medium text-surface-400">agora mesmo</span>
                </div>
                <h4 className="mt-2.5 line-clamp-2 text-sm font-bold leading-snug text-surface-900 dark:text-surface-100">
                  {form.title || "Título do seu projeto aparecerá aqui"}
                </h4>
                <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-surface-500 dark:text-surface-400">
                  {form.description ||
                    "A descrição detalhada do seu projeto será exibida aqui. Escreva com clareza sobre escopo, entregáveis e expectativas."}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-surface-50 p-2.5 dark:bg-surface-800/60">
                  <div>
                    <p className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-surface-400">
                      <TrendingUp className="h-3 w-3" /> Orçamento
                    </p>
                    <p className="mt-0.5 truncate text-xs font-extrabold text-surface-900 dark:text-surface-100">
                      {Number(form.budgetMin) > 0
                        ? form.budgetType === "fixed"
                          ? formatCurrency(Number(form.budgetMin))
                          : `${formatCurrency(Number(form.budgetMin))} – ${formatCurrency(Number(form.budgetMax) || 0)}`
                        : "—"}
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-surface-400">
                      <CalendarClock className="h-3 w-3" /> Prazo
                    </p>
                    <p className="mt-0.5 truncate text-xs font-extrabold text-surface-900 dark:text-surface-100">
                      {form.deadline
                        ? new Date(`${form.deadline}T12:00:00`).toLocaleDateString("pt-BR", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "—"}
                    </p>
                  </div>
                </div>

                {form.skills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {form.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                      >
                        {skill}
                      </span>
                    ))}
                    {form.skills.length > 4 && (
                      <span className="rounded-full bg-surface-100 px-2 py-0.5 text-[10px] font-bold text-surface-500 dark:bg-surface-800 dark:text-surface-400">
                        +{form.skills.length - 4}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-3 flex items-center gap-2 border-t border-surface-100 pt-3 dark:border-surface-800">
                  <Avatar name="Você" size="xs" />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-surface-700 dark:text-surface-300">
                      Sua empresa
                    </p>
                    <p className="truncate text-[10px] text-surface-400">
                      {selectedCategory?.name ?? "Categoria"} ·{" "}
                      {WORK_MODE_OPTIONS.find((m) => m.value === form.workMode)?.label}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card padding="md" className="!bg-gradient-to-br !from-accent-500 !to-orange-600 !border-0">
              <p className="text-sm font-extrabold text-white">Dica de ouro 💡</p>
              <p className="mt-1.5 text-xs leading-relaxed text-orange-50">
                Projetos com descrição acima de 500 caracteres recebem em média <strong>3x mais propostas qualificadas</strong>. Detalhe bem o escopo e evite retrabalho na seleção.
              </p>
            </Card>

            <Card padding="md">
              <p className="text-sm font-bold text-surface-900 dark:text-surface-100">
                Checklist de qualidade
              </p>
              <ul className="mt-3 space-y-2.5">
                {[
                  { done: form.title.trim().length >= 10, label: "Título claro e específico" },
                  { done: form.description.trim().length >= 50, label: "Descrição detalhada" },
                  { done: Boolean(form.categorySlug), label: "Categoria selecionada" },
                  { done: Number(form.budgetMin) > 0, label: "Orçamento definido" },
                  { done: Boolean(form.deadline), label: "Prazo estabelecido" },
                  { done: form.skills.length > 0, label: "Habilidades listadas" },
                ].map((item) => (
                  <li key={item.label} className="flex items-center gap-2.5 text-sm">
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors",
                        item.done
                          ? "bg-emerald-500 text-white"
                          : "border-2 border-surface-300 dark:border-surface-600"
                      )}
                    >
                      {item.done && <Check className="h-3 w-3" />}
                    </span>
                    <span
                      className={cn(
                        item.done
                          ? "font-semibold text-surface-700 dark:text-surface-300"
                          : "text-surface-400"
                      )}
                    >
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </aside>
        </div>
      </div>
    </AppLayout>
  );
}
