"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Hexagon, ArrowRight, Search, Briefcase, Users, Star, 
  Shield, Zap, Globe, TrendingUp, ChevronRight, Check,
  Code, Palette, PenTool, Camera, Megaphone, Brain
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const stats = [
  { value: "15K+", label: "Profissionais ativos" },
  { value: "3.2K+", label: "Projetos publicados" },
  { value: "R$ 8M+", label: "Em transações" },
  { value: "4.8", label: "Avaliação média" },
];

const categories = [
  { icon: Code, name: "Desenvolvimento", count: "3.2K+" },
  { icon: Palette, name: "Design", count: "2.8K+" },
  { icon: PenTool, name: "Redação", count: "1.5K+" },
  { icon: Camera, name: "Fotografia", count: "980+" },
  { icon: Megaphone, name: "Marketing", count: "1.2K+" },
  { icon: Brain, name: "IA & Tech", count: "890+" },
];

const featuredFreelancers = [
  { name: "Ana Silva", title: "UI/UX Designer", rating: 4.9, projects: 127, initials: "AS", color: "bg-brand-500" },
  { name: "Carlos Souza", title: "Full Stack Developer", rating: 4.8, projects: 89, initials: "CS", color: "bg-emerald-500" },
  { name: "Maria Costa", title: "Marketing Digital", rating: 4.9, projects: 156, initials: "MC", color: "bg-accent-500" },
  { name: "Pedro Lima", title: "Motion Designer", rating: 4.7, projects: 64, initials: "PL", color: "bg-violet-500" },
];

const testimonials = [
  { name: "Juliana Ferreira", role: "Empreendedora", text: "Encontrei os melhores profissionais para meu startup. A qualidade das propostas é impressionante." },
  { name: "Ricardo Almeida", role: "Freelancer", text: "Douboot ConnectHub minha renda principal. O sistema de reputação me ajudou a conseguir clientes premium." },
  { name: "TechCorp", role: "Empresa", text: "Recrutamos 12 profissionais通过a plataforma. O processo é fluido e os profissionais são excelentes." },
];

