"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Banknote,
  Briefcase,
  Building2,
  ChevronRight,
  Clock3,
  Eye,
  Heart,
  Laptop,
  Layers,
  MapPin,
  Plus,
  SearchX,
  Send,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  JOB_CATEGORIES,
  MOCK_JOBS,
  type JobSeniority,
  type JobWorkMode,
  type MockJob,
} from "@/lib/mock-jobs";
import { formatCurrency, getInitials } from "@/lib/utils";
import { cn } from "@/lib/utils";

type SortOption = "relevancia" | "recentes" | "salario";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "relevancia", label: "Mais relevantes" },
  { value: "recentes", label: "Mais recentes" },
  { value: "salario", label: "Maior salário" },
];

const SENIORITY_FILTERS: { value: JobSeniority; label: string }[] = [
  { value: "INTERN", label: "Estágio" },
  { value: "JUNIOR", label: "Júnior" },
  { value: "MID", label: "Pleno" },
  { value: "SENIOR", label: "Sênior" },
  { value: "LEAD", label: "Liderança" },
];

const WORK_MODE_FILTERS: { value: JobWorkMode; label: string }[] = [
  { value: "REMOTE", label: "Remoto" },
  { value: "HYBRID", label: "Híbrido" },
  { value: "ONSITE", label: "Presencial" },
];

function getSeniorityLabel(seniority: JobSeniority) {
  return SENIORITY_FILTERS.find((s) => s.value === seniority)?.label ?? seniority;
}

function getWorkModeLabel(mode: JobWorkMode) {
  return WORK_MODE_FILTERS.find((m) => m.value === mode)?.label ?? mode;
}

function getSeniorityBadgeVariant(seniority: JobSeniority) {
  switch (seniority) {
    case "INTERN":
    case "JUNIOR":
      return "success" as const;
    case "MID":
      return "primary" as const;
    case "SENIOR":
      return "warning" as const;
    case "LEAD":
      return "danger" as const;
  }
}

function formatSalary(job: Pick<MockJob, "salaryMin" | "salaryMax" | "salaryType">) {
  const suffix =
    job.salaryType === "hourly" ? "/h" : job.salaryType === "annual" ? "/ano" : "/mês";
  if (job.salaryType === "hourly") {
    return `${formatCurrency(job.salaryMin)} – ${formatCurrency(job.salaryMax)}${suffix}`;
  }
  const formatK = (v: number) =>
    v >= 1000 ? `R$ ${(v / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}k` : formatCurrency(v);
  return `${formatK(job.salaryMin)} – ${formatK(job.salaryMax)}${suffix}`;
}

interface FiltersState {
  seniorities: JobSeniority[];
  workModes: JobWorkMode[];
  salaryMin: string;
}

const DEFAULT_FILTERS: FiltersState = { seniorities: [], workModes: [], salaryMin: "" };

interface FilterPanelProps {
  filters: FiltersState;
  activeCount: number;
  onChange: (filters: FiltersState) => void;
  onClear: () => void;
}

