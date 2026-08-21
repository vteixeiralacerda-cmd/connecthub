export type CommunityCategory = "Design" | "Dev" | "Marketing" | "Business" | "Tech";

export interface Community {
  id: string;
  name: string;
  description: string;
  about: string;
  category: CommunityCategory;
  members: number;
  onlineNow: number;
  defaultJoined: boolean;
  createdYear: number;
  featured?: boolean;
  isNew?: boolean;
}

export const CATEGORY_STYLES: Record<CommunityCategory, { gradient: string; chip: string }> = {
  Design: {
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    chip: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  },
  Dev: {
    gradient: "from-brand-500 via-blue-600 to-indigo-600",
    chip: "bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300",
  },
  Marketing: {
    gradient: "from-amber-500 via-orange-500 to-rose-500",
    chip: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  },
  Business: {
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    chip: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  },
  Tech: {
    gradient: "from-cyan-500 via-sky-500 to-blue-600",
    chip: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
  },
};

export const COMMUNITIES: Community[] = [
  {
    id: "cm-001",
    name: "React Brasil",
    description:
      "A maior comunidade de React do Brasil. Conteúdo sobre React, Next.js, ecossistema JavaScript e carreira front-end.",
    about:
      "Somos milhares de desenvolvedores trocando conhecimento diariamente sobre React, Next.js e todo o ecossistema front-end. Aqui você encontra discussões técnicas, reviews de código, vagas exclusivas, lives mensais com especialistas e desafios práticos para acelerar sua evolução como pessoa desenvolvedora.",
    category: "Dev",
    members: 18400,
    onlineNow: 213,
    defaultJoined: true,
    createdYear: 2019,
    featured: true,
  },
  {
    id: "cm-002",
    name: "UX/UI Designers",
    description:
      "Espaço para designers de produto trocarem experiências sobre processos, portfólios, ferramentas e oportunidades.",
    about:
      "Uma comunidade feita por e para designers brasileiros. Compartilhe seu portfólio para receber feedback, participe dos mentorias coletivas, acompanhe os canais de vagas e discuta processos de discovery, wireframes, testes de usabilidade e handoff com times de engenharia.",
    category: "Design",
    members: 9750,
    onlineNow: 142,
    defaultJoined: false,
    createdYear: 2020,
    isNew: true,
  },
  {
    id: "cm-003",
    name: "Marketing Digital Brasil",
    description:
      "Tráfego pago, SEO, conteúdo e growth. Discussões práticas sobre o que está funcionando no mercado brasileiro.",
    about:
      "O ponto de encontro de profissionais de marketing do país. Trafego pago, SEO, copywriting, automação, CRM e growth. Traga seus cases, números e testes: aqui a conversa é baseada em dados e no que realmente gera resultado para negócios brasileiros.",
    category: "Marketing",
    members: 15200,
    onlineNow: 178,
    defaultJoined: false,
    createdYear: 2018,
  },
  {
    id: "cm-004",
    name: "Startup Founders",
    description:
      "Fundadores e operadores de startups trocando aprendizados sobre produto, captação, vendas e escala.",
    about:
      "Comunidade privada para fundadores em todas as fases, do ideação ao Series B. Discussões honestas sobre product-market fit, captação, contratação, pricing e saúde mental do fundador. Encontros mensais de networking e rodas de conversa com investidores anjos.",
    category: "Business",
    members: 6320,
    onlineNow: 96,
    defaultJoined: false,
    createdYear: 2021,
  },
  {
    id: "cm-005",
    name: "Data Science BR",
    description:
      "Ciência de dados, ML e IA aplicada. Estudos de caso, papers, vagas e mentorias entre profissionais.",
    about:
      "Da análise descritiva ao MLOps: estudamos juntos papers, ferramentas e boas práticas de dados no Brasil. Grupos de estudo semanais, revisão de projetos, trilhas de aprendizado e uma rede ativa de cientistas de dados, analistas e engenheiros de ML.",
    category: "Tech",
    members: 8410,
    onlineNow: 121,
    defaultJoined: false,
    createdYear: 2019,
  },
  {
    id: "cm-006",
    name: "Freelancers Unidos",
    description:
      "Tudo sobre vida freelance: precificação, contratos, clientes, impostos e saúde financeira.",
    about:
      "Para quem vive ou quer viver de projetos independentes. Modelos de contrato, precificação, prospecção, MEI e imposto de renda, fluxo de caixa e rotina produtiva. Uma comunidade de apoio para crescer como freelancer sem passar pelas armadilhas que todos já conheceram.",
    category: "Business",
    members: 11280,
    onlineNow: 154,
    defaultJoined: true,
    createdYear: 2020,
    featured: true,
  },
  {
    id: "cm-007",
    name: "Tech Leads BR",
    description:
      "Liderança técnica na prática: gestão de times, arquitetura, code review e cultura de engenharia.",
    about:
      "Espaço para tech leads, engenheiros sêniores e gestores de engenharia. Arquitetura de sistemas, condução de code reviews, 1:1s eficazes, métricas de time e construção de cultura. Troque experiências com quem lidera times em empresas de todos os tamanhos.",
    category: "Tech",
    members: 4980,
    onlineNow: 74,
    defaultJoined: false,
    createdYear: 2022,
  },
  {
    id: "cm-008",
    name: "Agile Brasil",
    description:
      "Scrum, Kanban e além: como times brasileiros aplicam metodologias ágeis no dia a dia.",
    about:
      "Ágil além do ritual: discutimos como Scrum, Kanban, Lean e outras abordagens funcionam na prática em times brasileiros. Facilitação, estimativa, métricas ágeis, transformação cultural e os erros mais comuns na adoção de agilidade nas organizações.",
    category: "Dev",
    members: 7240,
    onlineNow: 88,
    defaultJoined: false,
    createdYear: 2017,
  },
];

export const MEMBER_POOL: string[] = [
  "Ana Beatriz Rocha",
  "Bruno Cardoso",
  "Carla Nogueira",
  "Diego Fontes",
  "Eduarda Martins",
  "Felipe Barbosa",
  "Gabriela Torres",
  "Henrique Dias",
  "Isabela Freitas",
  "João Pedro Alves",
  "Larissa Pinto",
  "Marcos Vinícius Lima",
  "Natália Campos",
  "Otávio Nunes",
  "Renata Bianchi",
  "Sérgio Teixeira",
];

export function getCommunityById(id: string): Community | undefined {
  return COMMUNITIES.find((community) => community.id === id);
}