const features = [
  { icon: Shield, title: "Pagamento Seguro", desc: "Sistema de garantia que protege cliente e freelancer." },
  { icon: Star, title: "Reputação Verdadeira", desc: "Avaliações verificadas de projetos reais." },
  { icon: Zap, title: "IA Integrada", desc: "Assistente inteligente para otimizar seu perfil e propostas." },
  { icon: Globe, title: "Rede Profissional", desc: "Construa conexões e compartilhe conteúdo." },
  { icon: TrendingUp, title: "Crescimento", desc: "Dashboard com métricas para acompanhar seus ganhos." },
  { icon: Users, title: "Comunidades", desc: "Grupos por área para networking e aprendizado." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-surface-950/80 backdrop-blur-xl border-b border-surface-200/50 dark:border-surface-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center">
              <Hexagon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-surface-900 dark:text-surface-100">ConnectHub</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100 transition-colors">Funcionalidades</Link>
            <Link href="#categories" className="text-sm font-medium text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100 transition-colors">Categorias</Link>
            <Link href="#freelancers" className="text-sm font-medium text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100 transition-colors">Profissionais</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Entrar</Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Começar agora</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div variants={fadeUp}>
              <Badge variant="primary" size="md">A nova era do trabalho freelance</Badge>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold text-surface-900 dark:text-surface-100 tracking-tight leading-tight"
            >
              Onde profissionais encontram{" "}
              <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
                oportunidades
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 text-lg sm:text-xl text-surface-600 dark:text-surface-400 max-w-2xl mx-auto leading-relaxed">
              Uma plataforma completa que combina rede profissional, marketplace de serviços e sistema de contratação — tudo em um só lugar.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" iconRight={<ArrowRight className="w-5 h-5" />}>
                  Comece gratuitamente
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="secondary" size="lg" icon={<Search className="w-5 h-5" />}>
                  Explorar serviços
                </Button>
              </Link>
            </motion.div>

            {/* Search bar preview */}
            <motion.div variants={fadeUp} className="mt-12 max-w-2xl mx-auto">
              <div className="bg-white dark:bg-surface-900 rounded-2xl shadow-heavy border border-surface-200 dark:border-surface-800 p-2 flex items-center gap-2">
                <div className="flex-1 flex items-center gap-2 px-4">
                  <Search className="w-5 h-5 text-surface-400" />
                  <span className="text-surface-400 text-sm">Buscar profissionais, serviços, projetos...</span>
                </div>
                <Button size="sm">Buscar</Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-surface-100">{stat.value}</div>
                <div className="mt-1 text-sm text-surface-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-surface-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-surface-100">
              Explore por categoria
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-surface-600 dark:text-surface-400 max-w-lg mx-auto">
              Encontre profissionais especializados em diversas áreas
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {categories.map((cat) => (
              <motion.div key={cat.name} variants={fadeUp}>
                <Link href={`/services?category=${cat.name.toLowerCase()}`}>
                  <div className="p-6 rounded-2xl border border-surface-200 dark:border-surface-800 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-medium transition-all duration-300 text-center group">
                    <div className="w-12 h-12 mx-auto rounded-xl bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center text-brand-600 group-hover:bg-brand-100 dark:group-hover:bg-brand-900/40 transition-colors">
                      <cat.icon className="w-6 h-6" />
                    </div>
                    <h3 className="mt-4 font-semibold text-surface-900 dark:text-surface-100 text-sm">{cat.name}</h3>
                    <p className="mt-1 text-xs text-surface-500">{cat.count} profissionais</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-surface-100">
              Tudo que você precisa
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-surface-600 dark:text-surface-400 max-w-lg mx-auto">
              Uma plataforma completa para impulsionar sua carreira
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => (
              <motion.div key={feature.title} variants={fadeUp}>
                <div className="p-6 rounded-2xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 hover:shadow-medium transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center text-brand-600">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-surface-900 dark:text-surface-100">{feature.title}</h3>
                  <p className="mt-2 text-sm text-surface-600 dark:text-surface-400 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Freelancers */}
      <section id="freelancers" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-surface-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-surface-100">
              Profissionais em destaque
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-surface-600 dark:text-surface-400">
              Conheça alguns dos melhores profissionais da plataforma
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredFreelancers.map((f) => (
              <motion.div key={f.name} variants={fadeUp}>
                <div className="p-6 rounded-2xl border border-surface-200 dark:border-surface-800 hover:shadow-medium hover:border-brand-200 dark:hover:border-brand-800 transition-all duration-300 text-center">
                  <div className={`w-16 h-16 mx-auto rounded-full ${f.color} flex items-center justify-center text-white text-xl font-bold`}>
                    {f.initials}
                  </div>
                  <h3 className="mt-4 font-bold text-surface-900 dark:text-surface-100">{f.name}</h3>
                  <p className="text-sm text-surface-500">{f.title}</p>
                  <div className="mt-3 flex items-center justify-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                    <span className="font-semibold text-surface-900 dark:text-surface-100">{f.rating}</span>
                    <span className="text-surface-500">· {f.projects} projetos</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-8 text-center">
            <Link href="/network">
              <Button variant="secondary" iconRight={<ChevronRight className="w-4 h-4" />}>
                Ver todos os profissionais
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-surface-100">
              O que dizem sobre nós
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mt-12 grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div key={t.name} variants={fadeUp}>
                <div className="p-6 rounded-2xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 h-full">
                  <div className="flex gap-1 text-amber-500 mb-4">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-surface-600 dark:text-surface-400 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-600 text-sm font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-surface-900 dark:text-surface-100 text-sm">{t.name}</div>
                      <div className="text-xs text-surface-500">{t.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white/20 blur-3xl" />
              <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-white/10 blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Comece a construir sua carreira hoje
              </h2>
              <p className="mt-4 text-brand-100 text-lg max-w-xl mx-auto">
                Junte-se a milhares de profissionais que já estão crescendo na ConnectHub
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/register">
                  <Button size="lg" className="bg-white text-brand-700 hover:bg-brand-50">
                    Criar conta gratuita
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-surface-200 dark:border-surface-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                  <Hexagon className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-surface-900 dark:text-surface-100">ConnectHub</span>
              </div>
              <p className="mt-3 text-sm text-surface-500 leading-relaxed">
                O lugar onde profissionais encontram oportunidades e oportunidades encontram profissionais.
              </p>
            </div>
            {[
              { title: "Plataforma", links: ["Serviços", "Projetos", "Vagas", "Comunidades"] },
              { title: "Empresa", links: ["Sobre", "Blog", "Carreiras", "Contato"] },
              { title: "Suporte", links: ["Ajuda", "Termos", "Privacidade", "Cookies"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold text-surface-900 dark:text-surface-100 text-sm">{col.title}</h4>
                <ul className="mt-3 space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-sm text-surface-500 hover:text-surface-900 dark:hover:text-surface-100 transition-colors">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 pt-6 border-t border-surface-200 dark:border-surface-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-surface-500">&copy; 2026 ConnectHub. Todos os direitos reservados.</p>
            <div className="flex items-center gap-4">
              <Badge variant="primary" size="sm">v1.0</Badge>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