function FilterPanel({ filters, activeCount, onChange, onClear }: FilterPanelProps) {
  function toggle<T extends string>(field: "seniorities" | "workModes", value: T) {
    const current = filters[field] as string[];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange({ ...filters, [field]: next });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-base font-bold text-surface-900 dark:text-surface-100">
          <SlidersHorizontal className="h-4 w-4 text-brand-500" />
          Filtros
          {activeCount > 0 && (
            <Badge variant="primary" size="sm">
              {activeCount}
            </Badge>
          )}
        </h3>
        <button
          onClick={onClear}
          className="text-xs font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400"
        >
          Limpar tudo
        </button>
      </div>

      <div>
        <p className="mb-2 flex items-center gap-2 text-sm font-bold text-surface-800 dark:text-surface-200">
          <Briefcase className="h-4 w-4 text-brand-500" /> Senioridade
        </p>
        <div className="space-y-2">
          {SENIORITY_FILTERS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-sm transition-colors hover:bg-surface-50 dark:hover:bg-surface-800"
            >
              <input
                type="checkbox"
                checked={filters.seniorities.includes(option.value)}
                onChange={() => toggle("seniorities", option.value)}
                className="h-4 w-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500 dark:border-surface-600"
              />
              <span className="text-surface-700 dark:text-surface-300">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 flex items-center gap-2 text-sm font-bold text-surface-800 dark:text-surface-200">
          <Laptop className="h-4 w-4 text-brand-500" /> Modelo de trabalho
        </p>
        <div className="space-y-2">
          {WORK_MODE_FILTERS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-sm transition-colors hover:bg-surface-50 dark:hover:bg-surface-800"
            >
              <input
                type="checkbox"
                checked={filters.workModes.includes(option.value)}
                onChange={() => toggle("workModes", option.value)}
                className="h-4 w-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500 dark:border-surface-600"
              />
              <span className="text-surface-700 dark:text-surface-300">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 flex items-center gap-2 text-sm font-bold text-surface-800 dark:text-surface-200">
          <Banknote className="h-4 w-4 text-brand-500" /> Salário mínimo
        </p>
        <Input
          type="number"
          min={0}
          step={500}
          placeholder="Ex.: 8000"
          value={filters.salaryMin}
          onChange={(e) => onChange({ ...filters, salaryMin: e.target.value })}
          className="py-2 text-sm"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[5000, 10000, 15000, 20000].map((value) => (
            <button
              key={value}
              onClick={() => onChange({ ...filters, salaryMin: String(value) })}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all",
                filters.salaryMin === String(value)
                  ? "border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-900/30"
                  : "border-surface-200 text-surface-500 hover:border-brand-300 dark:border-surface-700 dark:text-surface-400"
              )}
            >
              R$ {(value / 1000).toLocaleString("pt-BR")}k+
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function countActiveFilters(filters: FiltersState): number {
  let count = 0;
  if (filters.seniorities.length > 0) count++;
  if (filters.workModes.length > 0) count++;
  if (filters.salaryMin) count++;
  return count;
}

interface JobCardProps {
  job: MockJob;
  index: number;
  isSaved: boolean;
  onToggleSave: () => void;
}

function JobCard({ job, index, isSaved, onToggleSave }: JobCardProps) {
  const postedLabel =
    job.postedDaysAgo === 0
      ? "hoje"
      : job.postedDaysAgo === 1
        ? "ontem"
        : `há ${job.postedDaysAgo} dias`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.25) }}
    >
      <Card padding="none" hover className="group !cursor-default">
        <Link href={`/jobs/${job.id}`} className="block p-5">
          <div className="flex gap-4">
            <div
              className={cn(
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white shadow-sm transition-transform group-hover:scale-105",
                job.company.color
              )}
            >
              {getInitials(job.company.name)}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-[15px] font-bold text-surface-900 transition-colors group-hover:text-brand-600 dark:text-surface-100 dark:group-hover:text-brand-400">
                    {job.title}
                  </h3>
                  <p className="mt-0.5 truncate text-sm text-surface-500 dark:text-surface-400">
                    {job.company.name} · {job.company.location}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    onToggleSave();
                  }}
                  aria-label="Salvar vaga"
                  className="shrink-0 rounded-full p-2 text-surface-400 transition-colors hover:bg-surface-100 hover:text-rose-500 dark:hover:bg-surface-800"
                >
                  <Heart className={cn("h-5 w-5", isSaved && "fill-rose-500 text-rose-500")} />
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <Badge variant={getSeniorityBadgeVariant(job.seniority)}>
                  {getSeniorityLabel(job.seniority)}
                </Badge>
                <Badge variant="neutral">
                  {job.workMode === "REMOTE" ? (
                    <Laptop className="mr-1 h-3 w-3" />
                  ) : job.workMode === "HYBRID" ? (
                    <Layers className="mr-1 h-3 w-3" />
                  ) : (
                    <Building2 className="mr-1 h-3 w-3" />
                  )}
                  {getWorkModeLabel(job.workMode)}
                </Badge>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                  {formatSalary(job)}
                </span>
              </div>

              <div className="mt-2.5 hidden flex-wrap gap-1.5 sm:flex">
                {job.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-surface-100 px-2 py-0.5 text-[11px] font-semibold text-surface-600 dark:bg-surface-800 dark:text-surface-400"
                  >
                    {skill}
                  </span>
                ))}
                {job.skills.length > 4 && (
                  <span className="rounded-md bg-surface-100 px-2 py-0.5 text-[11px] font-semibold text-surface-400 dark:bg-surface-800">
                    +{job.skills.length - 4}
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-surface-100 pt-3 dark:border-surface-800">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-surface-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-3.5 w-3.5" /> Publicada {postedLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" /> {job.applicationCount} candidaturas
                  </span>
                  <span className="hidden items-center gap-1 sm:inline-flex">
                    <Eye className="h-3.5 w-3.5" /> {job.applicationCount * 7} visualizações
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 opacity-0 transition-opacity group-hover:opacity-100 dark:text-brand-400">
                  Ver detalhes
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        </Link>
      </Card>
    </motion.div>
  );
}

export default function JobsPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [filters, setFilters] = useState<FiltersState>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>("relevancia");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [savedJobIds, setSavedJobIds] = useState<Set<string>>(new Set(["job-004"]));

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const location = locationQuery.trim().toLowerCase();
    const minSalary = parseFloat(filters.salaryMin) || 0;

    let result = MOCK_JOBS.filter((job) => {
      if (query) {
        const haystack =
          `${job.title} ${job.company.name} ${job.skills.join(" ")} ${job.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (location && !`${job.company.location} ${job.workMode}`.toLowerCase().includes(location)) {
        return false;
      }
      if (activeCategory && job.categorySlug !== activeCategory) return false;
      if (filters.seniorities.length > 0 && !filters.seniorities.includes(job.seniority)) return false;
      if (filters.workModes.length > 0 && !filters.workModes.includes(job.workMode)) return false;
      if (minSalary > 0 && job.salaryMax < minSalary) return false;
      return true;
    });

    switch (sortBy) {
      case "recentes":
        result = [...result].sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
        break;
      case "salario":
        result = [...result].sort((a, b) => b.salaryMax - a.salaryMax);
        break;
      default:
        result = [...result].sort(
          (a, b) => a.postedDaysAgo + a.applicationCount / 200 - (b.postedDaysAgo + b.applicationCount / 200)
        );
    }

    return result;
  }, [searchQuery, locationQuery, activeCategory, filters, sortBy]);

  const activeFilterCount = countActiveFilters(filters);

  function toggleSave(id: string) {
    setSavedJobIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        toast("Vaga removida dos salvos");
      } else {
        next.add(id);
        toast.success("Vaga salva com sucesso!");
      }
      return next;
    });
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
        <motion.section
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 px-6 py-10 shadow-medium sm:px-10"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <Badge variant="warning" className="!bg-white/15 !text-white backdrop-blur">
                <Briefcase className="mr-1 h-3 w-3" /> Vagas selecionadas
              </Badge>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Sua próxima oportunidade está aqui
              </h1>
              <p className="mt-2 text-sm text-violet-100 sm:text-base">
                Vagas verificadas em empresas brasileiras inovadoras, de startups a grandes corporações.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-violet-100">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-4 w-4" /> +1.200 empresas parceiras
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Send className="h-4 w-4" /> Resposta média em 5 dias
                </span>
              </div>
            </div>

            <div className="w-full max-w-md space-y-3">
              <form onSubmit={(e) => e.preventDefault()} className="relative flex items-center">
                <svg
                  className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-surface-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" strokeLinecap="round" />
                  <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cargo, habilidade ou empresa..."
                  className="h-[52px] w-full rounded-2xl border-0 bg-white py-3.5 pl-12 pr-4 text-sm text-surface-900 shadow-lg placeholder:text-surface-400 focus:outline-none focus:ring-4 focus:ring-white/30"
                />
              </form>
              <form onSubmit={(e) => e.preventDefault()} className="relative flex items-center">
                <MapPin className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-surface-400" />
                <input
                  type="text"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  placeholder="Cidade, estado ou 'remoto'..."
                  className="h-[52px] w-full rounded-2xl border-0 bg-white/95 py-3.5 pl-12 pr-4 text-sm text-surface-900 shadow-lg placeholder:text-surface-400 backdrop-blur focus:bg-white focus:outline-none focus:ring-4 focus:ring-white/30"
                />
              </form>
            </div>
          </div>
        </motion.section>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            onClick={() => setActiveCategory(null)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all",
              activeCategory === null
                ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                : "border-surface-200 bg-white text-surface-600 hover:border-brand-300 hover:text-brand-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300"
            )}
          >
            Todas as áreas
          </button>
          {JOB_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.slug;
            return (
              <button
                key={category.slug}
                onClick={() => setActiveCategory(isActive ? null : category.slug)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all",
                  isActive
                    ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                    : "border-surface-200 bg-white text-surface-600 hover:border-brand-300 hover:text-brand-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300"
                )}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <Card padding="md" className="sticky top-20">
              <FilterPanel
                filters={filters}
                activeCount={activeFilterCount}
                onChange={setFilters}
                onClear={() => setFilters(DEFAULT_FILTERS)}
              />
            </Card>
          </aside>

          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                  {filteredJobs.length} vaga{filteredJobs.length !== 1 ? "s" : ""} encontrada
                  {filteredJobs.length !== 1 ? "s" : ""}
                </h2>
                <p className="text-xs text-surface-400">
                  {activeCategory
                    ? JOB_CATEGORIES.find((c) => c.slug === activeCategory)?.name
                    : "Explorando todas as áreas"}
                </p>
              </div>

              <Button
                variant="outline"
                size="sm"
                icon={<SlidersHorizontal className="h-4 w-4" />}
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden"
              >
                Filtros
                {activeFilterCount > 0 && (
                  <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </Button>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none rounded-xl border border-surface-200 bg-white py-2.5 pl-4 pr-10 text-sm font-semibold text-surface-700 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-200"
                  aria-label="Ordenar vagas"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronRight className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 rotate-90 text-surface-400" />
              </div>

              <Button
                icon={<Plus className="h-4 w-4" />}
                onClick={() => router.push("/jobs/create")}
                className="hidden md:inline-flex"
              >
                Publicar vaga
              </Button>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Card key={i} padding="md">
                    <div className="flex gap-4">
                      <Skeleton variant="avatar" className="!h-12 !w-12" />
                      <div className="flex-1 space-y-3">
                        <Skeleton variant="text" className="w-2/3" />
                        <Skeleton variant="text" className="w-1/3" />
                        <div className="flex gap-2 pt-1">
                          <Skeleton variant="text" className="!h-6 !w-20 !rounded-full" />
                          <Skeleton variant="text" className="!h-6 !w-24 !rounded-full" />
                          <Skeleton variant="text" className="!h-6 !w-28 !rounded-full" />
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredJobs.length === 0 ? (
              <EmptyState
                icon={<SearchX className="h-8 w-8" />}
                title="Nenhuma vaga encontrada"
                description="Tente ajustar sua busca, mudar o local ou remover alguns filtros para ver mais oportunidades."
                action={
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("");
                      setLocationQuery("");
                      setActiveCategory(null);
                      setFilters(DEFAULT_FILTERS);
                    }}
                  >
                    Limpar busca e filtros
                  </Button>
                }
              />
            ) : (
              <div className="space-y-4">
                {filteredJobs.map((job, index) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    index={index}
                    isSaved={savedJobIds.has(job.id)}
                    onToggleSave={() => toggleSave(job.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {drawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-[61] w-[320px] max-w-[88vw] overflow-y-auto bg-white p-5 shadow-heavy dark:bg-surface-900 lg:hidden"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-wide text-surface-400">
                Refinar vagas
              </span>
              <button
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 text-surface-400 transition-colors hover:bg-surface-100 hover:text-surface-600 dark:hover:bg-surface-800"
                aria-label="Fechar filtros"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterPanel
              filters={filters}
              activeCount={activeFilterCount}
              onChange={setFilters}
              onClear={() => setFilters(DEFAULT_FILTERS)}
            />
            <Button className="mt-6 w-full" onClick={() => setDrawerOpen(false)}>
              Ver {filteredJobs.length} vagas
            </Button>
          </motion.div>
        </>
      )}

      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring", bounce: 0.4 }}
        onClick={() => router.push("/jobs/create")}
        className="fixed bottom-24 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-3.5 text-sm font-bold text-white shadow-heavy transition-transform hover:scale-105 active:scale-95 md:hidden"
        aria-label="Publicar vaga"
      >
        <Plus className="h-5 w-5" />
        Publicar vaga
      </motion.button>
    </AppLayout>
  );
}
