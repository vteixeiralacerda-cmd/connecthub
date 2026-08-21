"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Eye,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  ListChecks,
  Package,
  Plus,
  RefreshCw,
  Rocket,
  Save,
  ShieldCheck,
  Star,
  Trash2,
  Video as VideoIcon,
  Wallet,
  X,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SERVICE_CATEGORIES } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface PackageFormState {
  name: string;
  description: string;
  price: string;
  deliveryDays: string;
  features: string[];
}

interface FaqFormState {
  question: string;
  answer: string;
}

const STEPS = [
  { id: 1, title: "Informações Básicas", icon: FileText },
  { id: 2, title: "Preços e Pacotes", icon: Wallet },
  { id: 3, title: "Recursos", icon: ListChecks },
  { id: 4, title: "Pré-visualização", icon: Eye },
];

const INCLUDED_SUGGESTIONS = [
  "Arquivos-fonte editáveis",
  "Design responsivo",
  "Suporte por 30 dias",
  "Revisões ilimitadas de layout",
  "Direitos comerciais inclusos",
  "Entrega em alta resolução",
  "Consultoria de 30 minutos",
  "Documentação do projeto",
];

const COVER_GRADIENTS = [
  "from-brand-500 via-indigo-500 to-violet-600",
  "from-violet-500 via-purple-500 to-fuchsia-600",
  "from-emerald-500 via-teal-500 to-cyan-600",
  "from-orange-500 via-amber-500 to-yellow-500",
  "from-pink-500 via-rose-500 to-red-500",
  "from-sky-500 via-blue-500 to-indigo-600",
];

function parseNumber(value: string): number {
  return parseFloat(value.replace(",", ".")) || 0;
}

