"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Banknote,
  Briefcase,
  Building2,
  Clock,
  Filter,
  FolderKanban,
  History,
  MapPin,
  Search,
  SearchX,
  Star,
  Timer,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type SearchTab = "tudo" | "pessoas" | "servicos" | "projetos" | "vagas" | "empresas";

interface MockUser {
  id: string;
  name: string;
  title: string;
  location: string;
  skills: string[];
  rating: number;
}

interface MockService {
  id: string;
  title: string;
  freelancer: string;
  price: number;
  rating: number;
  reviews: number;
  deliveryTime: string;
}

interface MockProject {
  id: string;
  title: string;
  description: string;
  budget: number;
  skills: string[];
  deadline: string;
}

interface MockJob {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  workMode: "Remoto" | "Híbrido" | "Presencial";
}

interface MockCompany {
  id: string;
  name: string;
  industry: string;
  employees: string;
  location: string;
}

const SEARCH_TABS: { id: SearchTab; label: string; icon: typeof Search }[] = [
  { id: "tudo", label: "Tudo", icon: Search },
  { id: "pessoas", label: "Pessoas", icon: Users },
  { id: "servicos", label: "Serviços", icon: Star },
  { id: "projetos", label: "Projetos", icon: FolderKanban },
  { id: "vagas", label: "Vagas", icon: Briefcase },
  { id: "empresas", label: "Empresas", icon: Building2 },
];

const RECENT_SEARCHES = [
  "Designer UX/UI São Paulo",
  "Desenvolvedor React remoto",
  "Redator de conteúdo freelance",
  "Gestor de tráfego pago",
];

const FILTER_LOCATIONS = ["Todo o Brasil", "São Paulo, SP", "Rio de Janeiro, RJ", "Belo Horizonte, MG", "Curitiba, PR", "Remoto"];
const FILTER_RATINGS = [4.5, 4.0, 3.5, 0];
const FILTER_PRICES = [
  { label: "Até R$ 50/h", min: 0, max: 50 },
  { label: "R$ 50 - R$ 100/h", min: 50, max: 100 },
  { label: "R$ 100 - R$ 200/h", min: 100, max: 200 },
  { label: "Acima de R$ 200/h", min: 200, max: Infinity },
];

const MOCK_USERS: MockUser[] = [
  { id: "u1", name: "Ana Silva", title: "UI/UX Designer | Product Design", location: "São Paulo, SP", skills: ["Figma", "Design System", "UX Research"], rating: 4.9 },
  { id: "u2", name: "Bruno Carvalho", title: "Desenvolvedor Full-stack", location: "Remoto", skills: ["React", "Node.js", "PostgreSQL"], rating: 4.8 },
  { id: "u3", name: "Carla Mendes", title: "Social Media Manager", location: "Rio de Janeiro, RJ", skills: ["Instagram Ads", "Copywriting", "Métricas"], rating: 4.7 },
  { id: "u4", name: "Diego Fernandes", title: "DevOps Engineer", location: "Curitiba, PR", skills: ["AWS", "Docker", "Kubernetes"], rating: 4.9 },
  { id: "u5", name: "Fernanda Lima", title: "Redatora Publicitária", location: "Belo Horizonte, MG", skills: ["SEO", "Storytelling", "Branding"], rating: 4.6 },
  { id: "u6", name: "Gabriel Souza", title: "Motion Designer", location: "São Paulo, SP", skills: ["After Effects", "Premiere", "Animação 2D"], rating: 4.8 },
  { id: "u7", name: "Helena Costa", title: "Consultora Financeira", location: "Porto Alegre, RS", skills: ["Fluxo de caixa", "Valuation", "FP&A"], rating: 4.7 },
  { id: "u8", name: "Igor Martins", title: "Especialista em Tráfego Pago", location: "Salvador, BA", skills: ["Google Ads", "Meta Ads", "TikTok Ads"], rating: 4.5 },
];

