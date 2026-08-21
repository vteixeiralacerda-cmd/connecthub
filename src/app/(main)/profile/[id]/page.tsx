"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  Calendar,
  Clock,
  Globe,
  GraduationCap,
  Heart,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Phone,
  Share2,
  Star,
  ThumbsUp,
  UserPlus,
  Users,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn, formatCurrency } from "@/lib/utils";

type ProfileTab = "sobre" | "servicos" | "portfolio" | "avaliacoes" | "publicacoes";

const PROFILE_TABS: { id: ProfileTab; label: string }[] = [
  { id: "sobre", label: "Sobre" },
  { id: "servicos", label: "Serviços" },
  { id: "portfolio", label: "Portfólio" },
  { id: "avaliacoes", label: "Avaliações" },
  { id: "publicacoes", label: "Publicações" },
];

const PROFILE = {
  id: "ana-silva",
  name: "Ana Silva",
  title: "UI/UX Designer | Product Design & Design Systems",
  location: "São Paulo, SP",
  isOnline: true,
  rating: 4.9,
  reviewCount: 127,
  hourlyRate: 120,
  bio: "Sou designer de produtos com mais de 8 anos de experiência criando experiências digitais para startups e grandes empresas. Especialista em design systems, pesquisa com usuários e interfaces acessíveis. Já liderei o redesign de produtos usados por mais de 2 milhões de pessoas no Brasil. Acredito que um bom design nasce da escuta ativa do usuário e de decisões baseadas em dados.",
  skills: ["Figma", "Design System", "UX Research", "Prototipagem", "Acessibilidade", "Wireframing", "Testes de Usabilidade", "Adobe XD"],
  stats: {
    projectsCompleted: 87,
    responseRate: "98%",
    responseTime: "1 hora",
  },
  profileStrength: 95,
};

const EXPERIENCE = [
  {
    company: "Nubank",
    role: "Product Designer Sênior",
    period: "mar de 2022 - atual",
    description: "Liderança do design do app de crédito, conduzindo discovery com mais de 50 entrevistas e reduzindo em 32% as chamadas de suporte relacionadas à jornada.",
  },
  {
    company: "Loft",
    role: "UX Designer Pleno",
    period: "jan de 2020 - fev de 2022",
    description: "Criação e manutenção do design system utilizado por 4 squads, além de redesign completo do fluxo de visita imobiliária que elevou a conversão em 18%.",
  },
  {
    company: "Agência Mova",
    role: "Designer de Interfaces",
    period: "ago de 2017 - dez de 2019",
    description: "Desenvolvimento de interfaces web e mobile para clientes de varejo e educação, com foco em e-commerce e landing pages de alta conversão.",
  },
];

const EDUCATION = [
  {
    institution: "Universidade de São Paulo (USP)",
    degree: "Bacharelado em Design",
    period: "2013 - 2017",
  },
  {
    institution: "Interaction Design Foundation",
    degree: "Especialização em UX Management",
    period: "2021 - 2022",
  },
];

const CERTIFICATIONS = [
  {
    name: "Google UX Design Professional Certificate",
    issuer: "Google / Coursera",
    year: "2021",
  },
  {
    name: "Certificação em Acessibilidade Digital (WCAG)",
    issuer: "IBPAD",
    year: "2023",
  },
];

const LANGUAGES = [
  { name: "Português", fluency: "Nativo" },
  { name: "Inglês", fluency: "Fluente" },
  { name: "Espanhol", fluency: "Intermediário" },
];

const SERVICES = [
  {
    id: "sv1",
    title: "Design completo de aplicativo mobile",
    description: "Do wireframe ao protótipo navegável pronto para desenvolvimento, incluindo design system básico.",
    price: 3200,
    deliveryTime: "15 dias",
    rating: 5.0,
    reviews: 42,
  },
  {
    id: "sv2",
    title: "Auditoria de UX com relatório de melhorias",
    description: "Análise heurística completa do seu produto digital com plano de ação priorizado por impacto.",
    price: 950,
    deliveryTime: "5 dias",
    rating: 4.9,
    reviews: 58,
  },
  {
    id: "sv3",
    title: "Criação de design system no Figma",
    description: "Componentes reutilizáveis, tokens de cores e tipografia, documentação e biblioteca pronta para escalar.",
    price: 4800,
    deliveryTime: "20 dias",
    rating: 5.0,
    reviews: 27,
  },
];

