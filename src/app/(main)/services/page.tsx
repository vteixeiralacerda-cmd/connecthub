"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Banknote,
  Briefcase,
  Building2,
  CalendarClock,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code,
  FileText,
  Film,
  Heart,
  Image as ImageIcon,
  Languages,
  Laptop,
  Layout,
  Layers,
  type LucideIcon,
  MoreHorizontal,
  Music,
  Palette,
  PenTool,
  Plus,
  Scale,
  Search,
  SearchX,
  Share2,
  ShieldCheck,
  Smartphone,
  Star,
  SlidersHorizontal,
  Timer,
  TrendingUp,
  Users,
  Video,
  X,
  Zap,
  Box,
  Calculator,
  Brain,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { SERVICE_CATEGORIES, AVAILABILITY_OPTIONS, WORK_MODE_OPTIONS } from "@/lib/constants";
import { MOCK_SERVICES, getCategoryBySlug, type MockService } from "@/lib/mock-services";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Palette,
  Code,
  Smartphone,
  TrendingUp,
  Share2,
  PenTool,
  Camera,
  Video,
  Music,
  Languages,
  Briefcase,
  FileText,
  Search,
  Brain,
  Layout,
  Film,
  Box,
  Calculator,
  Scale,
  MoreHorizontal,
};

type SortOption = "relevancia" | "menor-preco" | "maior-preco" | "melhor-avaliado" | "recentes";

interface Filters {
  minPrice: string;
  maxPrice: string;
  minRating: number;
  workModes: string[];
  availability: string[];
  maxDeliveryDays: number | null;
}

const DEFAULT_FILTERS: Filters = {
  minPrice: "",
  maxPrice: "",
  minRating: 0,
  workModes: [],
  availability: [],
  maxDeliveryDays: null,
};

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "relevancia", label: "Mais relevantes" },
  { value: "menor-preco", label: "Menor preço" },
  { value: "maior-preco", label: "Maior preço" },
  { value: "melhor-avaliado", label: "Melhor avaliado" },
  { value: "recentes", label: "Mais recentes" },
];

const RATING_OPTIONS = [
  { value: 0, label: "Todas" },
  { value: 4, label: "4+" },
  { value: 4.5, label: "4.5+" },
  { value: 4.8, label: "4.8+" },
];

const DELIVERY_OPTIONS = [
  { value: null, label: "Qualquer prazo" },
  { value: 3, label: "Até 3 dias" },
  { value: 7, label: "Até 7 dias" },
  { value: 14, label: "Até 14 dias" },
  { value: 30, label: "Até 30 dias" },
];

const PAGE_SIZE = 9;

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "h-3.5 w-3.5",
            i < Math.round(value)
              ? "fill-amber-400 text-amber-400"
              : "fill-surface-200 text-surface-200 dark:fill-surface-700 dark:text-surface-700"
          )}
        />
      ))}
    </span>
  );
}

function SectionTitle({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <p className="mb-2 flex items-center gap-2 text-sm font-bold text-surface-800 dark:text-surface-200">
      <Icon className="h-4 w-4 text-brand-500" />
      {children}
    </p>
  );
}

interface FilterPanelProps {
  filters: Filters;
  activeCount: number;
  onChange: (filters: Filters) => void;
  onClear: () => void;
  onApply?: () => void;
}

