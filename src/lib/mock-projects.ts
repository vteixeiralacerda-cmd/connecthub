export type ProjectStatus = "OPEN" | "IN_PROGRESS" | "COMPLETED";
export type WorkMode = "REMOTE" | "ONSITE" | "HYBRID";
export type BudgetType = "range" | "fixed";

export interface MockProjectClient {
  name: string;
  location: string;
  memberSince: string;
  projectsPosted: number;
  hireRate: number;
  responseTime: string;
  verified: boolean;
}

export interface MockProject {
  id: string;
  title: string;
  description: string;
  categorySlug: string;
  budgetType: BudgetType;
  budgetMin: number;
  budgetMax: number;
  deadlineDaysFromNow: number;
  skills: string[];
  proposalCount: number;
  workMode: WorkMode;
  location?: string;
  client: MockProjectClient;
  postedHoursAgo: number;
  status: ProjectStatus;
  isOwner?: boolean;
  progress?: number;
  hasMilestones: boolean;
}

export interface MockProposalFreelancer {
  name: string;
  title: string;
  rating: number;
  reviews: number;
  location: string;
  completedProjects: number;
}

export interface MockProposal {
  id: string;
  freelancer: MockProposalFreelancer;
  amount: number;
  deliveryDays: number;
  message: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
  submittedHoursAgo: number;
}

export interface MockMilestone {
  id: string;
  title: string;
  description: string;
  amount: number;
  dueDaysFromNow: number;
  status: "PENDING" | "IN_PROGRESS" | "DONE";
}

export interface MockActivity {
  id: string;
  type: "PROPOSAL" | "MESSAGE" | "STATUS" | "VIEW" | "INVITE" | "PUBLISHED";
  actor: string;
  message: string;
  hoursAgo: number;
}

function daysFromNow(days: number): Date {
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000);
}

export function getProjectDeadline(project: Pick<MockProject, "deadlineDaysFromNow">): Date {
  return daysFromNow(project.deadlineDaysFromNow);
}

export function getPostedDate(hoursAgo: number): Date {
  return new Date(Date.now() - hoursAgo * 60 * 60 * 1000);
}