const MOCK_SERVICES: MockService[] = [
  { id: "s1", title: "Design de landing page de alta conversão", freelancer: "Ana Silva", price: 850, rating: 4.9, reviews: 132, deliveryTime: "5 dias" },
  { id: "s2", title: "Criação de site institucional em React", freelancer: "Bruno Carvalho", price: 2400, rating: 4.8, reviews: 87, deliveryTime: "15 dias" },
  { id: "s3", title: "Gerenciamento completo de redes sociais", freelancer: "Carla Mendes", price: 1200, rating: 4.7, reviews: 210, deliveryTime: "Mensal" },
  { id: "s4", title: "Configuração de infraestrutura na AWS", freelancer: "Diego Fernandes", price: 1800, rating: 4.9, reviews: 64, deliveryTime: "7 dias" },
  { id: "s5", title: "Redação de artigos otimizados para SEO", freelancer: "Fernanda Lima", price: 150, rating: 4.6, reviews: 342, deliveryTime: "2 dias" },
  { id: "s6", title: "Vídeo animado para divulgação da marca", freelancer: "Gabriel Souza", price: 990, rating: 4.8, reviews: 58, deliveryTime: "10 dias" },
  { id: "s7", title: "Abertura de empresa e planejamento tributário", freelancer: "Helena Costa", price: 650, rating: 4.7, reviews: 95, deliveryTime: "6 dias" },
  { id: "s8", title: "Gestão de campanhas Google e Meta Ads", freelancer: "Igor Martins", price: 1100, rating: 4.5, reviews: 178, deliveryTime: "Mensal" },
];

const MOCK_PROJECTS: MockProject[] = [
  {
    id: "p1",
    title: "Redesign completo do app de delivery",
    description: "Buscamos designer sênior para renovar toda a experiência do nosso aplicativo de entrega. O projeto inclui pesquisa com usuários, wireframes e protótipo navegável.",
    budget: 12000,
    skills: ["Figma", "UX Research", "Prototipagem"],
    deadline: "30/09/2026",
  },
  {
    id: "p2",
    title: "Plataforma de cursos online com área de membros",
    description: "Precisamos desenvolver uma plataforma completa de ensino à distância com pagamentos integrados, certificados automáticos e painel administrativo.",
    budget: 35000,
    skills: ["Next.js", "TypeScript", "Stripe"],
    deadline: "15/11/2026",
  },
  {
    id: "p3",
    title: "Campanha de lançamento para e-commerce de moda",
    description: "Queremos uma agência ou freelancer para criar e gerenciar campanhas de mídia paga no Instagram e TikTok durante o lançamento da nossa coleção.",
    budget: 8000,
    skills: ["Meta Ads", "TikTok Ads", "Criação de anúncios"],
    deadline: "20/09/2026",
  },
  {
    id: "p4",
    title: "Migração de sistema legado para nuvem",
    description: "Empresa do setor financeiro precisa migrar sistemas internos para AWS com foco em segurança, disponibilidade e redução de custos operacionais.",
    budget: 48000,
    skills: ["AWS", "Terraform", "CI/CD"],
    deadline: "01/12/2026",
  },
  {
    id: "p5",
    title: "Produção de conteúdo para blog de tecnologia",
    description: "Procuramos redator com experiência em tecnologia para produzir 8 artigos mensais otimizados para SEO sobre desenvolvimento e inovação.",
    budget: 3200,
    skills: ["SEO", "Escrita criativa", "Pesquisa"],
    deadline: "Contínuo",
  },
];

const MOCK_JOBS: MockJob[] = [
  { id: "j1", title: "Product Designer Pleno", company: "Nubank", location: "São Paulo, SP", salary: "R$ 9.000 - R$ 13.000", workMode: "Híbrido" },
  { id: "j2", title: "Desenvolvedor(a) Front-end Sênior", company: "Mercado Livre", location: "Remoto", salary: "R$ 14.000 - R$ 18.000", workMode: "Remoto" },
  { id: "j3", title: "Analista de Marketing Digital", company: "Magazine Luiza", location: "Rio de Janeiro, RJ", salary: "R$ 4.500 - R$ 6.500", workMode: "Híbrido" },
  { id: "j4", title: "Engenheiro(a) de Dados", company: "iFood", location: "São Paulo, SP", salary: "R$ 16.000 - R$ 22.000", workMode: "Presencial" },
  { id: "j5", title: "Gerente de Produto", company: "Stone", location: "Remoto", salary: "R$ 18.000 - R$ 25.000", workMode: "Remoto" },
];

const MOCK_COMPANIES: MockCompany[] = [
  { id: "c1", name: "TechNova Sistemas", industry: "Tecnologia", employees: "201-500", location: "Campinas, SP" },
  { id: "c2", name: "Verde Agro Solutions", industry: "Agronegócio", employees: "51-200", location: "Londrina, PR" },
  { id: "c3", name: "Aurora Fintech", industry: "Serviços financeiros", employees: "11-50", location: "São Paulo, SP" },
  { id: "c4", name: "Maré Criativa", industry: "Publicidade e propaganda", employees: "51-200", location: "Recife, PE" },
];

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function matchesQuery(text: string, query: string): boolean {
  return text.toLowerCase().includes(query.toLowerCase());
}