export default function CreateServicePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [featureDrafts, setFeatureDrafts] = useState<string[]>(["", "", ""]);
  const [includedDraft, setIncludedDraft] = useState("");

  const [form, setForm] = useState({
    title: "",
    categorySlug: "",
    description: "",
    videoUrl: "",
    packages: [
      { name: "Básico", description: "", price: "", deliveryDays: "", features: [] },
      { name: "Padrão", description: "", price: "", deliveryDays: "", features: [] },
      { name: "Premium", description: "", price: "", deliveryDays: "", features: [] },
    ] as PackageFormState[],
    included: [] as string[],
    revisions: "2",
    faqs: [{ question: "", answer: "" }] as FaqFormState[],
  });

  const selectedCategory = useMemo(
    () => SERVICE_CATEGORIES.find((category) => category.slug === form.categorySlug),
    [form.categorySlug]
  );

  const coverGradient =
    COVER_GRADIENTS[
      Math.max(0, SERVICE_CATEGORIES.findIndex((c) => c.slug === form.categorySlug)) %
        COVER_GRADIENTS.length
    ];

  function updateField<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field as string]) return prev;
      const next = { ...prev };
      delete next[field as string];
      return next;
    });
  }

  function updatePackage(index: number, patch: Partial<PackageFormState>) {
    setForm((prev) => ({
      ...prev,
      packages: prev.packages.map((pkg, i) => (i === index ? { ...pkg, ...patch } : pkg)),
    }));
    setErrors((prev) => {
      const next = { ...prev };
      Object.keys(next)
        .filter((key) => key.startsWith(`pkg-${index}-`))
        .forEach((key) => delete next[key]);
      return next;
    });
  }

  function validateStep(step: number): Record<string, string> {
    const stepErrors: Record<string, string> = {};

    if (step === 1) {
      if (form.title.trim().length < 10) {
        stepErrors.title = "O título deve ter pelo menos 10 caracteres.";
      } else if (form.title.trim().length > 90) {
        stepErrors.title = "O título deve ter no máximo 90 caracteres.";
      }
      if (!form.categorySlug) {
        stepErrors.categorySlug = "Selecione a categoria do serviço.";
      }
      if (form.description.trim().length < 50) {
        stepErrors.description = "A descrição deve ter pelo menos 50 caracteres.";
      }
      if (form.videoUrl.trim()) {
        try {
          new URL(form.videoUrl.trim());
        } catch {
          stepErrors.videoUrl = "Informe uma URL válida (ex.: https://youtube.com/...).";
        }
      }
    }

    if (step === 2) {
      form.packages.forEach((pkg, index) => {
        if (parseNumber(pkg.price) <= 0) {
          stepErrors[`pkg-${index}-price`] = "Informe um preço maior que zero.";
        }
        const days = parseInt(pkg.deliveryDays, 10);
        if (!days || days < 1 || days > 60) {
          stepErrors[`pkg-${index}-deliveryDays`] = "Prazo deve ser entre 1 e 60 dias.";
        }
        if (pkg.features.length === 0) {
          stepErrors[`pkg-${index}-features`] = "Adicione pelo menos 1 recurso ao pacote.";
        }
      });
    }

    if (step === 3) {
      if (form.included.length < 3) {
        stepErrors.included = "Adicione pelo menos 3 itens ao checklist.";
      }
      const revisions = parseInt(form.revisions, 10);
      if (isNaN(revisions) || revisions < 0 || revisions > 20) {
        stepErrors.revisions = "Informe entre 0 e 20 revisões.";
      }
      form.faqs.forEach((faq, index) => {
        if (faq.question.trim() && !faq.answer.trim()) {
          stepErrors[`faq-${index}`] = "Responda à pergunta ou remova o item.";
        }
        if (!faq.question.trim() && faq.answer.trim()) {
          stepErrors[`faq-${index}`] = "Escreva a pergunta ou remova o item.";
        }
      });
    }

    return stepErrors;
  }

  function goToStep(step: number) {
    if (step < currentStep) {
      setCurrentStep(step);
      setErrors({});
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const stepErrors = validateStep(currentStep);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      toast.error("Corrija os campos destacados antes de continuar.");
      return;
    }
    setCurrentStep(step);
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addPackageFeature(index: number) {
    const value = featureDrafts[index].trim();
    if (!value) return;
    const pkg = form.packages[index];
    if (pkg.features.includes(value)) {
      toast.error("Este recurso já foi adicionado.");
      return;
    }
    updatePackage(index, { features: [...pkg.features, value] });
    setFeatureDrafts((prev) => prev.map((draft, i) => (i === index ? "" : draft)));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[`pkg-${index}-features`];
      return next;
    });
  }

  function removePackageFeature(packageIndex: number, featureIndex: number) {
    const pkg = form.packages[packageIndex];
    updatePackage(packageIndex, {
      features: pkg.features.filter((_, i) => i !== featureIndex),
    });
  }

  function addIncluded(value: string) {
    const item = value.trim();
    if (!item) return;
    if (form.included.includes(item)) {
      toast.error("Este item já está na lista.");
      return;
    }
    updateField("included", [...form.included, item]);
    setIncludedDraft("");
  }

  function toggleSuggestion(suggestion: string) {
    if (form.included.includes(suggestion)) {
      updateField("included", form.included.filter((item) => item !== suggestion));
    } else {
      updateField("included", [...form.included, suggestion]);
    }
  }

  function updateFaq(index: number, patch: Partial<FaqFormState>) {
    setForm((prev) => ({
      ...prev,
      faqs: prev.faqs.map((faq, i) => (i === index ? { ...faq, ...patch } : faq)),
    }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[`faq-${index}`];
      return next;
    });
  }

  function addFaq() {
    updateField("faqs", [...form.faqs, { question: "", answer: "" }]);
  }

  function removeFaq(index: number) {
    if (form.faqs.length === 1) {
      updateFaq(0, { question: "", answer: "" });
      return;
    }
    updateField("faqs", form.faqs.filter((_, i) => i !== index));
  }

  function handleSaveDraft() {
    toast.success("Rascunho salvo com sucesso! Você pode continuar depois.");
  }

  function handlePublish() {
    for (let step = 1; step <= 3; step++) {
      const stepErrors = validateStep(step);
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        setCurrentStep(step);
        toast.error("Complete todas as etapas antes de publicar.");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }
    toast.success("Serviço publicado com sucesso! Ele já está visível no marketplace.");
  }

  const completedSteps = useMemo(() => {
    return STEPS.filter((step) => step.id < currentStep && Object.keys(validateStep(step.id)).length === 0).map(
      (step) => step.id
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep, form]);

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl px-4 py-6 lg:px-8 lg:py-8">
        <div className="flex items-center gap-3">
          <Link href="/services">
            <Button variant="ghost" size="sm" icon={<ArrowLeft className="h-4 w-4" />}>
              Voltar
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">
              Criar novo serviço
            </h1>
            <p className="text-sm text-surface-500">
              Descreva seu trabalho, defina pacotes e publique em poucos minutos.
            </p>
          </div>
        </div>

        <Card padding="md" className="mt-6">
          <div className="flex items-center">
            {STEPS.map((step, index) => {
              const isCompleted = completedSteps.includes(step.id);
              const isCurrent = currentStep === step.id;
              const Icon = isCompleted ? Check : step.icon;
              return (
                <div key={step.id} className={cn("flex items-center", index < STEPS.length - 1 && "flex-1")}>
                  <button
                    onClick={() => goToStep(step.id)}
                    disabled={step.id > currentStep}
                    className={cn(
                      "flex shrink-0 flex-col items-center gap-1.5 sm:flex-row sm:gap-2.5",
                      step.id <= currentStep ? "cursor-pointer" : "cursor-not-allowed"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-bold transition-all",
                        isCurrent
                          ? "border-brand-600 bg-brand-600 text-white shadow-glow"
                          : isCompleted
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : "border-surface-200 bg-white text-surface-400 dark:border-surface-700 dark:bg-surface-900"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className={cn(
                        "hidden text-xs font-semibold lg:block",
                        isCurrent
                          ? "text-brand-600 dark:text-brand-400"
                          : isCompleted
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-surface-400"
                      )}
                    >
                      {step.title}
                    </span>
                  </button>
                  {index < STEPS.length - 1 && (
                    <div className="mx-2 h-0.5 flex-1 overflow-hidden rounded-full bg-surface-200 dark:bg-surface-800 sm:mx-3">
                      <motion.div
                        initial={false}
                        animate={{ width: step.id < currentStep ? "100%" : "0%" }}
                        transition={{ duration: 0.4 }}
                        className="h-full rounded-full bg-brand-600"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="mt-6"
          >
            {currentStep === 1 && (
              <Card padding="lg" className="space-y-5">
                <div>
                  <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                    Informações básicas
                  </h2>
                  <p className="text-sm text-surface-500">
                    Comece com um título claro que descreva exatamente o que você entrega.
                  </p>
                </div>

                <Input
                  label="Título do serviço"
                  placeholder="Ex.: Criação de site profissional para pequenas empresas"
                  value={form.title}
                  maxLength={90}
                  onChange={(e) => updateField("title", e.target.value)}
                  error={errors.title}
                  helperText={`${form.title.length}/90 caracteres — seja específico e direto`}
                />

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                    Categoria
                  </label>
                  <div className="relative">
                    <select
                      value={form.categorySlug}
                      onChange={(e) => updateField("categorySlug", e.target.value)}
                      className={cn(
                        "w-full appearance-none rounded-xl border bg-white px-4 py-3 text-sm text-surface-900 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:bg-surface-900 dark:text-surface-100",
                        errors.categorySlug
                          ? "border-danger-500"
                          : "border-surface-200 dark:border-surface-700"
                      )}
                    >
                      <option value="">Selecione uma categoria...</option>
                      {SERVICE_CATEGORIES.map((category) => (
                        <option key={category.slug} value={category.slug}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                    <ChevronLeft className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 rotate-[-90deg] text-surface-400" />
                  </div>
                  {errors.categorySlug && (
                    <p className="mt-1 text-sm text-danger-500">{errors.categorySlug}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                    Descrição do serviço
                  </label>
                  <textarea
                    rows={7}
                    value={form.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    placeholder="Explique o que está incluído, seu processo de trabalho, diferenciais e para quem é ideal este serviço..."
                    className={cn(
                      "w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm text-surface-900 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:bg-surface-900 dark:text-surface-100 dark:placeholder:text-surface-500",
                      errors.description
                        ? "border-danger-500"
                        : "border-surface-200 dark:border-surface-700"
                    )}
                  />
                  <div className="mt-1 flex items-center justify-between">
                    {errors.description ? (
                      <p className="flex items-center gap-1 text-sm text-danger-500">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.description}
                      </p>
                    ) : (
                      <p className="text-sm text-surface-500">Mínimo de 50 caracteres</p>
                    )}
                    <span className="text-xs text-surface-400">{form.description.length} caracteres</span>
                  </div>
                </div>

                <Input
                  label="URL do vídeo de apresentação (opcional)"
                  placeholder="https://youtube.com/watch?v=..."
                  icon={<VideoIcon className="h-4 w-4" />}
                  value={form.videoUrl}
                  onChange={(e) => updateField("videoUrl", e.target.value)}
                  error={errors.videoUrl}
                  helperText="Vídeos aumentam em até 40% a chance de conversão"
                />
              </Card>
            )}

            {currentStep === 2 && (
              <div className="space-y-5">
                <Card padding="md" className="flex items-start gap-3 !bg-brand-50 dark:!bg-brand-900/20">
                  <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-brand-600 dark:text-brand-400" />
                  <p className="text-sm leading-relaxed text-brand-800 dark:text-brand-200">
                    Estruture três níveis de investimento. O pacote Básico atrai novos clientes, e os
                    upgrades aumentam o valor médio dos seus pedidos.
                  </p>
                </Card>

                {form.packages.map((pkg, index) => (
                  <Card key={index} padding="lg" className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold text-white",
                          index === 0 ? "bg-surface-500" : index === 1 ? "bg-brand-600" : "bg-accent-500"
                        )}
                      >
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-surface-900 dark:text-surface-100">
                          Pacote {pkg.name}
                        </h3>
                        <p className="text-xs text-surface-400">
                          {index === 0
                            ? "A porta de entrada para novos clientes"
                            : index === 1
                              ? "O equilíbrio entre preço e entrega"
                              : "A experiência completa"}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input
                        label="Nome do pacote"
                        value={pkg.name}
                        onChange={(e) => updatePackage(index, { name: e.target.value })}
                        placeholder="Ex.: Básico"
                      />
                      <Input
                        label="Descrição curta"
                        value={pkg.description}
                        onChange={(e) => updatePackage(index, { description: e.target.value })}
                        placeholder="Ex.: Ideal para começar com o essencial"
                      />
                      <Input
                        label="Preço (R$)"
                        type="number"
                        min={0}
                        step="10"
                        icon={<span className="text-sm font-semibold">R$</span>}
                        value={pkg.price}
                        onChange={(e) => updatePackage(index, { price: e.target.value })}
                        error={errors[`pkg-${index}-price`]}
                        placeholder="0,00"
                      />
                      <Input
                        label="Prazo de entrega (dias)"
                        type="number"
                        min={1}
                        max={60}
                        icon={<Clock className="h-4 w-4" />}
                        value={pkg.deliveryDays}
                        onChange={(e) => updatePackage(index, { deliveryDays: e.target.value })}
                        error={errors[`pkg-${index}-deliveryDays`]}
                        placeholder="Ex.: 5"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                        Recursos incluídos neste pacote
                      </label>
                      <div className="flex gap-2">
                        <input
                          value={featureDrafts[index]}
                          onChange={(e) =>
                            setFeatureDrafts((prev) =>
                              prev.map((draft, i) => (i === index ? e.target.value : draft))
                            )
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addPackageFeature(index);
                            }
                          }}
                          placeholder="Ex.: 3 propostas de design"
                          className={cn(
                            "w-full rounded-xl border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:bg-surface-900 dark:text-surface-100",
                            errors[`pkg-${index}-features`]
                              ? "border-danger-500"
                              : "border-surface-200 dark:border-surface-700"
                          )}
                        />
                        <Button
                          size="sm"
                          variant="secondary"
                          icon={<Plus className="h-4 w-4" />}
                          onClick={() => addPackageFeature(index)}
                          className="shrink-0 self-stretch"
                        >
                          Adicionar
                        </Button>
                      </div>
                      {errors[`pkg-${index}-features`] && (
                        <p className="mt-1 text-sm text-danger-500">{errors[`pkg-${index}-features`]}</p>
                      )}
                      {pkg.features.length > 0 && (
                        <ul className="mt-3 space-y-1.5">
                          {pkg.features.map((feature, featureIndex) => (
                            <li
                              key={feature}
                              className="flex items-center gap-2 rounded-lg bg-surface-50 px-3 py-2 text-sm dark:bg-surface-800"
                            >
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                              <span className="flex-1 text-surface-700 dark:text-surface-300">{feature}</span>
                              <button
                                onClick={() => removePackageFeature(index, featureIndex)}
                                className="rounded-md p-1 text-surface-400 transition-colors hover:bg-danger-50 hover:text-danger-500 dark:hover:bg-danger-500/10"
                                aria-label={`Remover ${feature}`}
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-5">
                <Card padding="lg" className="space-y-4">
                  <div>
                    <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
                      <ListChecks className="h-5 w-5 text-brand-500" />
                      O que está incluso
                    </h2>
                    <p className="text-sm text-surface-500">
                      Liste tudo que o cliente recebe ao contratar qualquer um dos seus pacotes.
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <input
                      value={includedDraft}
                      onChange={(e) => setIncludedDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addIncluded(includedDraft);
                        }
                      }}
                      placeholder="Ex.: Manual de identidade visual em PDF"
                      className={cn(
                        "w-full rounded-xl border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:bg-surface-900 dark:text-surface-100",
                        errors.included ? "border-danger-500" : "border-surface-200 dark:border-surface-700"
                      )}
                    />
                    <Button
                      size="sm"
                      variant="secondary"
                      icon={<Plus className="h-4 w-4" />}
                      onClick={() => addIncluded(includedDraft)}
                      className="shrink-0 self-stretch"
                    >
                      Adicionar
                    </Button>
                  </div>
                  {errors.included && (
                    <p className="flex items-center gap-1 text-sm text-danger-500">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.included}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {INCLUDED_SUGGESTIONS.map((suggestion) => {
                      const isSelected = form.included.includes(suggestion);
                      return (
                        <button
                          key={suggestion}
                          onClick={() => toggleSuggestion(suggestion)}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all",
                            isSelected
                              ? "border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300"
                              : "border-surface-200 text-surface-500 hover:border-brand-300 dark:border-surface-700 dark:text-surface-400"
                          )}
                        >
                          {isSelected ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <Plus className="h-3 w-3" />
                          )}
                          {suggestion}
                        </button>
                      );
                    })}
                  </div>

                  {form.included.length > 0 && (
                    <ul className="space-y-1.5">
                      {form.included.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 rounded-lg bg-surface-50 px-3 py-2 text-sm dark:bg-surface-800"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          <span className="flex-1 text-surface-700 dark:text-surface-300">{item}</span>
                          <button
                            onClick={() =>
                              updateField(
                                "included",
                                form.included.filter((included) => included !== item)
                              )
                            }
                            className="rounded-md p-1 text-surface-400 transition-colors hover:bg-danger-50 hover:text-danger-500 dark:hover:bg-danger-500/10"
                            aria-label={`Remover ${item}`}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>

                <Card padding="lg" className="space-y-4">
                  <div>
                    <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
                      <RefreshCw className="h-5 w-5 text-brand-500" />
                      Revisões
                    </h2>
                    <p className="text-sm text-surface-500">
                      Quantas rodadas de alteração estão inclusas por padrão em cada pedido.
                    </p>
                  </div>
                  <Input
                    label="Número de revisões"
                    type="number"
                    min={0}
                    max={20}
                    value={form.revisions}
                    onChange={(e) => updateField("revisions", e.target.value)}
                    error={errors.revisions}
                    helperText="Recomendado: entre 1 e 5 revisões"
                    className="max-w-[180px]"
                  />
                </Card>

                <Card padding="lg" className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
                        <HelpCircle className="h-5 w-5 text-brand-500" />
                        Perguntas frequentes
                      </h2>
                      <p className="text-sm text-surface-500">
                        Antecipe as dúvidas mais comuns dos seus clientes (opcional).
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      icon={<Plus className="h-4 w-4" />}
                      onClick={addFaq}
                    >
                      Nova pergunta
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {form.faqs.map((faq, index) => (
                      <div
                        key={index}
                        className="rounded-xl border border-surface-200 p-4 dark:border-surface-700"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <Badge variant="neutral">Pergunta {index + 1}</Badge>
                          <button
                            onClick={() => removeFaq(index)}
                            className="rounded-md p-1.5 text-surface-400 transition-colors hover:bg-danger-50 hover:text-danger-500 dark:hover:bg-danger-500/10"
                            aria-label="Remover pergunta"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="space-y-3">
                          <Input
                            label="Pergunta"
                            value={faq.question}
                            onChange={(e) => updateFaq(index, { question: e.target.value })}
                            placeholder="Ex.: Quais ferramentas você utiliza?"
                          />
                          <div>
                            <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                              Resposta
                            </label>
                            <textarea
                              rows={3}
                              value={faq.answer}
                              onChange={(e) => updateFaq(index, { answer: e.target.value })}
                              placeholder="Escreva uma resposta clara e objetiva..."
                              className={cn(
                                "w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:bg-surface-900 dark:text-surface-100",
                                errors[`faq-${index}`]
                                  ? "border-danger-500"
                                  : "border-surface-200 dark:border-surface-700"
                              )}
                            />
                            {errors[`faq-${index}`] && (
                              <p className="mt-1 text-sm text-danger-500">{errors[`faq-${index}`]}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-5">
                <Card padding="lg">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-surface-900 dark:text-surface-100">
                    <Eye className="h-5 w-5 text-brand-500" />
                    Pré-visualização do anúncio
                  </h2>
                  <p className="text-sm text-surface-500">
                    É assim que seu serviço aparecerá para os clientes no marketplace.
                  </p>

                  <div className="mt-5 grid gap-5 md:grid-cols-[320px_minmax(0,1fr)]">
                    <div className="overflow-hidden rounded-2xl border border-surface-200 shadow-soft dark:border-surface-800">
                      <div
                        className={cn(
                          "relative flex h-36 items-center justify-center bg-gradient-to-br",
                          coverGradient
                        )}
                      >
                        <ImageIcon className="h-9 w-9 text-white/90" />
                        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-bold uppercase text-surface-800 backdrop-blur">
                          {selectedCategory?.name ?? "Categoria"}
                        </span>
                      </div>
                      <div className="space-y-2 p-4">
                        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-surface-900 dark:text-surface-100">
                          {form.title || "Título do seu serviço aparecerá aqui"}
                        </h3>
                        <p className="line-clamp-3 text-xs leading-relaxed text-surface-500 dark:text-surface-400">
                          {form.description || "A descrição do seu serviço aparecerá aqui."}
                        </p>
                        <div className="flex items-center justify-between pt-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-wide text-surface-400">
                              A partir de
                            </p>
                            <p className="text-lg font-extrabold text-surface-900 dark:text-surface-100">
                              {formatCurrency(parseNumber(form.packages[0].price))}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-surface-500">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            Novo
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="min-w-0 space-y-4">
                      <div>
                        <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-surface-800 dark:text-surface-200">
                          <Package className="h-4 w-4 text-brand-500" />
                          Seus pacotes
                        </h4>
                        <div className="grid gap-2 sm:grid-cols-3">
                          {form.packages.map((pkg, index) => (
                            <div
                              key={index}
                              className="rounded-xl border border-surface-200 p-3 dark:border-surface-700"
                            >
                              <p className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-400">
                                {pkg.name}
                              </p>
                              <p className="mt-1 text-lg font-extrabold text-surface-900 dark:text-surface-100">
                                {formatCurrency(parseNumber(pkg.price))}
                              </p>
                              <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-surface-400">
                                <Clock className="h-3 w-3" />
                                {pkg.deliveryDays || "?"} dias •{" "}
                                {parseInt(form.revisions, 10) || 0} revisões
                              </p>
                              <p className="mt-1 line-clamp-2 text-[11px] text-surface-500 dark:text-surface-400">
                                {pkg.features.slice(0, 3).join(", ") || "Sem recursos definidos"}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-surface-800 dark:text-surface-200">
                          <ListChecks className="h-4 w-4 text-brand-500" />
                          Incluso em todos os pedidos ({form.included.length})
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {form.included.map((item) => (
                            <Badge key={item} variant="success">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {form.faqs.some((faq) => faq.question.trim()) && (
                        <div>
                          <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-surface-800 dark:text-surface-200">
                            <HelpCircle className="h-4 w-4 text-brand-500" />
                            FAQ ({form.faqs.filter((faq) => faq.question.trim()).length})
                          </h4>
                          <ul className="space-y-1 text-xs text-surface-500 dark:text-surface-400">
                            {form.faqs
                              .filter((faq) => faq.question.trim())
                              .map((faq, index) => (
                                <li key={index}>• {faq.question}</li>
                              ))}
                          </ul>
                        </div>
                      )}

                      <p className="flex items-center gap-1.5 rounded-xl bg-emerald-50 p-3 text-xs font-medium text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300">
                        <ShieldCheck className="h-4 w-4 shrink-0" />
                        Ao publicar, você concorda com as taxas de 10% sobre vendas e os prazos de
                        liberação do ConnectHub.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <Card padding="md" className="mt-6">
          <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {currentStep > 1 ? (
                <Button
                  variant="ghost"
                  icon={<ChevronLeft className="h-4 w-4" />}
                  onClick={() => goToStep(currentStep - 1)}
                >
                  Voltar etapa
                </Button>
              ) : (
                <Link href="/services">
                  <Button variant="ghost">Cancelar</Button>
                </Link>
              )}
            </div>
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
              <Button variant="secondary" icon={<Save className="h-4 w-4" />} onClick={handleSaveDraft}>
                Salvar rascunho
              </Button>
              {currentStep < 4 ? (
                <Button iconRight={<ChevronLeft className="h-4 w-4 rotate-180" />} onClick={() => goToStep(currentStep + 1)}>
                  Continuar
                </Button>
              ) : (
                <Button iconRight={<Rocket className="h-4 w-4" />} onClick={handlePublish}>
                  Publicar serviço
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