export const MOCK_PROJECTS: MockProject[] = [
  {
    id: "prj-001",
    title: "E-commerce completo para loja de cafés especiais",
    description:
      "Buscamos um desenvolvedor full-stack para criar o e-commerce da nossa torrefação de cafés especiais. O projeto inclui catálogo de produtos com variações (moagem, peso), assinatura mensal de café, integração com gateway de pagamento (Pix, cartão e boleto), cálculo de frete automático e painel administrativo simples para gestão de pedidos e estoque. Já temos a identidade visual pronta em Figma e precisamos de alguém que transforme o design em uma loja rápida, responsiva e otimizada para SEO local.",
    categorySlug: "desenvolvimento-web",
    budgetType: "range",
    budgetMin: 12000,
    budgetMax: 18000,
    deadlineDaysFromNow: 45,
    skills: ["Next.js", "React", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
    proposalCount: 14,
    workMode: "REMOTE",
    client: {
      name: "Café Aurora Torrefação",
      location: "São Paulo, SP",
      memberSince: "março de 2023",
      projectsPosted: 6,
      hireRate: 83,
      responseTime: "responde em ~2 horas",
      verified: true,
    },
    postedHoursAgo: 5,
    status: "OPEN",
    hasMilestones: true,
  },
  {
    id: "prj-002",
    title: "Aplicativo de delivery de marmitas fit (iOS e Android)",
    description:
      "Somos uma startup de alimentação saudável e precisamos de um app de delivery próprio para substituir os aplicativos terceirizados. O app deve permitir montagem de marmitas personalizadas com cálculo automático de macros, planos semanais, acompanhamento do pedido em tempo real e programa de fidelidade com pontos. Preferência por quem já publicou apps nas lojas Apple e Google e pode cuidar de todo o processo até a aprovação.",
    categorySlug: "desenvolvimento-mobile",
    budgetType: "range",
    budgetMin: 25000,
    budgetMax: 40000,
    deadlineDaysFromNow: 90,
    skills: ["React Native", "Flutter", "Firebase", "TypeScript", "UI Design"],
    proposalCount: 22,
    workMode: "REMOTE",
    client: {
      name: "NutriVida Refeições",
      location: "Curitiba, PR",
      memberSince: "julho de 2022",
      projectsPosted: 11,
      hireRate: 91,
      responseTime: "responde em ~1 hora",
      verified: true,
    },
    postedHoursAgo: 18,
    status: "OPEN",
    hasMilestones: true,
  },
  {
    id: "prj-003",
    title: "Campanha de lançamento para curso online de finanças",
    description:
      "Precisamos de um especialista em marketing digital para estruturar e executar a campanha de lançamento do nosso curso online de educação financeira. O escopo inclui planejamento de tráfego pago (Meta Ads e Google Ads), criação de landing page de captura, sequência de e-mails marketing, copywriting para anúncios e relatórios semanais de performance. Meta: 1.500 leads qualificados em 60 dias com CPL abaixo de R$ 12.",
    categorySlug: "marketing-digital",
    budgetType: "fixed",
    budgetMin: 9500,
    budgetMax: 9500,
    deadlineDaysFromNow: 30,
    skills: ["Google Ads", "Facebook Ads", "Copywriting", "Email Marketing", "SEO"],
    proposalCount: 31,
    workMode: "REMOTE",
    client: {
      name: "Instituto Crescer Educação",
      location: "Belo Horizonte, MG",
      memberSince: "janeiro de 2024",
      projectsPosted: 3,
      hireRate: 67,
      responseTime: "responde em ~4 horas",
      verified: false,
    },
    postedHoursAgo: 30,
    status: "OPEN",
    hasMilestones: false,
  },
  {
    id: "prj-004",
    title: "Design system completo para fintech em crescimento",
    description:
      "Nossa fintech está escalando e precisa de um design system robusto para padronizar produtos web e mobile. Procuramos um(a) designer sênior para criar biblioteca de componentes no Figma com tokens de cor, tipografia, espaçamento e estados, documentação de uso, componentes acessíveis (WCAG AA) e versão dark mode. É essencial experiência prévia com design systems em produção e trabalho conjunto com times de engenharia.",
    categorySlug: "ui-ux-design",
    budgetType: "range",
    budgetMin: 18000,
    budgetMax: 28000,
    deadlineDaysFromNow: 60,
    skills: ["Figma", "Design System", "UI Design", "Acessibilidade", "UX Design"],
    proposalCount: 9,
    workMode: "HYBRID",
    location: "São Paulo, SP — 2x na semana",
    client: {
      name: "NuvemPay Tecnologia",
      location: "São Paulo, SP",
      memberSince: "setembro de 2021",
      projectsPosted: 18,
      hireRate: 94,
      responseTime: "responde em ~3 horas",
      verified: true,
    },
    postedHoursAgo: 52,
    status: "OPEN",
    hasMilestones: true,
  },
  {
    id: "prj-005",
    title: "Redesign de site institucional para escritório de advocacia",
    description:
      "Escritório de advocacia tributária com 20 anos de mercado deseja modernizar seu site institucional. O projeto contempla redesign visual alinhado ao posicionamento premium da marca, reestruturação de conteúdo para SEO jurídico local, blog com área editorial, formulário inteligente de captação de clientes e conformidade com a LGPD. O site atual tem 40 páginas que precisam ser migradas.",
    categorySlug: "design-grafico",
    budgetType: "range",
    budgetMin: 8000,
    budgetMax: 14000,
    deadlineDaysFromNow: 40,
    skills: ["WordPress", "Web Design", "SEO", "Copywriting", "Figma"],
    proposalCount: 17,
    workMode: "REMOTE",
    client: {
      name: "Almeida & Vasconcelos Advogados",
      location: "Rio de Janeiro, RJ",
      memberSince: "maio de 2023",
      projectsPosted: 4,
      hireRate: 75,
      responseTime: "responde em ~6 horas",
      verified: true,
    },
    postedHoursAgo: 74,
    status: "OPEN",
    hasMilestones: false,
  },
  {
    id: "prj-006",
    title: "Automação com IA para triagem de pacientes em clínica",
    description:
      "Clínica com 8 especialidades busca desenvolvedor para criar um assistente de IA que faça a triagem inicial de pacientes via WhatsApp: coleta de sintomas, direcionamento para a especialidade correta, agendamento automático na agenda dos médicos e envio de lembretes. Temos contrato com API oficial do WhatsApp Business e preferimos soluções em Python ou Node.js com LLMs.",
    categorySlug: "ia",
    budgetType: "range",
    budgetMin: 15000,
    budgetMax: 22000,
    deadlineDaysFromNow: 55,
    skills: ["Python", "Node.js", "OpenAI API", "WhatsApp API", "Automação"],
    proposalCount: 12,
    workMode: "REMOTE",
    client: {
      name: "Rede VidaPlena Saúde",
      location: "Porto Alegre, RS",
      memberSince: "novembro de 2023",
      projectsPosted: 7,
      hireRate: 86,
      responseTime: "responde em ~2 horas",
      verified: true,
    },
    postedHoursAgo: 96,
    status: "OPEN",
    hasMilestones: true,
  },
  {
    id: "prj-007",
    title: "Dashboard de BI para rede de academias",
    description:
      "Rede com 12 unidades de academias precisa de um dashboard de BI para consolidar dados de matrículas, frequência, inadimplência e receita por unidade. Os dados estão espalhados entre planilhas Google Sheets e o sistema de gestão legado. Queremos ETL automatizado, indicadores em tempo real, alertas de anomalias e acesso via mobile para os gestores das unidades.",
    categorySlug: "desenvolvimento-web",
    budgetType: "fixed",
    budgetMin: 13500,
    budgetMax: 13500,
    deadlineDaysFromNow: 35,
    skills: ["Power BI", "Python", "SQL", "ETL", "Google Sheets API"],
    proposalCount: 8,
    workMode: "REMOTE",
    client: {
      name: "Corpo & Movimento Academias",
      location: "Salvador, BA",
      memberSince: "fevereiro de 2022",
      projectsPosted: 9,
      hireRate: 78,
      responseTime: "responde em ~5 horas",
      verified: false,
    },
    postedHoursAgo: 120,
    status: "OPEN",
    hasMilestones: false,
  },
  {
    id: "prj-008",
    title: "Identidade visual e manual de marca para cosméticos veganos",
    description:
      "Marca de cosméticos veganos e cruelty-free em fase de lançamento procura designer para criar identidade visual completa: logotipo com versões, paleta de cores, tipografia, embalagens para 6 produtos iniciais, padrão gráfico para redes sociais e manual de marca completo. Valorizamos portfólio com projetos de beleza e sustentabilidade. Fornecemos briefing detalhado e referências visuais.",
    categorySlug: "design-grafico",
    budgetType: "range",
    budgetMin: 6000,
    budgetMax: 10000,
    deadlineDaysFromNow: 28,
    skills: ["Branding", "Adobe Illustrator", "Embalagem", "Design Gráfico"],
    proposalCount: 26,
    workMode: "REMOTE",
    client: {
      name: "Flora Viva Cosméticos",
      location: "Recife, PE",
      memberSince: "abril de 2024",
      projectsPosted: 2,
      hireRate: 50,
      responseTime: "responde em ~8 horas",
      verified: false,
    },
    postedHoursAgo: 144,
    status: "OPEN",
    hasMilestones: false,
  },
  {
    id: "prj-009",
    title: "Sistema de agendamento online para salão de beleza",
    description:
      "Salão de beleza com 6 profissionais precisa de sistema de agendamento online próprio: agenda individual por profissional, serviços com duração e preço configuráveis, pagamento de sinal via Pix para confirmar reserva, confirmação automática por WhatsApp e relatório de ocupação da agenda. Interface deve ser extremamente simples, pois as clientes vão agendar sozinhas pelo celular.",
    categorySlug: "desenvolvimento-web",
    budgetType: "range",
    budgetMin: 7000,
    budgetMax: 11000,
    deadlineDaysFromNow: 50,
    skills: ["Vue.js", "Laravel", "MySQL", "Mercado Pago", "WhatsApp API"],
    proposalCount: 11,
    workMode: "REMOTE",
    client: {
      name: "Studio Bella Essência",
      location: "Campinas, SP",
      memberSince: "agosto de 2023",
      projectsPosted: 5,
      hireRate: 80,
      responseTime: "responde em ~3 horas",
      verified: true,
    },
    postedHoursAgo: 168,
    status: "OPEN",
    hasMilestones: true,
  },
  {
    id: "prj-010",
    title: "Integração de pagamentos Pix para marketplace de artesanato",
    description:
      "Marketplace de artesanato brasileiro com 3.000 vendedores precisa implementar split de pagamentos via Pix. O projeto envolve integração com PSP homologado pelo Banco Central, split automático entre plataforma e artesão, webhook de conciliação financeira, estorno parcial e painel de repasses. Backend em Node.js com fila Redis já em produção.",
    categorySlug: "desenvolvimento-web",
    budgetType: "range",
    budgetMin: 20000,
    budgetMax: 30000,
    deadlineDaysFromNow: 70,
    skills: ["Node.js", "Pix API", "Redis", "Microserviços", "AWS"],
    proposalCount: 6,
    workMode: "REMOTE",
    client: {
      name: "Feita à Mão Marketplace",
      location: "Florianópolis, SC",
      memberSince: "outubro de 2021",
      projectsPosted: 14,
      hireRate: 92,
      responseTime: "responde em ~1 hora",
      verified: true,
    },
    postedHoursAgo: 192,
    status: "OPEN",
    hasMilestones: true,
  },
  {
    id: "prj-011",
    title: "App de controle financeiro pessoal — fase 2 (meu projeto)",
    description:
      "Continuação do desenvolvimento do meu app de finanças pessoais. Na fase 1 entregamos autenticação, lançamentos manuais e categorias. Agora precisamos implementar importação de extrato Open Finance, metas de economia com gamificação, gráficos de evolução patrimonial e notificações push inteligentes. Código-fonte em React Native + Supabase disponível no repositório privado.",
    categorySlug: "desenvolvimento-mobile",
    budgetType: "range",
    budgetMin: 16000,
    budgetMax: 24000,
    deadlineDaysFromNow: 65,
    skills: ["React Native", "Supabase", "TypeScript", "Recharts"],
    proposalCount: 7,
    workMode: "REMOTE",
    client: {
      name: "Rafael Menezes",
      location: "Vitória, ES",
      memberSince: "junho de 2022",
      projectsPosted: 8,
      hireRate: 88,
      responseTime: "responde em ~2 horas",
      verified: true,
    },
    postedHoursAgo: 36,
    status: "IN_PROGRESS",
    isOwner: true,
    progress: 45,
    hasMilestones: true,
  },
  {
    id: "prj-012",
    title: "Loja virtual de doces artesanais — em desenvolvimento",
    description:
      "Projeto em andamento: loja virtual para confeitaria artesanal com catálogo de bolos e doces personalizados, montagem de kits festa, agendamento de datas de entrega e checkout com Pix. Design aprovado, desenvolvimento do front-end em andamento com Next.js e Shopify Headless. Próxima etapa: integração de pagamentos e testes de usabilidade com clientes reais.",
    categorySlug: "desenvolvimento-web",
    budgetType: "fixed",
    budgetMin: 8500,
    budgetMax: 8500,
    deadlineDaysFromNow: 20,
    skills: ["Next.js", "Shopify", "Tailwind CSS", "Mercado Pago"],
    proposalCount: 0,
    workMode: "REMOTE",
    client: {
      name: "Doce Lar Confeitaria",
      location: "Goiânia, GO",
      memberSince: "dezembro de 2023",
      projectsPosted: 3,
      hireRate: 100,
      responseTime: "responde em ~1 hora",
      verified: false,
    },
    postedHoursAgo: 240,
    status: "IN_PROGRESS",
    isOwner: true,
    progress: 62,
    hasMilestones: false,
  },
];

export const FEATURED_PROJECT_ID = "prj-001";

export const MOCK_PROPOSALS: MockProposal[] = [
  {
    id: "prop-001",
    freelancer: {
      name: "Juliana Castro",
      title: "Desenvolvedora Full-Stack Sênior",
      rating: 4.9,
      reviews: 87,
      location: "São Paulo, SP",
      completedProjects: 112,
    },
    amount: 16500,
    deliveryDays: 42,
    message:
      "Olá! Desenvolvi 4 e-commerces de alimentos nos últimos 2 anos, incluindo um clube de assinatura de vinhos muito parecido com o modelo de vocês. Trabalho com Next.js + Stripe e entrego painel admin completo com gestão de estoque. Posso começar na próxima segunda-feira e farei entregas semanais demonstráveis. Portfólio relevante disponível na conversa.",
    status: "PENDING",
    submittedHoursAgo: 3,
  },
  {
    id: "prop-002",
    freelancer: {
      name: "Pedro Almeida",
      title: "Dev Full-Stack | Especialista E-commerce",
      rating: 4.8,
      reviews: 54,
      location: "Belo Horizonte, MG",
      completedProjects: 68,
    },
    amount: 14200,
    deliveryDays: 50,
    message:
      "Prezados, analisei o briefing com atenção. Minha proposta cobre toda a loja com assinatura recorrente, frete automático via Melhor Envio e Pix com desconto automático. Incluo 60 dias de suporte pós-lançamento e treinamento gravado para a equipe operar o painel. Já migrei lojas com mais de 500 SKUs sem downtime.",
    status: "PENDING",
    submittedHoursAgo: 8,
  },
  {
    id: "prop-003",
    freelancer: {
      name: "Camila Ferreira",
      title: "Engenheira de Software Full-Stack",
      rating: 5.0,
      reviews: 31,
      location: "Remoto — atende todo o Brasil",
      completedProjects: 39,
    },
    amount: 17800,
    deliveryDays: 38,
    message:
      "Olá, equipe do Café Aurora! Sou engenheira com foco em performance e SEO técnico — sua loja vai carregar em menos de 2 segundos mesmo com catálogo grande. Uso arquitetura serverless que reduz custos de hospedagem. Proposta inclui testes automatizados, documentação técnica e 2 rodadas de ajuste após o go-live.",
    status: "ACCEPTED",
    submittedHoursAgo: 26,
  },
  {
    id: "prop-004",
    freelancer: {
      name: "Lucas Oliveira",
      title: "Desenvolvedor Web Freelancer",
      rating: 4.6,
      reviews: 19,
      location: "Fortaleza, CE",
      completedProjects: 23,
    },
    amount: 12800,
    deliveryDays: 55,
    message:
      "Boa tarde! Tenho disponibilidade imediata e experiência com lojas virtuais para pequenos negócios. Posso entregar uma solução completa dentro do orçamento, usando tecnologias modernas e fáceis de manter. Trabalho com contratos por etapas e aceito pagamento liberado por milestone conforme entregas aprovadas.",
    status: "REJECTED",
    submittedHoursAgo: 44,
  },
];

export const MOCK_MILESTONES: MockMilestone[] = [
  {
    id: "ms-001",
    title: "Setup e ambiente de desenvolvimento",
    description:
      "Configuração do repositório, CI/CD, ambientes de staging e produção, além da estrutura base do projeto Next.js com o design system aplicado.",
    amount: 3000,
    dueDaysFromNow: 10,
    status: "DONE",
  },
  {
    id: "ms-002",
    title: "Catálogo de produtos e carrinho",
    description:
      "Implementação completa do catálogo com variações de moída e peso, filtros por origem e torra, página de produto e carrinho funcional.",
    amount: 5500,
    dueDaysFromNow: 25,
    status: "IN_PROGRESS",
  },
  {
    id: "ms-003",
    title: "Assinatura mensal e pagamentos",
    description:
      "Fluxo de assinatura recorrente de café, integração com gateway (Pix, cartão e boleto), gestão de falhas de cobrança e área de autoatendimento do assinante.",
    amount: 6000,
    dueDaysFromNow: 38,
    status: "PENDING",
  },
  {
    id: "ms-004",
    title: "Painel administrativo e go-live",
    description:
      "Painel de gestão de pedidos, estoque e clientes, migração de conteúdo, testes finais de usabilidade e publicação em produção com monitoramento.",
    amount: 3500,
    dueDaysFromNow: 45,
    status: "PENDING",
  },
];

export const MOCK_ACTIVITIES: MockActivity[] = [
  {
    id: "act-001",
    type: "PROPOSAL",
    actor: "Juliana Castro",
    message: "enviou uma proposta de R$ 16.500",
    hoursAgo: 3,
  },
  {
    id: "act-002",
    type: "VIEW",
    actor: "Pedro Almeida",
    message: "visualizou o projeto",
    hoursAgo: 9,
  },
  {
    id: "act-003",
    type: "PROPOSAL",
    actor: "Pedro Almeida",
    message: "enviou uma proposta de R$ 14.200",
    hoursAgo: 8,
  },
  {
    id: "act-004",
    type: "MESSAGE",
    actor: "Camila Ferreira",
    message: "enviou uma mensagem sobre o prazo de entrega",
    hoursAgo: 27,
  },
  {
    id: "act-005",
    type: "PROPOSAL",
    actor: "Camila Ferreira",
    message: "enviou uma proposta de R$ 17.800",
    hoursAgo: 26,
  },
  {
    id: "act-006",
    type: "INVITE",
    actor: "Você",
    message: "convidou 3 freelancers para enviar proposta",
    hoursAgo: 30,
  },
  {
    id: "act-007",
    type: "PUBLISHED",
    actor: "Você",
    message: "publicou o projeto",
    hoursAgo: 5 * 24,
  },
];