function SearchResultsSkeleton() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} padding="md">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 rounded-full bg-surface-200 dark:bg-surface-800 animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-2/3 rounded bg-surface-200 dark:bg-surface-800 animate-pulse" />
                <div className="h-3 w-1/2 rounded bg-surface-200 dark:bg-surface-800 animate-pulse" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full rounded bg-surface-200 dark:bg-surface-800 animate-pulse" />
              <div className="h-3 w-3/4 rounded bg-surface-200 dark:bg-surface-800 animate-pulse" />
            </div>
          </Card>
        ))}
      </div>
      <Skeleton variant="card" count={2} />
    </div>
  );
}

function UserCard({ user, index }: { user: MockUser; index: number }) {
  const [connected, setConnected] = useState(false);

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Card hover className="h-full flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <Avatar name={user.name} size="lg" showOnline isOnline={index % 3 !== 2} />
          <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
            <Star className="h-4 w-4 fill-current" />
            {user.rating.toFixed(1)}
          </span>
        </div>
        <Link href={`/profile/${user.id}`} className="font-semibold text-surface-900 dark:text-white hover:text-brand-600 transition-colors">
          {user.name}
        </Link>
        <p className="text-sm text-surface-500 dark:text-surface-400 line-clamp-1">{user.title}</p>
        <p className="mt-1 flex items-center gap-1 text-xs text-surface-400 dark:text-surface-500">
          <MapPin className="h-3.5 w-3.5" />
          {user.location}
        </p>
        <div className="flex flex-wrap gap-1.5 my-3 flex-1 content-start">
          {user.skills.map((skill) => (
            <Badge key={skill} variant="neutral">{skill}</Badge>
          ))}
        </div>
        <Button
          variant={connected ? "secondary" : "primary"}
          size="sm"
          className="w-full"
          onClick={() => setConnected((c) => !c)}
        >
          {connected ? "Solicitação enviada" : "Conectar"}
        </Button>
      </Card>
    </motion.div>
  );
}