const PORTFOLIO = [
  {
    id: "pf1",
    title: "App de banco digital Fintech+",
    description: "Redesign completo da jornada de onboarding, aumentando a taxa de conclusão de cadastro em 41%.",
    tags: ["Figma", "Mobile", "Design System"],
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
  },
  {
    id: "pf2",
    title: "E-commerce Moda Viva",
    description: "Experiência de compra otimizada para mobile-first com checkout em uma única etapa.",
    tags: ["UX/UI", "E-commerce", "Prototipagem"],
    gradient: "from-cyan-500 via-sky-500 to-blue-600",
  },
  {
    id: "pf3",
    title: "Plataforma EducaMais",
    description: "Design de plataforma de cursos online com painel do aluno e trilhas personalizadas de aprendizagem.",
    tags: ["Web App", "EdTech", "Pesquisa"],
    gradient: "from-emerald-500 via-green-500 to-teal-600",
  },
  {
    id: "pf4",
    title: "Delivery Sabor Express",
    description: "Aplicativo de entrega de comida com rastreamento em tempo real e programa de fidelidade integrado.",
    tags: ["Mobile", "MVP", "Testes A/B"],
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
  },
];

const RATING_BREAKDOWN = [
  { stars: 5, count: 108 },
  { stars: 4, count: 14 },
  { stars: 3, count: 3 },
  { stars: 2, count: 1 },
  { stars: 1, count: 1 },
];

const REVIEWS = [
  {
    id: "r1",
    author: "Marcos Tavares",
    role: "CEO na Fintech+",
    rating: 5,
    date: "há 2 semanas",
    text: "A Ana superou todas as expectativas. Entregou um design impecável antes do prazo e ainda nos ajudou a estruturar o handoff para o time de desenvolvimento. Contrataria novamente sem pensar duas vezes.",
  },
  {
    id: "r2",
    author: "Juliana Prado",
    role: "Product Manager na Loft",
    rating: 5,
    date: "há 1 mês",
    text: "Profissional extremamente organizada e comunicativa. O design system que ela criou segue sendo usado pela empresa até hoje e acelerou nossas entregas em muito.",
  },
  {
    id: "r3",
    author: "Rafael Oliveira",
    role: "Fundador do EducaMais",
    rating: 5,
    date: "há 2 meses",
    text: "A auditoria de UX apontou problemas que ninguém tinha percebido. Após aplicar as melhorias, nossa retenção subiu 25%. Investimento que se pagou rapidamente.",
  },
  {
    id: "r4",
    author: "Camila Duarte",
    role: "Head de Produto na Moda Viva",
    rating: 4,
    date: "há 3 meses",
    text: "Trabalho de altíssima qualidade e ótima sensibilidade para entender o negócio. Apenas o prazo inicial estourou alguns dias, mas a comunicação foi transparente do início ao fim.",
  },
];

const POSTS = [
  {
    id: "po1",
    timeAgo: "há 3 dias",
    likes: 214,
    comments: 32,
    text: "Acabei de publicar um estudo de caso sobre como reduzimos em 32% os chamados de suporte redesenhando a jornada de crédito no app. O segredo? 50 entrevistas com usuários reais antes de desenhar qualquer tela. Design não é decoração, é resolução de problemas.",
    tags: ["UX Research", "Case Study"],
  },
  {
    id: "po2",
    timeAgo: "há 1 semana",
    likes: 156,
    comments: 21,
    text: "Dica rápida para quem está montando um design system: comece pelos tokens (cores, espaçamentos, tipografia) antes dos componentes. Isso garante consistência desde o primeiro botão e evita retrabalho gigante depois.",
    tags: ["Design System", "Figma"],
  },
  {
    id: "po3",
    timeAgo: "há 2 semanas",
    likes: 98,
    comments: 14,
    text: "Participei ontem de um painel sobre acessibilidade digital em São Paulo. Lembrete importante: 16 milhões de brasileiros têm algum tipo de deficiência. Projetar para acessibilidade não é diferencial, é obrigação.",
    tags: ["Acessibilidade", "Eventos"],
  },
];

