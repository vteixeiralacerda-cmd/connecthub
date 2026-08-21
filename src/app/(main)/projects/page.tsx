"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  FolderKanban,
  Layers,
  Loader,
  MapPin,
  Plus,
  Rocket,
  SearchX,
  Send,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { SERVICE_CATEGORIES, WORK_MODE_OPTIONS } from "@/lib/constants";
import {
  MOCK_PROJECTS,
  getPostedDate,
  getProjectDeadline,
  type MockProject,
  type ProjectStatus,
} from "@/lib/mock-projects";
import { formatCurrency, formatDate, formatRelativeTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

type TabKey = "abertos" | "meus" | "andamento";
type SortOption = "recentes" | "maior-orcamento" | "prazo";

const TABS: { key: TabKey; label: string; icon: React.ElementType }[] = [
  { key: "abertos", label: "Abertos", icon: FolderKanban },
  { key: "meus", label: "Meus Projetos", icon: Briefcase },
  { key: "andamento", label: "Em Andamento", icon: Loader },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recentes", label: "Mais recentes" },
  { value: "maior-orcamento", label: "Maior orçamento" },
  { value: "prazo", label: "Prazo mais próximo" },
];

const FILTER_CATEGORIES = SERVICE_CATEGORIES.filter((c) =>
  ["desenvolvimento-web", "desenvolvimento-mobile", "marketing-digital", "ui-ux-design", "design-grafico", "ia"].includes(c.slug)
);

function getStatusBadge(status: ProjectStatus) {
  switch (status) {
    case "OPEN":
      return <Badge variant="success" dot>Aberto</Badge>;
    case "IN_PROGRESS":
      return <Badge variant="warning" dot>Em andamento</Badge>;
    case "COMPLETED":
      return <Badge variant="neutral" dot>Concluído</Badge>;
  }
}

function getWorkModeLabel(mode: MockProject["workMode"]) {
  return WORK_MODE_OPTIONS.find((m) => m.value === mode)?.label ?? mode;
}

interface ProjectCardProps {
  project: MockProject;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const deadline = getProjectDeadline(project);
  const postedAt = getPostedDate(project.postedHoursAgo);
  const daysLeft = Math.ceil((deadline.getTime() - Date.now()) / (24 * 60 * 60 * 1000));
  const budgetLabel =
    project.budgetType === "fixed"
      ? formatCurrency(project.budgetMin)
      : `${formatCurrency(project.budgetMin)} – ${formatCurrency(project.budgetMax)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.25) }}
      className="h-full"
    >
      <Card padding="none" hover className="group flex h-full flex-col !cursor-default">
        <Link href={`/projects/${project.id}`} className="flex h-full flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {getStatusBadge(project.status)}
              {project.isOwner && (
                <Badge variant="primary">
                  <Sparkles className="mr-1 h-3 w-3" />
                  Seu projeto
                </Badge>
              )}
            </div>
            <span className="shrink-0 text-[11px] font-medium text-surface-400">
              há {formatRelativeTime(postedAt)}
            </span>
          </div>

          <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-surface-900 transition-colors group-hover:text-brand-600 dark:text-surface-100 dark:group-hover:text-brand-400">
            {project.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-surface-500 dark:text-surface-400">
            {project.description}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-surface-50 p-3 dark:bg-surface-800/60">
            <div>
              <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-surface-400">
                <TrendingUp className="h-3 w-3" /> Orçamento
              </p>
              <p className="mt-0.5 truncate text-sm font-bold text-surface-900 dark:text-surface-100">
                {budgetLabel}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-surface-400">
                <CalendarClock className="h-3 w-3" /> Prazo
              </p>
              <p
                className={cn(
                  "mt-0.5 truncate text-sm font-bold",
                  daysLeft <= 30 ? "text-amber-600 dark:text-amber-400" : "text-surface-900 dark:text-surface-100"
                )}
              >
                {formatDate(deadline)}
                <span className="ml-1 text-[11px] font-medium text-surface-400">
                  ({daysLeft}d)
                </span>
              </p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
              >
                {skill}
              </span>
            ))}
            {project.skills.length > 3 && (
              <span className="rounded-full bg-surface-100 px-2.5 py-1 text-[11px] font-semibold text-surface-500 dark:bg-surface-800 dark:text-surface-400">
                +{project.skills.length - 3}
              </span>
            )}
          </div>

          {typeof project.progress === "number" && (
            <div className="mt-3">
              <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-surface-500">
                <span>Progresso</span>
                <span>{project.progress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-200 dark:bg-surface-700">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${project.progress}%` }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="h-full rounded-full bg-emerald-500"
                />
              </div>
            </div>
          )}

          <div className="mt-auto flex items-center justify-between border-t border-surface-100 pt-3.5 dark:border-surface-800">
            <div className="flex min-w-0 items-center gap-2">
              <Avatar name={project.client.name} size="xs" />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-surface-700 dark:text-surface-300">
                  {project.client.name}
                </p>
                <p className="flex items-center gap-1 truncate text-[11px] text-surface-400">
                  <MapPin className="h-3 w-3 shrink-0" />
                  {project.client.location}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3 text-xs font-semibold text-surface-500 dark:text-surface-400">
              <span className="inline-flex items-center gap-1">
                <Send className="h-3.5 w-3.5" /> {project.proposalCount}
              </span>
              <span className="inline-flex items-center gap-1">
                <Layers className="h-3.5 w-3.5" /> {getWorkModeLabel(project.workMode)}
              </span>
            </div>
          </div>
        </Link>
      </Card>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabKey>("abertos");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("recentes");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const tabCounts = useMemo(
    () => ({
      abertos: MOCK_PROJECTS.filter((p) => p.status === "OPEN").length,
      meus: MOCK_PROJECTS.filter((p) => p.isOwner).length,
      andamento: MOCK_PROJECTS.filter((p) => p.status === "IN_PROGRESS").length,
    }),
    []
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let result = MOCK_PROJECTS.filter((project) => {
      if (activeTab === "abertos") {
        if (project.status !== "OPEN" || project.isOwner) return false;
      } else if (activeTab === "meus") {
        if (!project.isOwner) return false;
      } else {
        if (project.status !== "IN_PROGRESS") return false;
      }

      if (query) {
        const haystack =
          `${project.title} ${project.description} ${project.skills.join(" ")} ${project.client.name}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (activeCategory && project.categorySlug !== activeCategory) return false;

      return true;
    });

    switch (sortBy) {
      case "maior-orcamento":
        result = [...result].sort((a, b) => b.budgetMax - a.budgetMax);
        break;
      case "prazo":
        result = [...result].sort(
          (a, b) => a.deadlineDaysFromNow - b.deadlineDaysFromNow
        );
        break;
      default:
        result = [...result].sort((a, b) => a.postedHoursAgo - b.postedHoursAgo);
    }

    return result;
  }, [activeTab, searchQuery, activeCategory, sortBy]);

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
        <motion.section
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-indigo-600 to-violet-700 px-6 py-10 shadow-medium sm:px-10"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <Badge variant="warning" className="!bg-white/15 !text-white backdrop-blur">
                <Rocket className="mr-1 h-3 w-3" /> Central de projetos
              </Badge>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Encontre seu próximo grande projeto
              </h1>
              <p className="mt-2 text-sm text-blue-100 sm:text-base">
                Conecte-se com clientes de todo o Brasil e transforme propostas em contratos.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-blue-100">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Pagamento garantido em escrow
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4" /> +8 mil projetos publicados
                </span>
              </div>
            </div>

            <div className="w-full max-w-md space-y-3">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="relative flex items-center"
              >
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
                  placeholder="Buscar por título, habilidade ou cliente..."
                  className="h-[52px] w-full rounded-2xl border-0 bg-white py-3.5 pl-12 pr-4 text-sm text-surface-900 shadow-lg placeholder:text-surface-400 focus:outline-none focus:ring-4 focus:ring-white/30"
                />
              </form>
              <Button
                size="lg"
                icon={<Plus className="h-5 w-5" />}
                onClick={() => router.push("/projects/create")}
                className="w-full !bg-accent-500 hover:!bg-accent-600"
              >
                Publicar projeto
              </Button>
            </div>
          </div>
        </motion.section>

        <div className="mt-6 flex gap-1.5 overflow-x-auto rounded-2xl border border-surface-200 bg-white p-1.5 shadow-soft dark:border-surface-800 dark:bg-surface-900 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:w-fit">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "relative inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all",
                  isActive ? "text-white" : "text-surface-500 hover:text-surface-800 dark:text-surface-400 dark:hover:text-surface-200"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-tab-pill"
                    className="absolute inset-0 rounded-xl bg-brand-600 shadow-sm"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{tab.label}</span>
                <span
                  className={cn(
                    "relative z-10 rounded-full px-1.5 py-0.5 text-[10px] font-extrabold",
                    isActive ? "bg-white/25 text-white" : "bg-surface-100 text-surface-500 dark:bg-surface-800 dark:text-surface-400"
                  )}
                >
                  {tabCounts[tab.key]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            onClick={() => setActiveCategory(null)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all",
              activeCategory === null
                ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                : "border-surface-200 bg-white text-surface-600 hover:border-brand-300 hover:text-brand-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300"
            )}
          >
            Todas as categorias
          </button>
          {FILTER_CATEGORIES.map((category) => {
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

        <div className="mt-6 mb-4 flex flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
              {filteredProjects.length} projeto{filteredProjects.length !== 1 ? "s" : ""}
            </h2>
            <p className="text-xs text-surface-400">
              {activeTab === "abertos" && "Projetos abertos aguardando propostas"}
              {activeTab === "meus" && "Projetos que você publicou ou participa"}
              {activeTab === "andamento" && "Projetos com execução em curso"}
            </p>
          </div>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="appearance-none rounded-xl border border-surface-200 bg-white py-2.5 pl-4 pr-10 text-sm font-semibold text-surface-700 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-200"
              aria-label="Ordenar projetos"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronRight className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 rotate-90 text-surface-400" />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} padding="md" className="space-y-3">
                <Skeleton variant="text" className="w-1/4" />
                <Skeleton variant="text" className="w-3/4" />
                <Skeleton variant="text" count={2} />
                <Skeleton variant="rect" className="!h-16" />
                <div className="flex items-center gap-2 pt-2">
                  <Skeleton variant="avatar" className="!h-8 !w-8" />
                  <Skeleton variant="text" className="w-1/3" />
                </div>
              </Card>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <EmptyState
            icon={<SearchX className="h-8 w-8" />}
            title="Nenhum projeto encontrado"
            description={
              activeTab === "meus"
                ? "Você ainda não publicou nenhum projeto nesta aba. Que tal começar agora?"
                : "Tente ajustar sua busca ou remover os filtros para ver mais resultados."
            }
            action={
              activeTab === "meus" ? (
                <Button icon={<Plus className="h-4 w-4" />} onClick={() => router.push("/projects/create")}>
                  Publicar meu primeiro projeto
                </Button>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory(null);
                  }}
                >
                  Limpar busca e filtros
                </Button>
              )
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}

        {!isLoading && filteredProjects.length > 0 && (
          <div className="mt-8 flex justify-center">
            <Link
              href="/projects/create"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-dashed border-surface-300 px-6 py-3 text-sm font-bold text-surface-500 transition-all hover:border-brand-400 hover:text-brand-600 dark:border-surface-700 dark:text-surface-400 dark:hover:border-brand-500 dark:hover:text-brand-400"
            >
              Não encontrou o que procurava?
              <span className="inline-flex items-center gap-1 text-brand-600 dark:text-brand-400">
                Publique um projeto
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        )}
      </div>

      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring", bounce: 0.4 }}
        onClick={() => router.push("/projects/create")}
        className="fixed bottom-24 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-3.5 text-sm font-bold text-white shadow-heavy transition-transform hover:scale-105 active:scale-95 md:hidden"
        aria-label="Publicar projeto"
      >
        <Plus className="h-5 w-5" />
        Publicar projeto
      </motion.button>
    </AppLayout>
  );
}