function ServiceCard({ service, index }: { service: MockService; index: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Card hover className="h-full flex flex-col">
        <div className="flex items-center gap-3 mb-3">
          <Avatar name={service.freelancer} size="sm" />
          <div>
            <p className="text-sm font-medium text-surface-900 dark:text-white">{service.freelancer}</p>
            <span className="flex items-center gap-1 text-xs font-semibold text-amber-500">
              <Star className="h-3.5 w-3.5 fill-current" />
              {service.rating.toFixed(1)}
              <span className="font-normal text-surface-400">({service.reviews})</span>
            </span>
          </div>
        </div>
        <h3 className="font-semibold text-surface-900 dark:text-white leading-snug mb-2 flex-1">{service.title}</h3>
        <div className="flex items-center justify-between border-t border-surface-100 dark:border-surface-800 pt-3 mt-auto">
          <div>
            <p className="text-xs text-surface-400 dark:text-surface-500">A partir de</p>
            <p className="text-lg font-bold text-brand-600 dark:text-brand-400">{formatCurrency(service.price)}</p>
          </div>
          <span className="flex items-center gap-1 text-xs text-surface-500 dark:text-surface-400">
            <Timer className="h-3.5 w-3.5" />
            {service.deliveryTime}
          </span>
        </div>
      </Card>
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: MockProject; index: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Card hover>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-surface-900 dark:text-white mb-1">{project.title}</h3>
            <p className="text-sm text-surface-500 dark:text-surface-400 line-clamp-2 mb-3">{project.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {project.skills.map((skill) => (
                <Badge key={skill} variant="neutral">{skill}</Badge>
              ))}
            </div>
            <p className="flex items-center gap-1 text-xs text-surface-400 dark:text-surface-500">
              <Clock className="h-3.5 w-3.5" />
              Prazo: {project.deadline}
            </p>
          </div>
          <div className="md:text-right shrink-0">
            <p className="text-xs text-surface-400 dark:text-surface-500">Orçamento</p>
            <p className="text-xl font-bold text-brand-600 dark:text-brand-400">{formatCurrency(project.budget)}</p>
            <Button size="sm" className="mt-2 w-full md:w-auto">Enviar proposta</Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function JobCard({ job, index }: { job: MockJob; index: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Card hover>
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center font-bold text-brand-700 dark:text-brand-300 shrink-0">
            {getInitials(job.company)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-surface-900 dark:text-white">{job.title}</h3>
              <Badge variant={job.workMode === "Remoto" ? "success" : job.workMode === "Híbrido" ? "warning" : "neutral"} dot>
                {job.workMode}
              </Badge>
            </div>
            <p className="text-sm text-surface-500 dark:text-surface-400">{job.company}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-surface-400 dark:text-surface-500">
              <MapPin className="h-3.5 w-3.5" />
              {job.location}
            </p>
          </div>
          <div className="md:text-right shrink-0">
            <p className="flex items-center gap-1 text-sm font-bold text-surface-900 dark:text-white md:justify-end">
              <Banknote className="h-4 w-4 text-emerald-500" />
              {job.salary}
            </p>
            <Button size="sm" variant="outline" className="mt-2 w-full md:w-auto">Ver vaga</Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function CompanyCard({ company, index }: { company: MockCompany; index: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Card hover className="h-full">
        <div className="flex items-center gap-4 mb-3">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white font-bold text-lg shrink-0">
            {getInitials(company.name)}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-surface-900 dark:text-white truncate">{company.name}</h3>
            <p className="text-sm text-surface-500 dark:text-surface-400 truncate">{company.industry}</p>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-surface-400 dark:text-surface-500">
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {company.employees} funcionários
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {company.location}
          </span>
        </div>
        <Button size="sm" variant="secondary" className="w-full mt-4">Seguir</Button>
      </Card>
    </motion.div>
  );
}

function FilterSidebar({
  location,
  setLocation,
  rating,
  setRating,
  priceRange,
  setPriceRange,
}: {
  location: string;
  setLocation: (v: string) => void;
  rating: number;
  setRating: (v: number) => void;
  priceRange: string;
  setPriceRange: (v: string) => void;
}) {
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <Card padding="md" className="sticky top-20">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-4 w-4 text-brand-600 dark:text-brand-400" />
          <h2 className="font-semibold text-surface-900 dark:text-white">Filtros</h2>
        </div>

        <div className="mb-5">
          <h3 className="text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Localização</h3>
          <div className="space-y-1.5">
            {FILTER_LOCATIONS.map((loc) => (
              <button
                key={loc}
                onClick={() => setLocation(loc)}
                className={cn(
                  "block w-full text-left text-sm px-2 py-1 rounded-lg transition-colors",
                  location === loc
                    ? "bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 font-medium"
                    : "text-surface-500 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800"
                )}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <h3 className="text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Avaliação mínima</h3>
          <div className="space-y-1.5">
            {FILTER_RATINGS.map((r) => (
              <button
                key={r}
                onClick={() => setRating(r)}
                className={cn(
                  "flex items-center gap-1.5 w-full text-left text-sm px-2 py-1 rounded-lg transition-colors",
                  rating === r
                    ? "bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 font-medium"
                    : "text-surface-500 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800"
                )}
              >
                <Star className={cn("h-3.5 w-3.5", r > 0 ? "fill-amber-400 text-amber-400" : "text-surface-400")} />
                {r === 0 ? "Todas as avaliações" : `${r.toFixed(1)} ou mais`}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Faixa de preço</h3>
          <div className="space-y-1.5">
            {FILTER_PRICES.map((p) => (
              <button
                key={p.label}
                onClick={() => setPriceRange(p.label)}
                className={cn(
                  "block w-full text-left text-sm px-2 py-1 rounded-lg transition-colors",
                  priceRange === p.label
                    ? "bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 font-medium"
                    : "text-surface-500 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </aside>
  );
}

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryFromUrl = searchParams.get("q") || "";
  const tabFromUrl = (searchParams.get("tab") as SearchTab) || "tudo";

  const [query, setQuery] = useState(queryFromUrl);
  const [activeTab, setActiveTab] = useState<SearchTab>(tabFromUrl);
  const [isLoading, setIsLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState(RECENT_SEARCHES);
  const [filterLocation, setFilterLocation] = useState(FILTER_LOCATIONS[0]);
  const [filterRating, setFilterRating] = useState(0);
  const [filterPrice, setFilterPrice] = useState("");

  useEffect(() => {
    setQuery(queryFromUrl);
    setActiveTab(tabFromUrl);
  }, [queryFromUrl, tabFromUrl]);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [queryFromUrl, activeTab]);

  const filteredUsers = useMemo(() => {
    let users = MOCK_USERS.filter(
      (u) =>
        !queryFromUrl ||
        matchesQuery(u.name, queryFromUrl) ||
        matchesQuery(u.title, queryFromUrl) ||
        u.skills.some((s) => matchesQuery(s, queryFromUrl))
    );
    if (filterLocation !== FILTER_LOCATIONS[0]) {
      users = users.filter((u) => matchesQuery(u.location, filterLocation.split(",")[0]) || (filterLocation === "Remoto" && u.location === "Remoto"));
    }
    if (filterRating > 0) users = users.filter((u) => u.rating >= filterRating);
    return users;
  }, [queryFromUrl, filterLocation, filterRating]);

  const filteredServices = useMemo(() => {
    let services = MOCK_SERVICES.filter(
      (s) => !queryFromUrl || matchesQuery(s.title, queryFromUrl) || matchesQuery(s.freelancer, queryFromUrl)
    );
    if (filterRating > 0) services = services.filter((s) => s.rating >= filterRating);
    if (filterPrice) {
      const range = FILTER_PRICES.find((p) => p.label === filterPrice);
      if (range) services = services.filter((s) => s.price >= range.min && s.price <= range.max);
    }
    return services;
  }, [queryFromUrl, filterRating, filterPrice]);

  const filteredProjects = useMemo(
    () =>
      MOCK_PROJECTS.filter(
        (p) =>
          !queryFromUrl ||
          matchesQuery(p.title, queryFromUrl) ||
          matchesQuery(p.description, queryFromUrl) ||
          p.skills.some((s) => matchesQuery(s, queryFromUrl))
      ),
    [queryFromUrl]
  );

  const filteredJobs = useMemo(
    () =>
      MOCK_JOBS.filter(
        (j) => !queryFromUrl || matchesQuery(j.title, queryFromUrl) || matchesQuery(j.company, queryFromUrl) || matchesQuery(j.location, queryFromUrl)
      ),
    [queryFromUrl]
  );

  const filteredCompanies = useMemo(
    () =>
      MOCK_COMPANIES.filter(
        (c) => !queryFromUrl || matchesQuery(c.name, queryFromUrl) || matchesQuery(c.industry, queryFromUrl)
      ),
    [queryFromUrl]
  );

  const hasQuery = queryFromUrl.trim().length > 0;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => [trimmed, ...prev.filter((r) => r !== trimmed)].slice(0, 4));
    router.push(`/search?q=${encodeURIComponent(trimmed)}&tab=${activeTab}`);
  }

  function switchTab(tab: SearchTab) {
    setActiveTab(tab);
    router.push(`/search?q=${encodeURIComponent(queryFromUrl)}&tab=${tab}`);
  }

  const totalResults =
    filteredUsers.length + filteredServices.length + filteredProjects.length + filteredJobs.length + filteredCompanies.length;

  function renderGrid(items: React.ReactNode[], emptyLabel: string) {
    if (items.length === 0) {
      return (
        <EmptyState
          title={`Nenhum resultado para "${queryFromUrl}"`}
          description={emptyLabel}
        />
      );
    }
    return items;
  }

  function renderTabContent() {
    if (!hasQuery && activeTab !== "tudo") {
      return null;
    }

    switch (activeTab) {
      case "pessoas":
        return renderGrid(
          filteredUsers.map((u, i) => <UserCard key={u.id} user={u} index={i} />),
          "Tente buscar por nome, profissão ou habilidade."
        );
      case "servicos":
        return renderGrid(
          filteredServices.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />),
          "Tente buscar por outro tipo de serviço."
        );
      case "projetos":
        return renderGrid(
          filteredProjects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />),
          "Tente buscar por outra palavra-chave."
        );
      case "vagas":
        return renderGrid(
          filteredJobs.map((j, i) => <JobCard key={j.id} job={j} index={i} />),
          "Tente buscar por cargo, empresa ou cidade."
        );
      case "empresas":
        return renderGrid(
          filteredCompanies.map((c, i) => <CompanyCard key={c.id} company={c} index={i} />),
          "Tente buscar pelo nome da empresa ou setor."
        );
      case "tudo":
      default: {
        if (!hasQuery) return null;
        if (totalResults === 0) {
          return (
            <EmptyState
              title={`Nenhum resultado para "${queryFromUrl}"`}
              description="Verifique a ortografia ou tente termos mais gerais."
            />
          );
        }
        const sections: { label: string; count: number; tab: SearchTab; content: React.ReactNode }[] = [
          {
            label: "Pessoas",
            count: filteredUsers.length,
            tab: "pessoas",
            content: (
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredUsers.slice(0, 2).map((u, i) => <UserCard key={u.id} user={u} index={i} />)}
              </div>
            ),
          },
          {
            label: "Serviços",
            count: filteredServices.length,
            tab: "servicos",
            content: (
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredServices.slice(0, 2).map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
              </div>
            ),
          },
          {
            label: "Projetos",
            count: filteredProjects.length,
            tab: "projetos",
            content: <>{filteredProjects.slice(0, 2).map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}</>,
          },
          {
            label: "Vagas",
            count: filteredJobs.length,
            tab: "vagas",
            content: <>{filteredJobs.slice(0, 2).map((j, i) => <JobCard key={j.id} job={j} index={i} />)}</>,
          },
          {
            label: "Empresas",
            count: filteredCompanies.length,
            tab: "empresas",
            content: (
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredCompanies.slice(0, 2).map((c, i) => <CompanyCard key={c.id} company={c} index={i} />)}
              </div>
            ),
          },
        ];

        return sections
          .filter((s) => s.count > 0)
          .map((section) => (
            <section key={section.label}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-surface-900 dark:text-white">
                  {section.label}
                  <span className="ml-2 text-sm font-normal text-surface-400">({section.count})</span>
                </h2>
                <button
                  onClick={() => switchTab(section.tab)}
                  className="flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-400 hover:underline"
                >
                  Ver tudo
                  <TrendingUp className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="space-y-4">{section.content}</div>
            </section>
          ));
      }
    }
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white mb-4">Buscar</h1>
          <form onSubmit={handleSubmit}>
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar pessoas, serviços, projetos, vagas e empresas..."
              icon={<Search className="h-5 w-5" />}
              iconRight={
                query ? (
                  <button type="button" onClick={() => setQuery("")} aria-label="Limpar busca">
                    <X className="h-4 w-4 hover:text-surface-600" />
                  </button>
                ) : undefined
              }
              className="!py-4 !text-base !rounded-2xl"
            />
          </form>
        </motion.div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 -mx-1 px-1">
          {SEARCH_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className={cn(
                "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
                activeTab === tab.id
                  ? "bg-brand-600 text-white shadow-md"
                  : "bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 text-surface-600 dark:text-surface-400 hover:border-brand-300 dark:hover:border-brand-700"
              )}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex gap-6">
          <FilterSidebar
            location={filterLocation}
            setLocation={setFilterLocation}
            rating={filterRating}
            setRating={setFilterRating}
            priceRange={filterPrice}
            setPriceRange={setFilterPrice}
          />

          <div className="flex-1 min-w-0">
            {!hasQuery ? (
              <Card padding="md">
                <h2 className="flex items-center gap-2 font-semibold text-surface-900 dark:text-white mb-4">
                  <History className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                  Buscas recentes
                </h2>
                <div className="space-y-1">
                  {recentSearches.map((item) => (
                    <button
                      key={item}
                      onClick={() => router.push(`/search?q=${encodeURIComponent(item)}`)}
                      className="group flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-sm text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <History className="h-4 w-4 text-surface-400" />
                        {item}
                      </span>
                      <X
                        className="h-4 w-4 text-surface-300 opacity-0 group-hover:opacity-100 hover:text-danger-500 transition-all"
                        onClick={(e) => {
                          e.stopPropagation();
                          setRecentSearches((prev) => prev.filter((r) => r !== item));
                        }}
                      />
                    </button>
                  ))}
                </div>
              </Card>
            ) : isLoading ? (
              <SearchResultsSkeleton />
            ) : (
              <div className="space-y-8">{renderTabContent()}</div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <Card padding="lg" className="text-center">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-surface-100 dark:bg-surface-800 flex items-center justify-center">
        <SearchX className="h-8 w-8 text-surface-400" />
      </div>
      <h3 className="font-semibold text-surface-900 dark:text-white mb-1">{title}</h3>
      <p className="text-sm text-surface-500 dark:text-surface-400">{description}</p>
    </Card>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchResultsSkeleton />}>
      <SearchPageContent />
    </Suspense>
  );
}