function FilterPanel({ filters, activeCount, onChange, onClear, onApply }: FilterPanelProps) {
  function toggleArrayValue(field: "workModes" | "availability", value: string) {
    const current = filters[field];
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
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
        <SectionTitle icon={Banknote}>Faixa de preço</SectionTitle>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            min={0}
            placeholder="Mín"
            value={filters.minPrice}
            onChange={(e) => onChange({ ...filters, minPrice: e.target.value })}
            className="py-2 text-sm"
          />
          <span className="text-surface-400">—</span>
          <Input
            type="number"
            min={0}
            placeholder="Máx"
            value={filters.maxPrice}
            onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
            className="py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <SectionTitle icon={Star}>Avaliação mínima</SectionTitle>
        <div className="grid grid-cols-4 gap-1.5">
          {RATING_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => onChange({ ...filters, minRating: option.value })}
              className={cn(
                "flex items-center justify-center gap-1 rounded-lg border px-1 py-2 text-xs font-semibold transition-all",
                filters.minRating === option.value
                  ? "border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300"
                  : "border-surface-200 text-surface-500 hover:border-brand-300 dark:border-surface-700 dark:text-surface-400"
              )}
            >
              {option.value > 0 && <Star className="h-3 w-3 fill-current" />}
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle icon={Laptop}>Modalidade de trabalho</SectionTitle>
        <div className="space-y-2">
          {WORK_MODE_OPTIONS.map((option) => {
            const checked = filters.workModes.includes(option.value);
            const Icon = option.value === "REMOTE" ? Laptop : option.value === "ONSITE" ? Building2 : Layers;
            return (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-sm transition-colors hover:bg-surface-50 dark:hover:bg-surface-800"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleArrayValue("workModes", option.value)}
                  className="h-4 w-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500 dark:border-surface-600"
                />
                <Icon className="h-4 w-4 text-surface-400" />
                <span className="text-surface-700 dark:text-surface-300">{option.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div>
        <SectionTitle icon={CalendarClock}>Disponibilidade</SectionTitle>
        <div className="space-y-2">
          {AVAILABILITY_OPTIONS.map((option) => {
            const checked = filters.availability.includes(option.value);
            return (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-sm transition-colors hover:bg-surface-50 dark:hover:bg-surface-800"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleArrayValue("availability", option.value)}
                  className="h-4 w-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500 dark:border-surface-600"
                />
                <span className="text-surface-700 dark:text-surface-300">{option.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div>
        <SectionTitle icon={Timer}>Prazo de entrega</SectionTitle>
        <div className="space-y-1.5">
          {DELIVERY_OPTIONS.map((option) => (
            <label
              key={String(option.value)}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-sm transition-colors hover:bg-surface-50 dark:hover:bg-surface-800"
            >
              <input
                type="radio"
                name="delivery-time"
                checked={filters.maxDeliveryDays === option.value}
                onChange={() => onChange({ ...filters, maxDeliveryDays: option.value })}
                className="h-4 w-4 border-surface-300 text-brand-600 focus:ring-brand-500 dark:border-surface-600"
              />
              <span className="text-surface-700 dark:text-surface-300">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {onApply && (
        <Button onClick={onApply} className="w-full">
          Aplicar filtros
        </Button>
      )}
    </div>
  );
}

function countActiveFilters(filters: Filters): number {
  let count = 0;
  if (filters.minPrice || filters.maxPrice) count++;
  if (filters.minRating > 0) count++;
  if (filters.workModes.length > 0) count++;
  if (filters.availability.length > 0) count++;
  if (filters.maxDeliveryDays !== null) count++;
  return count;
}

interface ServiceCardProps {
  service: MockService;
  index: number;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

function ServiceCard({ service, index, isFavorite, onToggleFavorite }: ServiceCardProps) {
  const cover = service.images[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.25) }}
      className="h-full"
    >
      <Card padding="none" hover className="group flex h-full flex-col overflow-hidden !cursor-default">
        <Link href={`/services/${service.id}`} className="block">
          <div className="relative h-40 w-full overflow-hidden">
            <div
              className={cn(
                "flex h-full w-full items-center justify-center bg-gradient-to-br transition-transform duration-500 group-hover:scale-105",
                cover.gradient
              )}
            >
              <div className="flex flex-col items-center gap-2 px-6 text-white/95">
                <ImageIcon className="h-9 w-9 opacity-90" />
                <span className="line-clamp-2 text-center text-xs font-medium">{cover.label}</span>
              </div>
            </div>
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              {service.packages.map((pkg) => (
                <span
                  key={pkg.tier}
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide backdrop-blur",
                    pkg.tier === "premium"
                      ? "bg-amber-400/90 text-amber-950"
                      : pkg.tier === "padrao"
                        ? "bg-white/85 text-surface-800"
                        : "bg-black/40 text-white"
                  )}
                >
                  {pkg.name}
                </span>
              ))}
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                onToggleFavorite();
              }}
              aria-label="Favoritar serviço"
              className="absolute right-3 top-3 rounded-full bg-black/30 p-2 backdrop-blur transition-colors hover:bg-black/50"
            >
              <Heart
                className={cn(
                  "h-4 w-4 transition-colors",
                  isFavorite ? "fill-rose-500 text-rose-500" : "text-white"
                )}
              />
            </button>
          </div>
        </Link>

        <Link href={`/services/${service.id}`} className="flex min-w-0 flex-1 flex-col p-4">
          <div className="flex items-center gap-2">
            <Avatar name={service.freelancer.name} size="xs" />
            <span className="truncate text-xs font-semibold text-surface-700 dark:text-surface-300">
              {service.freelancer.name}
            </span>
            <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-surface-600 dark:text-surface-400">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {service.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="mt-2 line-clamp-2 text-[15px] font-bold leading-snug text-surface-900 transition-colors group-hover:text-brand-600 dark:text-surface-100 dark:group-hover:text-brand-400">
            {service.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-surface-500 dark:text-surface-400">
            {service.description}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-surface-400">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {service.deliveryTime} dias
            </span>
            <span className="inline-flex items-center gap-1">
              <Briefcase className="h-3 w-3" />
              {getCategoryBySlug(service.categorySlug)?.name}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3 w-3" /> {service.totalOrders} pedidos
            </span>
          </div>

          <div className="mt-auto flex items-end justify-between border-t border-surface-100 pt-3 dark:border-surface-800">
            <div>
              <p className="text-[10px] uppercase tracking-wide text-surface-400">A partir de</p>
              <p className="text-lg font-extrabold text-surface-900 dark:text-surface-100">
                {formatCurrency(service.price)}
              </p>
            </div>
            <Stars value={service.rating} />
          </div>
        </Link>
      </Card>
    </motion.div>
  );
}

function getPageNumbers(current: number, total: number): (number | "...")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, "...", total];
  if (current >= total - 3) return [1, "...", total - 4, total - 3, total - 2, total - 1, total];
  return [1, "...", current - 1, current, current + 1, "...", total];
}

export default function ServicesPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>("relevancia");
  const [currentPage, setCurrentPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set(["svc-006"]));

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory, filters, sortBy]);

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const minPrice = parseFloat(filters.minPrice) || 0;
    const maxPrice = parseFloat(filters.maxPrice) || Infinity;

    let result = MOCK_SERVICES.filter((service) => {
      if (query) {
        const haystack = `${service.title} ${service.description} ${getCategoryBySlug(service.categorySlug)?.name ?? ""} ${service.freelancer.name}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (activeCategory && service.categorySlug !== activeCategory) return false;
      if (service.price < minPrice || service.price > maxPrice) return false;
      if (filters.minRating > 0 && service.rating < filters.minRating) return false;
      if (filters.workModes.length > 0 && !filters.workModes.includes(service.workMode)) return false;
      if (filters.availability.length > 0 && !filters.availability.includes(service.availability)) return false;
      if (filters.maxDeliveryDays !== null && service.deliveryTime > filters.maxDeliveryDays) return false;
      return true;
    });

    switch (sortBy) {
      case "menor-preco":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "maior-preco":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "melhor-avaliado":
        result = [...result].sort((a, b) => b.rating - a.rating || b.totalOrders - a.totalOrders);
        break;
      case "recentes":
        result = [...result].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      default:
        result = [...result].sort(
          (a, b) =>
            b.rating * Math.log10(b.totalOrders + 10) - a.rating * Math.log10(a.totalOrders + 10)
        );
    }

    return result;
  }, [searchQuery, activeCategory, filters, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredServices.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedServices = filteredServices.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const activeFilterCount = countActiveFilters(filters);

  function toggleFavorite(id: string) {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        toast("Removido dos favoritos");
      } else {
        next.add(id);
        toast.success("Adicionado aos favoritos!");
      }
      return next;
    });
  }

  function changePage(page: number) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function clearFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
        <motion.section
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-indigo-600 to-violet-700 px-6 py-10 shadow-medium sm:px-10 sm:py-12"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl" />

          <div className="relative mx-auto max-w-2xl text-center">
            <Badge variant="warning" className="!bg-white/15 !text-white backdrop-blur">
              <Zap className="mr-1 h-3 w-3" /> Marketplace de talentos
            </Badge>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Encontre o profissional perfeito
            </h1>
            <p className="mt-2 text-sm text-blue-100 sm:text-base">
              Mais de 25 mil especialistas prontos para tirar seu projeto do papel com entrega garantida.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="relative mx-auto mt-6 flex max-w-xl items-center"
            >
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-surface-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="O que você precisa? Ex.: logo, site, edição de vídeo..."
                className="h-[52px] w-full rounded-full border-0 bg-white py-3.5 pl-12 pr-32 text-sm text-surface-900 shadow-lg placeholder:text-surface-400 focus:outline-none focus:ring-4 focus:ring-white/30"
              />
              <Button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full !px-5"
                size="md"
              >
                Buscar
              </Button>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-blue-100">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" /> Pagamento protegido
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4" /> +25 mil profissionais
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4" /> Entrega garantida ou reembolso
              </span>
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
            Todas as categorias
          </button>
          {SERVICE_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon] ?? MoreHorizontal;
            const isActive = activeCategory === category.slug;
            return (
              <button
                key={category.slug}
                onClick={() => setActiveCategory(isActive ? null : category.slug)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-all",
                  isActive
                    ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                    : "border-surface-200 bg-white text-surface-600 hover:border-brand-300 hover:text-brand-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300"
                )}
              >
                <Icon className="h-4 w-4" />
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
                onClear={clearFilters}
              />
            </Card>
          </aside>

          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                  {filteredServices.length} serviço{filteredServices.length !== 1 ? "s" : ""} encontrado
                  {filteredServices.length !== 1 ? "s" : ""}
                </h2>
                <p className="text-xs text-surface-400">
                  {activeCategory
                    ? `Categoria: ${getCategoryBySlug(activeCategory)?.name}`
                    : "Explorando todas as categorias"}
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
                  aria-label="Ordenar serviços"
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
        onClick={() => router.push("/services/create")}
                className="hidden md:inline-flex"
              >
                Criar serviço
              </Button>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} padding="none" className="overflow-hidden">
                    <Skeleton variant="rect" className="!h-40 !rounded-none" />
                    <div className="space-y-3 p-4">
                      <Skeleton variant="text" className="w-2/3" />
                      <Skeleton variant="text" count={2} />
                      <Skeleton variant="text" className="w-1/3" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : paginatedServices.length === 0 ? (
              <Card padding="lg" className="flex flex-col items-center py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-100 dark:bg-surface-800">
                  <SearchX className="h-8 w-8 text-surface-400" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-surface-900 dark:text-surface-100">
                  Nenhum serviço encontrado
                </h3>
                <p className="mt-1 max-w-sm text-sm text-surface-500">
                  Tente ajustar sua busca ou remover alguns filtros para ver mais resultados.
                </p>
                <Button
                  variant="outline"
                  className="mt-5"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory(null);
                    clearFilters();
                  }}
                >
                  Limpar busca e filtros
                </Button>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {paginatedServices.map((service, index) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    index={index}
                    isFavorite={favoriteIds.has(service.id)}
                    onToggleFavorite={() => toggleFavorite(service.id)}
                  />
                ))}
              </div>
            )}

            {!isLoading && totalPages > 1 && (
              <nav className="mt-8 flex items-center justify-center gap-1.5" aria-label="Paginação">
                <button
                  onClick={() => changePage(safePage - 1)}
                  disabled={safePage === 1}
                  className="rounded-lg border border-surface-200 p-2 text-surface-500 transition-colors hover:border-brand-300 hover:text-brand-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-surface-700 dark:text-surface-400"
                  aria-label="Página anterior"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {getPageNumbers(safePage, totalPages).map((page, i) =>
                  page === "..." ? (
                    <span key={`ellipsis-${i}`} className="px-1 text-sm text-surface-400">
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => changePage(page)}
                      className={cn(
                        "min-w-[36px] rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                        page === safePage
                          ? "bg-brand-600 text-white shadow-sm"
                          : "border border-surface-200 text-surface-600 hover:border-brand-300 hover:text-brand-600 dark:border-surface-700 dark:text-surface-400"
                      )}
                    >
                      {page}
                    </button>
                  )
                )}
                <button
                  onClick={() => changePage(safePage + 1)}
                  disabled={safePage === totalPages}
                  className="rounded-lg border border-surface-200 p-2 text-surface-500 transition-colors hover:border-brand-300 hover:text-brand-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-surface-700 dark:text-surface-400"
                  aria-label="Próxima página"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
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
                  Refinar resultados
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
                onClear={clearFilters}
                onApply={() => setDrawerOpen(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring", bounce: 0.4 }}
        onClick={() => (window.location.href = "/services/create")}
        className="fixed bottom-24 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-3.5 text-sm font-bold text-white shadow-heavy transition-transform hover:scale-105 active:scale-95 md:hidden"
        aria-label="Criar serviço"
      >
        <Plus className="h-5 w-5" />
        Criar serviço
      </motion.button>
    </AppLayout>
  );
}