function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "h-4 w-4",
            i < Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-surface-300 dark:text-surface-600"
          )}
        />
      ))}
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const params = useParams();
  const userId = typeof params?.id === "string" ? params.id : "";
  const [activeTab, setActiveTab] = useState<ProfileTab>("sobre");
  const [isFollowing, setIsFollowing] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  function handleConnect() {
    setIsConnected((c) => !c);
    if (!isConnected) toast.success(`Solicitação de conexão enviada para ${PROFILE.name.split(" ")[0]}!`);
  }

  function handleFollow() {
    setIsFollowing((f) => !f);
    if (!isFollowing) toast.success(`Você agora segue ${PROFILE.name.split(" ")[0]}!`);
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <Card padding="none" className="overflow-hidden">
            <div className="h-48 bg-gradient-to-r from-brand-600 via-violet-600 to-accent-500 relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.25),transparent_55%)]" />
            </div>

            <div className="px-6 pb-6">
              <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-14 mb-4">
                <Avatar
                  name={PROFILE.name}
                  size="2xl"
                  showOnline
                  isOnline={PROFILE.isOnline}
                  className="w-28 h-28 !text-3xl ring-4 ring-white dark:ring-surface-900"
                />
                <div className="flex-1 md:pb-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-2xl font-bold text-surface-900 dark:text-white">{PROFILE.name}</h1>
                    <BadgeCheck className="h-5 w-5 text-brand-500" />
                    <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Online agora
                    </span>
                  </div>
                  <p className="text-sm text-surface-600 dark:text-surface-400 mt-0.5">{PROFILE.title}</p>
                  <div className="flex items-center gap-4 mt-2 flex-wrap text-sm">
                    <span className="flex items-center gap-1 text-surface-500 dark:text-surface-400">
                      <MapPin className="h-4 w-4" />
                      {PROFILE.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span className="font-semibold text-surface-900 dark:text-white">{PROFILE.rating.toFixed(1)}</span>
                      <span className="text-surface-400">({PROFILE.reviewCount} avaliações)</span>
                    </span>
                  </div>
                </div>
                <div className="md:text-right md:pb-1">
                  <p className="text-xs text-surface-400 dark:text-surface-500">Valor por hora</p>
                  <p className="text-2xl font-bold text-brand-600 dark:text-brand-400">
                    {formatCurrency(PROFILE.hourlyRate)}
                    <span className="text-sm font-normal text-surface-400">/hora</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-6">
                <Button variant={isConnected ? "secondary" : "primary"} icon={<UserPlus className="h-4 w-4" />} onClick={handleConnect}>
                  {isConnected ? "Solicitação enviada" : "Conectar"}
                </Button>
                <Button variant="secondary" icon={<MessageCircle className="h-4 w-4" />} onClick={() => router.push("/messages")}>
                  Mensagem
                </Button>
                <Button variant="ghost" onClick={handleFollow}>
                  {isFollowing ? "Seguindo" : "Seguir"}
                </Button>
                <Button variant="ghost" size="sm" aria-label="Compartilhar perfil" onClick={() => toast.success("Link do perfil copiado!")}>
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" aria-label="Mais opções">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {[
                  { label: "Projetos concluídos", value: String(PROFILE.stats.projectsCompleted), icon: Briefcase },
                  { label: "Avaliação", value: `${PROFILE.rating.toFixed(1)} / 5.0`, icon: Star },
                  { label: "Taxa de resposta", value: PROFILE.stats.responseRate, icon: ThumbsUp },
                  { label: "Tempo de resposta", value: PROFILE.stats.responseTime, icon: Clock },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-surface-50 dark:bg-surface-800/60 border border-surface-100 dark:border-surface-800 px-4 py-3">
                    <stat.icon className="h-4 w-4 text-brand-500 mb-1.5" />
                    <p className="text-lg font-bold text-surface-900 dark:text-white leading-tight">{stat.value}</p>
                    <p className="text-xs text-surface-400 dark:text-surface-500">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-surface-700 dark:text-surface-300">Força do perfil</span>
                  <span className="text-sm font-bold text-brand-600 dark:text-brand-400">{PROFILE.profileStrength}%</span>
                </div>
                <Progress value={PROFILE.profileStrength} color="brand" size="sm" />
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="flex gap-6 mt-6">
          <div className="flex-1 min-w-0">
            <div className="flex gap-1 overflow-x-auto border-b border-surface-200 dark:border-surface-800 mb-5">
              {PROFILE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors duration-200",
                    activeTab === tab.id
                      ? "border-brand-600 text-brand-600 dark:border-brand-400 dark:text-brand-400"
                      : "border-transparent text-surface-500 dark:text-surface-400 hover:text-surface-800 dark:hover:text-surface-200"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
              {activeTab === "sobre" && (
                <div className="space-y-5">
                  <Card padding="md">
                    <h2 className="font-semibold text-surface-900 dark:text-white mb-2">Bio</h2>
                    <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed">{PROFILE.bio}</p>
                  </Card>

                  <Card padding="md">
                    <h2 className="font-semibold text-surface-900 dark:text-white mb-3">Habilidades</h2>
                    <div className="flex flex-wrap gap-2">
                      {PROFILE.skills.map((skill) => (
                        <Badge key={skill} variant="primary" size="md">{skill}</Badge>
                      ))}
                    </div>
                  </Card>

                  <Card padding="md">
                    <h2 className="font-semibold text-surface-900 dark:text-white mb-4">Experiência</h2>
                    <div className="relative space-y-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-surface-200 dark:before:bg-surface-700">
                      {EXPERIENCE.map((exp) => (
                        <div key={`${exp.company}-${exp.period}`} className="relative pl-8">
                          <span className="absolute left-0 top-1 w-3.5 h-3.5 rounded-full bg-brand-500 ring-4 ring-brand-100 dark:ring-brand-900/40" />
                          <h3 className="font-semibold text-surface-900 dark:text-white">{exp.role}</h3>
                          <p className="text-sm text-surface-500 dark:text-surface-400">{exp.company}</p>
                          <p className="flex items-center gap-1 text-xs text-surface-400 dark:text-surface-500 mt-0.5 mb-1.5">
                            <Calendar className="h-3.5 w-3.5" />
                            {exp.period}
                          </p>
                          <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed">{exp.description}</p>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card padding="md">
                    <h2 className="font-semibold text-surface-900 dark:text-white mb-4">Formação acadêmica</h2>
                    <div className="space-y-4">
                      {EDUCATION.map((edu) => (
                        <div key={edu.degree} className="flex gap-3">
                          <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center shrink-0">
                            <GraduationCap className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                          </div>
                          <div>
                            <h3 className="font-medium text-surface-900 dark:text-white">{edu.degree}</h3>
                            <p className="text-sm text-surface-500 dark:text-surface-400">{edu.institution}</p>
                            <p className="text-xs text-surface-400 dark:text-surface-500">{edu.period}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card padding="md">
                    <h2 className="font-semibold text-surface-900 dark:text-white mb-4">Certificações</h2>
                    <div className="space-y-4">
                      {CERTIFICATIONS.map((cert) => (
                        <div key={cert.name} className="flex gap-3">
                          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                            <Award className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                          </div>
                          <div>
                            <h3 className="font-medium text-surface-900 dark:text-white">{cert.name}</h3>
                            <p className="text-sm text-surface-500 dark:text-surface-400">{cert.issuer}</p>
                            <p className="text-xs text-surface-400 dark:text-surface-500">Emitido em {cert.year}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card padding="md">
                    <h2 className="flex items-center gap-2 font-semibold text-surface-900 dark:text-white mb-4">
                      <Languages className="h-4 w-4 text-brand-500" />
                      Idiomas
                    </h2>
                    <div className="space-y-2">
                      {LANGUAGES.map((lang) => (
                        <div key={lang.name} className="flex items-center justify-between text-sm">
                          <span className="font-medium text-surface-700 dark:text-surface-300">{lang.name}</span>
                          <Badge variant="neutral">{lang.fluency}</Badge>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              )}

              {activeTab === "servicos" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {SERVICES.map((service, i) => (
                    <motion.div key={service.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                      <Card hover className="h-full flex flex-col">
                        <div className="flex items-start justify-between mb-2">
                          <Stars rating={service.rating} />
                          <span className="text-xs text-surface-400">({service.reviews})</span>
                        </div>
                        <h3 className="font-semibold text-surface-900 dark:text-white leading-snug mb-1.5">{service.title}</h3>
                        <p className="text-sm text-surface-500 dark:text-surface-400 line-clamp-2 mb-4 flex-1">{service.description}</p>
                        <div className="flex items-center justify-between border-t border-surface-100 dark:border-surface-800 pt-3">
                          <div>
                            <p className="text-lg font-bold text-brand-600 dark:text-brand-400">{formatCurrency(service.price)}</p>
                            <p className="flex items-center gap-1 text-xs text-surface-400">
                              <Clock className="h-3.5 w-3.5" />
                              Entrega em {service.deliveryTime}
                            </p>
                          </div>
                          <Button size="sm">Contratar</Button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === "portfolio" && (
                <div className="columns-1 sm:columns-2 gap-4 [&>*]:mb-4">
                  {PORTFOLIO.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="break-inside-avoid"
                    >
                      <Card hover padding="none" className="overflow-hidden">
                        <div className={cn("bg-gradient-to-br aspect-video flex items-end p-4", item.gradient)}>
                          <span className="text-white/90 text-sm font-medium bg-black/25 backdrop-blur-sm px-3 py-1 rounded-full">
                            Projeto {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-surface-900 dark:text-white mb-1">{item.title}</h3>
                          <p className="text-sm text-surface-500 dark:text-surface-400 mb-3">{item.description}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {item.tags.map((tag) => (
                              <Badge key={tag} variant="neutral">{tag}</Badge>
                            ))}
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === "avaliacoes" && (
                <div className="space-y-5">
                  <Card padding="md">
                    <div className="flex flex-col sm:flex-row items-center gap-8">
                      <div className="text-center shrink-0">
                        <p className="text-5xl font-bold text-surface-900 dark:text-white">{PROFILE.rating.toFixed(1)}</p>
                        <Stars rating={PROFILE.rating} className="justify-center my-1.5" />
                        <p className="text-xs text-surface-400">{PROFILE.reviewCount} avaliações</p>
                      </div>
                      <div className="flex-1 w-full space-y-2">
                        {RATING_BREAKDOWN.map((row) => (
                          <div key={row.stars} className="flex items-center gap-3">
                            <span className="flex items-center gap-1 text-sm font-medium text-surface-600 dark:text-surface-400 w-10 shrink-0">
                              {row.stars}
                              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            </span>
                            <Progress value={row.count} max={Math.max(...RATING_BREAKDOWN.map((r) => r.count))} size="sm" color="brand" className="flex-1" />
                            <span className="text-xs text-surface-400 w-8 text-right">{row.count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>

                  <div className="space-y-4">
                    {REVIEWS.map((review, i) => (
                      <motion.div key={review.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                        <Card padding="md">
                          <div className="flex items-start gap-3 mb-3">
                            <Avatar name={review.author} size="md" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <div>
                                  <p className="font-semibold text-surface-900 dark:text-white text-sm">{review.author}</p>
                                  <p className="text-xs text-surface-400">{review.role}</p>
                                </div>
                                <span className="text-xs text-surface-400">{review.date}</span>
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <Stars rating={review.rating} />
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed">{review.text}</p>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "publicacoes" && (
                <div className="space-y-4">
                  {POSTS.map((post, i) => (
                    <motion.div key={post.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                      <Card padding="md">
                        <div className="flex items-center gap-3 mb-3">
                          <Avatar name={PROFILE.name} size="md" showOnline isOnline={PROFILE.isOnline} />
                          <div>
                            <p className="font-semibold text-surface-900 dark:text-white text-sm">{PROFILE.name}</p>
                            <p className="text-xs text-surface-400">{post.timeAgo}</p>
                          </div>
                        </div>
                        <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed mb-3">{post.text}</p>
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {post.tags.map((tag) => (
                            <Badge key={tag} variant="primary">#{tag}</Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 border-t border-surface-100 dark:border-surface-800 pt-3 text-sm text-surface-500 dark:text-surface-400">
                          <button className="flex items-center gap-1.5 hover:text-rose-500 transition-colors">
                            <Heart className="h-4 w-4" />
                            {post.likes}
                          </button>
                          <button className="flex items-center gap-1.5 hover:text-brand-500 transition-colors">
                            <MessageCircle className="h-4 w-4" />
                            {post.comments}
                          </button>
                          <button className="flex items-center gap-1.5 hover:text-brand-500 transition-colors ml-auto">
                            <Share2 className="h-4 w-4" />
                            Compartilhar
                          </button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          <aside className="hidden xl:block w-72 shrink-0 space-y-4">
            <Card padding="md" className="sticky top-20 space-y-4">
              <div>
                <h2 className="font-semibold text-surface-900 dark:text-white mb-3">Informações de contato</h2>
                <ul className="space-y-2.5 text-sm">
                  <li className="flex items-center gap-2.5 text-surface-600 dark:text-surface-400">
                    <Mail className="h-4 w-4 text-brand-500 shrink-0" />
                    ana.silva@email.com.br
                  </li>
                  <li className="flex items-center gap-2.5 text-surface-600 dark:text-surface-400">
                    <Phone className="h-4 w-4 text-brand-500 shrink-0" />
                    (11) 98765-4321
                  </li>
                  <li className="flex items-center gap-2.5 text-surface-600 dark:text-surface-400">
                    <MapPin className="h-4 w-4 text-brand-500 shrink-0" />
                    Pinheiros, São Paulo - SP
                  </li>
                  <li className="flex items-center gap-2.5 text-surface-600 dark:text-surface-400">
                    <Globe className="h-4 w-4 text-brand-500 shrink-0" />
                    anasilva.design.br
                  </li>
                  <li className="flex items-center gap-2.5 text-surface-600 dark:text-surface-400">
                    <Building2 className="h-4 w-4 text-brand-500 shrink-0" />
                    Freelancer desde 2017
                  </li>
                </ul>
              </div>

              <div className="border-t border-surface-100 dark:border-surface-800 pt-4">
                <h2 className="font-semibold text-surface-900 dark:text-white mb-3">Habilidades</h2>
                <div className="flex flex-wrap gap-1.5">
                  {PROFILE.skills.slice(0, 6).map((skill) => (
                    <Badge key={skill} variant="neutral">{skill}</Badge>
                  ))}
                </div>
              </div>

              <div className="border-t border-surface-100 dark:border-surface-800 pt-4">
                <h2 className="font-semibold text-surface-900 dark:text-white mb-3">Serviços em destaque</h2>
                <div className="space-y-3">
                  {SERVICES.slice(0, 2).map((service) => (
                    <Link key={service.id} href={`/services/${service.id}`} className="block group">
                      <div className="rounded-xl border border-surface-100 dark:border-surface-800 p-3 hover:border-brand-300 dark:hover:border-brand-700 transition-colors">
                        <p className="text-sm font-medium text-surface-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-2">
                          {service.title}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-bold text-brand-600 dark:text-brand-400">{formatCurrency(service.price)}</span>
                          <span className="flex items-center gap-1 text-xs text-amber-500 font-semibold">
                            <Star className="h-3.5 w-3.5 fill-current" />
                            {service.rating.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-t border-surface-100 dark:border-surface-800 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-surface-500 dark:text-surface-400">
                    <Users className="h-4 w-4" />
                    Conexões
                  </span>
                  <span className="font-bold text-surface-900 dark:text-white">1.248</span>
                </div>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </AppLayout>
  );
}
