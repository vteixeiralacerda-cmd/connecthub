import { SERVICE_CATEGORIES } from "@/lib/constants";

export type PackageTier = "basico" | "padrao" | "premium";

export interface MockServiceImage {
  gradient: string;
  label: string;
}

export interface MockServicePackage {
  tier: PackageTier;
  name: string;
  description: string;
  price: number;
  deliveryDays: number;
  revisions: number;
  features: string[];
}

export interface MockFreelancer {
  name: string;
  title: string;
  rating: number;
  totalReviews: number;
  location: string;
  memberSince: string;
  responseTime: string;
}

export interface MockReview {
  id: string;
  author: string;
  authorTitle: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  packageName: string;
}

export interface MockFaq {
  question: string;
  answer: string;
}

export interface MockService {
  id: string;
  title: string;
  description: string;
  categorySlug: string;
  price: number;
  deliveryTime: number;
  rating: number;
  totalOrders: number;
  workMode: "REMOTE" | "ONSITE" | "HYBRID";
  availability: "FULL_TIME" | "PART_TIME" | "FREELANCE" | "NOT_AVAILABLE";
  createdAt: string;
  freelancer: MockFreelancer;
  images: MockServiceImage[];
  packages: MockServicePackage[];
  included: string[];
  faq: MockFaq[];
  reviews: MockReview[];
}

export function getCategoryBySlug(slug: string) {
  return SERVICE_CATEGORIES.find((category) => category.slug === slug);
}

export function getCategoryName(slug: string) {
  return getCategoryBySlug(slug)?.name ?? "Outros";
}

const TIER_DESCRIPTIONS: Record<PackageTier, string> = {
  basico: "Essencial para quem está começando",
  padrao: "A escolha mais popular entre os clientes",
  premium: "Experiência completa com prioridade máxima",
};

function makePackages(
  basePrice: number,
  baseDays: number,
  basicFeatures: string[],
  standardFeatures: string[],
  premiumFeatures: string[]
): MockServicePackage[] {
  const round = (value: number) => Math.round(value / 10) * 10;

  return [
    {
      tier: "basico",
      name: "Básico",
      description: TIER_DESCRIPTIONS.basico,
      price: basePrice,
      deliveryDays: baseDays,
      revisions: 1,
      features: basicFeatures,
    },
    {
      tier: "padrao",
      name: "Padrão",
      description: TIER_DESCRIPTIONS.padrao,
      price: round(basePrice * 1.9),
      deliveryDays: baseDays + 2,
      revisions: 3,
      features: standardFeatures,
    },
    {
      tier: "premium",
      name: "Premium",
      description: TIER_DESCRIPTIONS.premium,
      price: round(basePrice * 3.2),
      deliveryDays: baseDays + 5,
      revisions: 5,
      features: premiumFeatures,
    },
  ];
}

const COMMON_FAQS: MockFaq[] = [
  {
    question: "Como funciona o processo de contratação?",
    answer:
      "Após encomendar um dos pacotes, você recebe um formulário de briefing para detalhar o projeto. Toda a comunicação acontece pelo chat da plataforma e você acompanha cada etapa até a entrega final.",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer:
      "Aceitamos cartão de crédito (em até 12x), Pix e boleto bancário. O valor fica retido em custódia na plataforma e só é liberado para o profissional depois que você aprova a entrega.",
  },
  {
    question: "E se eu não ficar satisfeito com o resultado?",
    answer:
      "Você pode solicitar as revisões incluídas no pacote contratado. Se mesmo assim o resultado não atender ao combinado, nosso time de mediação analisa o caso e o reembolso é garantido conforme os termos de uso.",
  },
];

const REVIEW_POOL: MockReview[] = [
  {
    id: "rev-1",
    author: "Fernanda Oliveira",
    authorTitle: "Proprietária | Doceria Bella",
    location: "Campinas, SP",
    rating: 5,
    date: "há 2 semanas",
    comment:
      "Superou todas as expectativas! Entregou antes do prazo, entendeu exatamente a vibe da minha marca e ainda deu dicas de como usar o material nas redes. Já virei cliente fiel.",
    packageName: "Pacote Premium",
  },
  {
    id: "rev-2",
    author: "Carlos Henrique",
    authorTitle: "CEO | TechStart ME",
    location: "São Paulo, SP",
    rating: 5,
    date: "há 1 mês",
    comment:
      "Processo muito organizado do briefing à entrega. Comunicação clara, prazos cumpridos à risca e um resultado que valorizou demais a percepção da nossa empresa.",
    packageName: "Pacote Padrão",
  },
  {
    id: "rev-3",
    author: "Ana Paula Souza",
    authorTitle: "Gerente de Marketing | Óticas Visão",
    location: "Goiânia, GO",
    rating: 4,
    date: "há 3 semanas",
    comment:
      "Ótimo custo-benefício e entrega dentro do combinado. Tive apenas um pequeno atraso na primeira versão, mas foi compensado com ajustes extras que ficaram excelentes.",
    packageName: "Pacote Básico",
  },
  {
    id: "rev-4",
    author: "Marcelo Tavares",
    authorTitle: "Fundador | Loja do Marcelo",
    location: "Fortaleza, CE",
    rating: 5,
    date: "há 1 semana",
    comment:
      "Segunda vez que contrato e novamente impecável. As vendas do meu site subiram visivelmente depois do trabalho. Recomendo de olhos fechados.",
    packageName: "Pacote Padrão",
  },
  {
    id: "rev-5",
    author: "Renata Campos",
    authorTitle: "Criadora de Conteúdo | Vida Organizada",
    location: "Curitiba, PR",
    rating: 5,
    date: "há 2 meses",
    comment:
      "Sou exigente com detalhes e ele teve paciência com todas as minhas revisões. O resultado final ficou exatamente como eu imaginava, com aquele acabamento profissional.",
    packageName: "Pacote Básico",
  },
  {
    id: "rev-6",
    author: "Paulo Roberto",
    authorTitle: "Diretor | Imobiliária Horizonte",
    location: "Salvador, BA",
    rating: 4,
    date: "há 1 mês",
    comment:
      "Trabalho sólido e bem estruturado. A documentação entregue facilitou muito para o meu time interno dar continuidade. Voltarei a contratar para os próximos projetos.",
    packageName: "Pacote Premium",
  },
  {
    id: "rev-7",
    author: "Vanessa Ribeiro",
    authorTitle: "Empreendedora | Açaí da Van",
    location: "Belém, PA",
    rating: 5,
    date: "há 3 dias",
    comment:
      "Atendimento nota mil! Respondeu rápido tirando todas as minhas dúvidas, muitas delas bem leigas. O resultado deu uma cara nova pro meu negócio.",
    packageName: "Pacote Padrão",
  },
  {
    id: "rev-8",
    author: "Gustavo Moraes",
    authorTitle: "Head de Growth | E-commerce Prime",
    location: "Rio de Janeiro, RJ",
    rating: 5,
    date: "há 1 semana",
    comment:
      "Contratei o pacote premium para um projeto crítico e valeu cada centavo. Métricas melhoraram já na primeira semana. Profissional raro, nível sênior de verdade.",
    packageName: "Pacote Premium",
  },
  {
    id: "rev-9",
    author: "Débora Nunes",
    authorTitle: "Professora | Curso Online",
    location: "Porto Alegre, RS",
    rating: 4,
    date: "há 2 meses",
    comment:
      "Entrega caprichosa e dentro do prazo. Só senti falta de mais opções no pacote básico, mas o suporte durante o processo foi excelente.",
    packageName: "Pacote Padrão",
  },
  {
    id: "rev-10",
    author: "Sérgio Alencar",
    authorTitle: "Proprietário | Sabor Caseiro",
    location: "Manaus, AM",
    rating: 5,
    date: "há 5 dias",
    comment:
      "Primeira vez que contrato um serviço assim pela internet e fiquei impressionado. Tudo transparente, sem enrolação e com um resultado que meus clientes elogiaram.",
    packageName: "Pacote Básico",
  },
  {
    id: "rev-11",
    author: "Michelle Torres",
    authorTitle: "Coach | Carreira de Sucesso",
    location: "Brasília, DF",
    rating: 5,
    date: "há 3 semanas",
    comment:
      "Além de executar com maestria, trouxe ideias que eu não tinha pensado e que agregaram muito valor ao projeto. Parceria que certamente vai se repetir.",
    packageName: "Pacote Premium",
  },
  {
    id: "rev-12",
    author: "André Luiz",
    authorTitle: "Empreendedor | AL Serviços",
    location: "Recife, PE",
    rating: 5,
    date: "há 1 mês",
    comment:
      "Precisava resolver com urgência e ele topou o desafio. Entregou em tempo recorde mantendo a qualidade. Nota dez em comprometimento.",
    packageName: "Pacote Básico",
  },
];

export const MOCK_SERVICES: MockService[] = [
  {
    id: "svc-001",
    title: "Criação de logo profissional com manual de identidade visual completo",
    description:
      "Sua marca merece uma identidade memorável. Crio logos exclusivos que traduzem a essência do seu negócio, acompanhados de um manual de identidade visual completo com variações, paleta de cores, tipografia e aplicações.\n\nO processo começa com um briefing detalhado e pesquisa de mercado do seu segmento. Você recebe 3 propostas criativas diferentes para escolher e refinamos juntas a opção vencedora até chegar ao resultado perfeito.",
    categorySlug: "design-grafico",
    price: 349,
    deliveryTime: 4,
    rating: 4.9,
    totalOrders: 312,
    workMode: "REMOTE",
    availability: "FULL_TIME",
    createdAt: "2026-07-18",
    freelancer: {
      name: "Mariana Duarte",
      title: "Designer Gráfico | Branding Specialist",
      rating: 4.9,
      totalReviews: 298,
      location: "São Paulo, SP",
      memberSince: "Membro desde março de 2021",
      responseTime: "Responde em cerca de 1 hora",
    },
    images: [
      { gradient: "from-violet-500 via-purple-500 to-fuchsia-600", label: "Projeto de identidade visual — Café Aurora" },
      { gradient: "from-fuchsia-500 via-pink-500 to-rose-500", label: "Manual de marca aplicado" },
      { gradient: "from-purple-500 via-violet-500 to-indigo-600", label: "Logo entregue em todos os formatos" },
    ],
    packages: makePackages(
      349,
      4,
      ["1 proposta de logo", "Versões colorida e preto e branco", "Arquivos PNG e JPG em alta resolução"],
      ["3 propostas criativas", "Manual de identidade resumido", "Arquivos vetoriais AI, SVG e PDF", "Versão para redes sociais"],
      ["Propostas ilimitadas até aprovação", "Manual de identidade completo (30+ páginas)", "Kit completo de aplicações", "Mockups de apresentação", "Suporte por 60 dias"]
    ),
    included: [
      "Logo principal em alta resolução",
      "Versões horizontal, vertical e ícone",
      "Paleta de cores com códigos HEX e CMYK",
      "Tipografia oficial da marca",
      "Arquivos abertos e editáveis",
      "Direitos autorais de uso comercial",
    ],
    faq: [
      {
        question: "Já tenho um logo antigo, dá para modernizar?",
        answer:
          "Sim! Ofereço o serviço de redesign. Envie seu logo atual no briefing e eu crio uma versão moderna preservando o reconhecimento que sua marca já construiu.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[0], REVIEW_POOL[4], REVIEW_POOL[9], REVIEW_POOL[2]],
  },
  {
    id: "svc-002",
    title: "Landing page de alta conversão em Next.js com SEO técnico otimizado",
    description:
      "Transformo visitantes em clientes com landing pages rápidas e persuasivas desenvolvidas em Next.js. Código limpo, pontuação acima de 90 no PageSpeed e estrutura de SEO técnico completa desde o primeiro dia.\n\nInclui design responsivo, formulários integrados, pixel de conversão configurado e deploy assistido na Vercel. Ideal para lançamentos, captura de leads e campanhas de tráfego pago.",
    categorySlug: "desenvolvimento-web",
    price: 1290,
    deliveryTime: 7,
    rating: 4.8,
    totalOrders: 187,
    workMode: "REMOTE",
    availability: "FREELANCE",
    createdAt: "2026-08-02",
    freelancer: {
      name: "Rafael Monteiro",
      title: "Desenvolvedor Full-stack | Next.js & React",
      rating: 4.8,
      totalReviews: 164,
      location: "Curitiba, PR",
      memberSince: "Membro desde janeiro de 2022",
      responseTime: "Responde em cerca de 2 horas",
    },
    images: [
      { gradient: "from-blue-500 via-indigo-500 to-violet-600", label: "Landing page SaaS — dashboard de vendas" },
      { gradient: "from-cyan-500 via-sky-500 to-blue-600", label: "Versão mobile responsiva" },
      { gradient: "from-indigo-500 via-blue-500 to-cyan-500", label: "Score 98 no PageSpeed Insights" },
    ],
    packages: makePackages(
      1290,
      7,
      ["Landing page de 1 seção de vendas", "Design responsivo", "Deploy na Vercel", "Formulário de contato funcional"],
      ["Até 5 seções personalizadas", "SEO técnico completo", "Integração com WhatsApp e e-mail", "Pixel do Facebook e Google Analytics", "Animações com Framer Motion"],
      ["Seções ilimitadas + blog básico", "Integração com CRM ou RD Station", "Testes A/B de headline", "Otimização avançada de performance", "30 dias de suporte e ajustes"]
    ),
    included: [
      "Código-fonte completo no GitHub",
      "Design responsivo mobile-first",
      "Meta tags e Open Graph configurados",
      "Sitemap.xml e robots.txt",
      "Certificado SSL e domínio configurados",
      "Treinamento em vídeo para edições simples",
    ],
    faq: [
      {
        question: "Eu consigo editar o conteúdo depois da entrega?",
        answer:
          "Sim! Entrego o projeto com conteúdo centralizado em arquivos de configuração fáceis de editar, além de um vídeo tutorial mostrando passo a passo como alterar textos e imagens sem mexer no código.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[3], REVIEW_POOL[7], REVIEW_POOL[1]],
  },
  {
    id: "svc-003",
    title: "Desenvolvimento de aplicativo mobile em React Native para iOS e Android",
    description:
      "Tenha seu app publicado na App Store e Play Store com um único código React Native. Desenvolvo aplicativos completos com autenticação, notificações push, integração com APIs e painel administrativo web.\n\nMetodologia ágil com entregas semanais para você acompanhar a evolução em tempo real. Código documentado, testado e com transferência completa de conhecimento ao final do projeto.",
    categorySlug: "desenvolvimento-mobile",
    price: 2490,
    deliveryTime: 14,
    rating: 4.9,
    totalOrders: 96,
    workMode: "REMOTE",
    availability: "PART_TIME",
    createdAt: "2026-06-25",
    freelancer: {
      name: "Camila Ferreira",
      title: "Engenheira Mobile | React Native & Flutter",
      rating: 4.9,
      totalReviews: 89,
      location: "Recife, PE",
      memberSince: "Membro desde setembro de 2020",
      responseTime: "Responde em cerca de 3 horas",
    },
    images: [
      { gradient: "from-emerald-500 via-teal-500 to-cyan-600", label: "App de delivery — telas principais" },
      { gradient: "from-teal-500 via-emerald-500 to-green-600", label: "Fluxo de checkout testado" },
      { gradient: "from-green-500 via-emerald-500 to-teal-600", label: "Publicação nas lojas concluída" },
    ],
    packages: makePackages(
      2490,
      14,
      ["App com até 4 telas", "Login com e-mail e senha", "Integração com 1 API", "Builds para teste"],
      ["Até 10 telas", "Notificações push", "Integração com pagamento (Pix/cartão)", "Painel administrativo web", "Publicação nas lojas"],
      ["Telas ilimitadas", "Chat em tempo real", "Modo escuro e acessibilidade", "Analytics integrado", "90 dias de suporte técnico"]
    ),
    included: [
      "Código-fonte versionado no GitHub",
      "App compilado para iOS e Android",
      "Publicação nas lojas inclusa",
      "Documentação técnica da API",
      "Vídeo de apresentação do app",
      "Transferência de conhecimento gravada",
    ],
    faq: [
      {
        question: "O app funciona offline?",
        answer:
          "Depende da funcionalidade. Implemento cache local com armazenamento seguro para que telas principais e conteúdos já carregados funcionem sem internet, sincronizando automaticamente quando a conexão voltar.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[6], REVIEW_POOL[11], REVIEW_POOL[5]],
  },
  {
    id: "svc-004",
    title: "Gestão de tráfego pago: Google Ads e Meta Ads com relatórios semanais",
    description:
      "Anúncios que geram vendas, não só cliques. Faço a gestão completa das suas campanhas no Google Ads e Meta Ads (Facebook e Instagram) com otimização contínua baseada em dados.\n\nVocê recebe relatórios semanais simplificados em linguagem humana: quanto investiu, quanto vendeu e quais ajustes foram feitos. Certificado Google Partner e mais de R$ 2 milhões gerenciados em mídia paga.",
    categorySlug: "marketing-digital",
    price: 890,
    deliveryTime: 5,
    rating: 4.7,
    totalOrders: 243,
    workMode: "REMOTE",
    availability: "FULL_TIME",
    createdAt: "2026-07-30",
    freelancer: {
      name: "Bruno Tavares",
      title: "Especialista em Mídia Paga | Google Partner",
      rating: 4.7,
      totalReviews: 221,
      location: "São Paulo, SP",
      memberSince: "Membro desde maio de 2019",
      responseTime: "Responde em cerca de 30 minutos",
    },
    images: [
      { gradient: "from-orange-500 via-amber-500 to-yellow-500", label: "Dashboard de resultados — ROAS 4.2x" },
      { gradient: "from-amber-500 via-orange-500 to-red-500", label: "Estrutura de campanhas organizada" },
      { gradient: "from-yellow-500 via-amber-500 to-orange-600", label: "Relatório semanal simplificado" },
    ],
    packages: makePackages(
      890,
      5,
      ["1 plataforma (Google ou Meta)", "Até 2 campanhas ativas", "Relatório mensal", "Otimização semanal"],
      ["Google Ads + Meta Ads", "Até 5 campanhas ativas", "Relatórios semanais", "Configuração de conversões e pixel", "Reunião mensal de alinhamento"],
      ["Campanhas ilimitadas", "Remarketing avançado e lookalike", "Criativos incluídos (estáticos)", "Dashboard em tempo real 24/7", "Canal direto no WhatsApp"]
    ),
    included: [
      "Auditoria inicial da conta",
      "Pesquisa de palavras-chave e públicos",
      "Estrutura de campanhas otimizada",
      "Configuração de eventos de conversão",
      "Relatórios periódicos com insights",
      "Suporte para dúvidas pelo chat",
    ],
    faq: [
      {
        question: "Qual o investimento mínimo recomendado em mídia?",
        answer:
          "Para obter dados estatisticamente relevantes, recomendo no mínimo R$ 1.500 por mês de verba de anúncios, independente do pacote escolhido. Essa verba é paga diretamente às plataformas, fora do valor do serviço.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[2], REVIEW_POOL[8], REVIEW_POOL[3]],
  },
  {
    id: "svc-005",
    title: "Planejamento e gestão completa das suas redes sociais mensais",
    description:
      "Presença digital consistente sem você precisar pensar nisso. Cuido de todo o ciclo: planejamento estratégico, criação de calendário editorial, design dos posts, legendas persuasivas e agendamento automático.\n\nConteúdo alinhado ao voice da sua marca, com análise de melhores horários e hashtags do seu nicho. Ao final de cada mês, apresento métricas de alcance, engajamento e crescimento de seguidores.",
    categorySlug: "redes-sociais",
    price: 649,
    deliveryTime: 5,
    rating: 4.8,
    totalOrders: 421,
    workMode: "REMOTE",
    availability: "FULL_TIME",
    createdAt: "2026-08-08",
    freelancer: {
      name: "Larissa Prado",
      title: "Social Media Strategist | Content Creator",
      rating: 4.8,
      totalReviews: 387,
      location: "Belo Horizonte, MG",
      memberSince: "Membro desde julho de 2021",
      responseTime: "Responde em cerca de 1 hora",
    },
    images: [
      { gradient: "from-pink-500 via-rose-500 to-red-500", label: "Feed planejado — nicho gastronômico" },
      { gradient: "from-rose-500 via-pink-500 to-fuchsia-500", label: "Calendário editorial do mês" },
      { gradient: "from-red-500 via-rose-500 to-pink-600", label: "Stories interativos criados" },
    ],
    packages: makePackages(
      649,
      5,
      ["8 posts por mês (feed)", "Legendas e hashtags otimizadas", "Calendário editorial mensal", "Agendamento automático"],
      ["16 posts + 8 stories/mês", "Design personalizado da identidade", "Relatório mensal de métricas", "1 reel por semana", "Resposta aos comentários"],
      ["Posts, stories e reels diários", "Gestão de comunidade completa", "Tráfego pago básico incluso", "Copywriting de alto impacto", "Reuniões quinzenais de estratégia"]
    ),
    included: [
      "Análise do perfil e concorrência",
      "Definição de linhas editoriais",
      "Artes no formato ideal de cada rede",
      "Banco de imagens premium incluso",
      "Relatório de desempenho mensal",
      "Ajustes de rota conforme métricas",
    ],
    faq: [
      {
        question: "Você grava os vídeos ou uso materiais meus?",
        answer:
          "Trabalho com o que você tiver: fotos do produto, vídeos gravados no celular ou banco de imagens. Para reels, envio um roteiro simples para você gravar em 10 minutos e eu faço toda a edição e diagramação.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[9], REVIEW_POOL[0], REVIEW_POOL[6], REVIEW_POOL[4]],
  },
  {
    id: "svc-006",
    title: "Copywriting persuasivo para páginas de vendas que convertem",
    description:
      "Palavras que vendem sem parecer forçado. Escrevo copies de páginas de vendas usando frameworks comprovados (AIDA, PAS, 4Ps) aplicados ao contexto real do seu produto e do seu público brasileiro.\n\nO processo inclui pesquisa profunda com seus clientes, análise de objeções e testes de headlines. Você recebe a copy completa: headline, subtítulos, corpo, prova social, oferta, garantia e CTAs estratégicos.",
    categorySlug: "copywriting",
    price: 479,
    deliveryTime: 4,
    rating: 4.9,
    totalOrders: 268,
    workMode: "REMOTE",
    availability: "FREELANCE",
    createdAt: "2026-07-12",
    freelancer: {
      name: "Eduardo Lins",
      title: "Copywriter Sênior | Direct Response",
      rating: 4.9,
      totalReviews: 245,
      location: "Florianópolis, SC",
      memberSince: "Membro desde novembro de 2020",
      responseTime: "Responde em cerca de 2 horas",
    },
    images: [
      { gradient: "from-amber-500 via-orange-600 to-red-600", label: "Página de vendas — infoproduto" },
      { gradient: "from-orange-500 via-red-500 to-rose-600", label: "Estrutura de oferta persuasiva" },
      { gradient: "from-red-500 via-orange-500 to-amber-500", label: "Testes de headline A/B" },
    ],
    packages: makePackages(
      479,
      4,
      ["Copy de página curta (até 800 palavras)", "1 headline testada", "Estrutura PAS", "1 rodada de revisão"],
      ["Copy completa (até 2.000 palavras)", "3 headlines para teste A/B", "Research com seus clientes", "Sequência de e-mails bônus (3 e-mails)", "3 rodadas de revisão"],
      ["Copy longa premium + VSL roteirizada", "Pesquisa de voz do cliente completa", "Upsell e downsell escritos", "Garantia e política de risco persuasivas", "Consultoria de 1h para implementação"]
    ),
    included: [
      "Briefing guiado por vídeo chamada",
      "Análise do público e das objeções",
      "Copy formatada para implementação",
      "Sugestões de prova social",
      "Guia de tom de voz da marca",
      "Revisões conforme o pacote",
    ],
    faq: [
      {
        question: "Você escreve sobre qualquer nicho?",
        answer:
          "Tenho profunda experiência com infoprodutos, cursos online, serviços B2B e e-commerce. Nichos regulados como saúde e finanças são aceitos com ressalvas éticas e sempre seguindo as diretrizes das plataformas de anúncio.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[7], REVIEW_POOL[10], REVIEW_POOL[1]],
  },
  {
    id: "svc-007",
    title: "Ensaio fotográfico profissional de produtos para e-commerce",
    description:
      "Fotos que valorizam seu produto e aumentam a conversão da loja. Realizo ensaios completos em estúdio próprio localizado na zona sul de São Paulo, com fundo infinito, iluminação profissional e tratamento individual de cada imagem.\n\nEntrego arquivos otimizados para marketplaces (Mercado Livre, Shopee, Amazon), redes sociais e site. Trabalho com produtos de todos os tamanhos, de cosméticos a eletrodomésticos.",
    categorySlug: "fotografia",
    price: 690,
    deliveryTime: 6,
    rating: 4.8,
    totalOrders: 154,
    workMode: "ONSITE",
    availability: "FULL_TIME",
    createdAt: "2026-06-10",
    freelancer: {
      name: "Felipe Vega",
      title: "Fotógrafo Comercial | Product Photography",
      rating: 4.8,
      totalReviews: 142,
      location: "São Paulo, SP",
      memberSince: "Membro desde fevereiro de 2020",
      responseTime: "Responde em cerca de 4 horas",
    },
    images: [
      { gradient: "from-slate-600 via-gray-700 to-zinc-800", label: "Estúdio — setup de mesa de produto" },
      { gradient: "from-zinc-700 via-slate-700 to-gray-800", label: "Fotos lifestyle com modelo mão" },
      { gradient: "from-gray-800 via-zinc-700 to-slate-800", label: "Tratamento e retoque profissional" },
    ],
    packages: makePackages(
      690,
      6,
      ["Até 10 produtos", "Fundo branco padrão marketplace", "2 ângulos por produto", "Tratamento básico"],
      ["Até 25 produtos", "Fotos lifestyle inclusas", "4 ângulos por produto", "Retoque avançado", "Banners para site"],
      ["Produtos ilimitados no dia", "Modelo de mãos incluso", "Vídeo teaser de 15s por produto", "Tratamento high-end", "Direitos comerciais amplos"]
    ),
    included: [
      "Sessão em estúdio equipado",
      "Iluminação profissional de 3 pontos",
      "Tratamento e correção de cor",
      "Arquivos em JPG alta resolução e web",
      "Recortes com fundo transparente (PNG)",
      "Organização por SKU para upload fácil",
    ],
    faq: [
      {
        question: "Como funciona o envio dos produtos?",
        answer:
          "Você envia os produtos por transportadora ou correio para o estúdio (com devolução inclusa nos pacotes Padrão e Premium) ou agenda a sessão para trazê-los pessoalmente. Produtos frágeis têm protocolo especial de manuseio.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[4], REVIEW_POOL[8], REVIEW_POOL[11]],
  },
  {
    id: "svc-008",
    title: "Vídeo institucional animado com motion graphics e trilha sob medida",
    description:
      "Explique seu produto ou serviço em menos de 90 segundos com um vídeo animado profissional. Cuido de todo o processo: roteiro, storyboard, animação em motion graphics, locução, trilha sonora e sound design.\n\nEstilo visual moderno e clean, adaptado à identidade da sua marca. Perfeito para páginas de vendas, apresentações institucionais, feiras e anúncios pagos.",
    categorySlug: "video-animacao",
    price: 1490,
    deliveryTime: 10,
    rating: 4.9,
    totalOrders: 132,
    workMode: "REMOTE",
    availability: "PART_TIME",
    createdAt: "2026-07-22",
    freelancer: {
      name: "Aline Castro",
      title: "Motion Designer | After Effects Expert",
      rating: 4.9,
      totalReviews: 118,
      location: "Rio de Janeiro, RJ",
      memberSince: "Membro desde abril de 2021",
      responseTime: "Responde em cerca de 2 horas",
    },
    images: [
      { gradient: "from-sky-500 via-blue-500 to-indigo-600", label: "Storyboard aprovado pelo cliente" },
      { gradient: "from-blue-500 via-sky-500 to-cyan-500", label: "Frames da animação final" },
      { gradient: "from-indigo-500 via-violet-500 to-purple-600", label: "Sound design e mixagem" },
    ],
    packages: makePackages(
      1490,
      10,
      ["Vídeo de até 30 segundos", "Roteiro simplificado", "Animação 2D flat design", "Trilha de banco licenciada"],
      ["Vídeo de até 60 segundos", "Roteiro + storyboard", "Personagens e ícones customizados", "Locução profissional inclusa", "2 rodadas de revisão"],
      ["Vídeo de até 90 segundos", "Direção de arte exclusiva", "Sound design original", "Versões para cada plataforma", "Arquivos abertos do projeto"]
    ),
    included: [
      "Reunião de descoberta e referências",
      "Roteiro com narrativa estruturada",
      "Storyboard ilustrado para aprovação",
      "Animação em Full HD (4K opcional)",
      "Locução e mixagem de áudio",
      "Versões verticais e quadradas",
    ],
    faq: [
      {
        question: "Consigo alterar o vídeo depois de pronto?",
        answer:
          "Nos pacotes Padrão e Premium entrego também o projeto aberto do After Effects, então qualquer editor pode fazer alterações futuras. Pequenas trocas de texto e cores nos primeiros 30 dias pós-entrega são gratuitas.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[5], REVIEW_POOL[2], REVIEW_POOL[7]],
  },
  {
    id: "svc-009",
    title: "Locução profissional para vídeos, anúncios e cursos online",
    description:
      "Voz versátil para dar vida ao seu conteúdo. Gravo locuções publicitárias, institucionais, para cursos, audiolivros e assistentes virtuais, com estúdio acusticamente tratado e equipamentos broadcast.\n\nEntrega rápida em até 48h com arquivos tratados, limpos e prontos para edição. Amostra gratuita do primeiro parágrafo antes de fechar, para você aprovar o timbre e a interpretação sem compromisso.",
    categorySlug: "audio-musica",
    price: 289,
    deliveryTime: 3,
    rating: 5.0,
    totalOrders: 389,
    workMode: "REMOTE",
    availability: "FULL_TIME",
    createdAt: "2026-08-12",
    freelancer: {
      name: "Rodrigo Menezes",
      title: "Locutor Publicitário | Voz Padrão e Jovem",
      rating: 5.0,
      totalReviews: 356,
      location: "Campinas, SP",
      memberSince: "Membro desde junho de 2019",
      responseTime: "Responde em cerca de 1 hora",
    },
    images: [
      { gradient: "from-teal-500 via-cyan-500 to-sky-600", label: "Estúdio caseiro tratado acusticamente" },
      { gradient: "from-cyan-500 via-teal-500 to-emerald-600", label: "Waveform da narração final" },
      { gradient: "from-sky-500 via-cyan-500 to-teal-600", label: "Scripts marcados para entonação" },
    ],
    packages: makePackages(
      289,
      3,
      ["Até 300 palavras gravadas", "1 estilo de leitura", "Áudio WAV e MP3 tratados", "Entrega em 48h"],
      ["Até 800 palavras", "2 estilos de leitura", "Remoção de ruído e masterização", "Divisão por capítulos/trechos", "Entrega em 24h"],
      ["Palavras ilimitadas até 30min de áudio", "3 estilos de leitura", "Correções prioritárias ilimitadas", "Sync com vídeo se necessário", "Entrega expressa em 12h"]
    ),
    included: [
      "Amostra gratuita antes de contratar",
      "Gravação em estúdio tratado",
      "Edição e limpeza completa do áudio",
      "Formatos WAV 48kHz e MP3 320kbps",
      "Leitura com marcação de ênfases",
      "1 correção de interpretação inclusa",
    ],
    faq: [
      {
        question: "Posso ouvir sua voz antes de contratar?",
        answer:
          "Claro! Envio uma amostra gravada das primeiras linhas do seu script sem custo e sem compromisso. Assim você aprova timbre, ritmo e interpretação antes de fechar o pedido.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[10], REVIEW_POOL[3], REVIEW_POOL[9]],
  },
  {
    id: "svc-010",
    title: "Tradução inglês ⇄ português com revisão nativa e prazo garantido",
    description:
      "Traduções fiéis, naturais e livres daquele 'jeito de robô'. Traduzo documentos, sites, aplicativos, artigos acadêmicos e materiais comerciais entre inglês e português, com adaptação cultural quando necessário.\n\nTodo trabalho passa por dupla checagem: tradução + revisão independente. Tenho experiência com documentos técnicos, jurídicos e de marketing, sempre preservando o tom original do conteúdo.",
    categorySlug: "traducao",
    price: 179,
    deliveryTime: 3,
    rating: 4.9,
    totalOrders: 512,
    workMode: "REMOTE",
    availability: "FREELANCE",
    createdAt: "2026-05-28",
    freelancer: {
      name: "Patrícia Nogueira",
      title: "Tradutora Profissional | EN ⇄ PT-BR",
      rating: 4.9,
      totalReviews: 478,
      location: "Porto Alegre, RS",
      memberSince: "Membro desde outubro de 2019",
      responseTime: "Responde em cerca de 1 hora",
    },
    images: [
      { gradient: "from-lime-500 via-green-500 to-emerald-600", label: "Documento traduzido e formatado" },
      { gradient: "from-emerald-500 via-lime-500 to-green-600", label: "Localização de app e site" },
      { gradient: "from-green-500 via-emerald-500 to-teal-600", label: "Dupla revisão qualidade" },
    ],
    packages: makePackages(
      179,
      3,
      ["Até 1.000 palavras", "Tradução simples EN⇄PT", "Entrega em 3 dias", "1 revisão interna"],
      ["Até 3.000 palavras", "Revisão independente inclusa", "Formatação fiel ao original", "Glossário do projeto", "Entrega em 3 dias"],
      ["Até 8.000 palavras", "Dupla revisão nativa", "Localização cultural completa", "Prioridade máxima na fila", "Entrega em 48h"]
    ),
    included: [
      "Orçamento por palavra ou página",
      "Manutenção de formatação original",
      "Notas do tradutor quando pertinente",
      "Confidencialidade garantida (NDA)",
      "Entrega em Word, PDF ou formato do site",
      "Suporte pós-entrega para dúvidas",
    ],
    faq: [
      {
        question: "Você faz tradução juramentada?",
        answer:
          "Faço traduções juramentadas apenas no par inglês-português mediante solicitação, com taxa adicional definida por lauda. Documentos acadêmicos e oficiais têm fluxo específico com assinatura digital reconhecida.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[11], REVIEW_POOL[1], REVIEW_POOL[5]],
  },
  {
    id: "svc-011",
    title: "Consultoria estratégica para MEI e pequenas empresas crescerem",
    description:
      "Diagnóstico claro e plano de ação prático para destravar o crescimento do seu negócio. Analiso financeiro, processos, precificação e canal de vendas, entregando um roadmap priorizado do que fazer nos próximos 90 dias.\n\nSessões objetivas sem juridiquês: saímos de cada encontro com decisões tomadas e tarefas definidas. Especialidade em negócios locais, prestadores de serviço e pequenos e-commerces.",
    categorySlug: "consultoria",
    price: 399,
    deliveryTime: 4,
    rating: 4.7,
    totalOrders: 178,
    workMode: "HYBRID",
    availability: "PART_TIME",
    createdAt: "2026-07-05",
    freelancer: {
      name: "Fernando Aguiar",
      title: "Consultor de Negócios | MBA FGV",
      rating: 4.7,
      totalReviews: 156,
      location: "Brasília, DF",
      memberSince: "Membro desde agosto de 2020",
      responseTime: "Responde em cerca de 3 horas",
    },
    images: [
      { gradient: "from-indigo-500 via-blue-600 to-sky-700", label: "Diagnóstico 360° do negócio" },
      { gradient: "from-blue-600 via-indigo-600 to-violet-700", label: "Roadmap de 90 dias priorizado" },
      { gradient: "from-sky-600 via-blue-700 to-indigo-800", label: "Planilha financeira simplificada" },
    ],
    packages: makePackages(
      399,
      4,
      ["1 sessão diagnóstica de 90 minutos", "Relatório com pontos críticos", "3 recomendações priorizadas", "Gravação da sessão"],
      ["3 sessões de 90 minutos", "Análise financeira simplificada", "Plano de ação de 90 dias", "Planilhas de gestão inclusas", "Suporte por mensagem por 30 dias"],
      ["Programa de 6 semanas", "Acompanhamento semanal", "Reestruturação de preços completa", "Mentoria para time (até 3 pessoas)", "Canal direto por 90 dias"]
    ),
    included: [
      "Questionário pré-diagnóstico",
      "Análise de indicadores do negócio",
      "Benchmarking com o setor",
      "Plano de ação com metas SMART",
      "Templates e ferramentas de gestão",
      "Sessão de follow-up final",
    ],
    faq: [
      {
        question: "As sessões são presenciais ou online?",
        answer:
          "Online por padrão (Google Meet), o que permite gravar e compartilhar materiais em tempo real. Para clientes em Brasília e região, sessões presenciais podem ser combinadas sem custo adicional no pacote Premium.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[8], REVIEW_POOL[4], REVIEW_POOL[0]],
  },
  {
    id: "svc-012",
    title: "Artigos otimizados para SEO com pesquisa de palavras-chave",
    description:
      "Conteúdo que rankeia no Google e gera tráfego qualificado todos os meses. Produzo artigos completos com pesquisa de intenção de busca, estrutura SEMrush-ready, headings otimizados e links internos estratégicos.\n\nTextos originais, escritos por humano com revisão de qualidade, adaptados à voz da sua marca. Entrego junto o brief de publicação com sugestão de meta título, meta descrição e URL amigável.",
    categorySlug: "seo",
    price: 219,
    deliveryTime: 4,
    rating: 4.8,
    totalOrders: 604,
    workMode: "REMOTE",
    availability: "FULL_TIME",
    createdAt: "2026-08-15",
    freelancer: {
      name: "Juliana Rocha",
      title: "Redatora SEO | Content Marketing",
      rating: 4.8,
      totalReviews: 561,
      location: "Natal, RN",
      memberSince: "Membro desde janeiro de 2021",
      responseTime: "Responde em cerca de 2 horas",
    },
    images: [
      { gradient: "from-emerald-500 via-green-600 to-teal-700", label: "Artigo rankeando posição 3 no Google" },
      { gradient: "from-green-600 via-emerald-600 to-teal-700", label: "Pesquisa de palavras-chave" },
      { gradient: "from-teal-600 via-emerald-600 to-green-700", label: "Brief de publicação completo" },
    ],
    packages: makePackages(
      219,
      4,
      ["1 artigo de até 1.000 palavras", "1 palavra-chave principal", "Estrutura H2/H3 otimizada", "Meta título e descrição"],
      ["2 artigos de até 1.500 palavras", "Cluster de 3 palavras-chave", "Links internos sugeridos", "Imagens de banco selecionadas", "Brief de publicação completo"],
      ["4 artigos premium (2.000+ palavras)", "Pesquisa de concorrência SERP", "Calendário editorial trimestral", "Atualização de artigo antigo bônus", "Consultoria de SEO técnico 1h"]
    ),
    included: [
      "Pesquisa de intenção de busca",
      "Análise das páginas que rankeiam",
      "Escrita original sem plágio (relatório incluso)",
      "Otimização de headings e densidade",
      "Sugestões de rich snippets",
      "1 rodada de ajustes inclusa",
    ],
    faq: [
      {
        question: "Os artigos passam em detectores de IA?",
        answer:
          "Meus textos são escritos manualmente com pesquisa própria, então não há esse problema. Inclusive anexo relatório de originalidade (Copyscape) em todas as entregas dos pacotes Padrão e Premium.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[2], REVIEW_POOL[6], REVIEW_POOL[10]],
  },
  {
    id: "svc-013",
    title: "Automações com IA: chatbots GPT integrados ao seu negócio",
    description:
      "Atendimento 24/7 sem aumentar sua folha de pagamento. Desenvolvo chatbots inteligentes com GPT treinados nos dados da sua empresa, integrados ao WhatsApp, Instagram, site ou sistemas internos.\n\nInclui fluxo de escalonamento para humanos, painel de conversas, métricas de resolução e treinamento da equipe. Reduza em até 70% o tempo de resposta e nunca mais perca um lead fora do horário comercial.",
    categorySlug: "ia",
    price: 1890,
    deliveryTime: 10,
    rating: 4.9,
    totalOrders: 87,
    workMode: "REMOTE",
    availability: "FREELANCE",
    createdAt: "2026-08-05",
    freelancer: {
      name: "Thiago Bandeira",
      title: "AI Engineer | OpenAI & LangChain",
      rating: 4.9,
      totalReviews: 76,
      location: "São Paulo, SP",
      memberSince: "Membro desde dezembro de 2022",
      responseTime: "Responde em cerca de 1 hora",
    },
    images: [
      { gradient: "from-violet-600 via-purple-600 to-indigo-700", label: "Chatbot respondendo no WhatsApp" },
      { gradient: "from-purple-600 via-violet-600 to-fuchsia-700", label: "Painel de conversas e métricas" },
      { gradient: "from-indigo-600 via-purple-700 to-violet-800", label: "Base de conhecimento vetorizada" },
    ],
    packages: makePackages(
      1890,
      10,
      ["Chatbot no site com GPT", "Treinado com até 20 documentos", "Handoff para humano", "Hospedagem configurada"],
      ["WhatsApp Business API integrado", "Base de conhecimento vetorial", "Painel de conversas do time", "Métricas de resolução", "Treinamento da equipe (2h)"],
      ["Multi-canal (site + WhatsApp + Instagram)", "Integração com CRM e planilhas", "Respostas proativas de recompra", "Fine-tuning personalizado", "60 dias de suporte dedicado"]
    ),
    included: [
      "Levantamento de requisitos e fluxos",
      "Preparação da base de conhecimento",
      "Desenvolvimento e testes do bot",
      "Deploy em infraestrutura cloud",
      "Documentação técnica completa",
      "Passagem de bastão detalhada",
    ],
    faq: [
      {
        question: "Quanto custa manter o chatbot rodando?",
        answer:
          "Além do valor do desenvolvimento, há custo variável de tokens da OpenAI (em média R$ 50 a R$ 300/mês dependendo do volume) e hospedagem a partir de US$ 5/mês. Faço uma estimativa precisa no diagnóstico inicial.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[7], REVIEW_POOL[11], REVIEW_POOL[3]],
  },
  {
    id: "svc-014",
    title: "Design de interface no Figma para web e mobile com design system",
    description:
      "Interfaces bonitas, usáveis e prontas para o desenvolvimento. Projeto telas completas no Figma com protótipo navegável, componentes reutilizáveis e documentação de design system que acelera o time de engenharia.\n\nProcesso centrado no usuário: pesquisa rápida, wireframes, testes de usabilidade leves e handoff organizado com specs, tokens e assets exportados. Experiência com SaaS, e-commerce e apps financeiros.",
    categorySlug: "ui-ux-design",
    price: 949,
    deliveryTime: 7,
    rating: 5.0,
    totalOrders: 203,
    workMode: "REMOTE",
    availability: "FULL_TIME",
    createdAt: "2026-07-28",
    freelancer: {
      name: "Beatriz Lima",
      title: "Product Designer | UI/UX & Design Systems",
      rating: 5.0,
      totalReviews: 189,
      location: "Florianópolis, SC",
      memberSince: "Membro desde março de 2020",
      responseTime: "Responde em cerca de 2 horas",
    },
    images: [
      { gradient: "from-rose-500 via-fuchsia-500 to-purple-600", label: "Design system com componentes" },
      { gradient: "from-fuchsia-500 via-purple-500 to-violet-600", label: "Protótipo navegável no Figma" },
      { gradient: "from-purple-500 via-rose-500 to-pink-600", label: "Handoff pronto para devs" },
    ],
    packages: makePackages(
      949,
      7,
      ["Até 4 telas desenhadas", "Protótipo clicável básico", "Componentes essenciais", "Assets exportados"],
      ["Até 10 telas", "Design system inicial (cores, tipos, componentes)", "Teste de usabilidade remoto", "Modo claro e escuro", "Handoff com specs para devs"],
      ["Telas ilimitadas", "Design system completo documentado", "Pesquisa com usuários (5 entrevistas)", "Animações e microinterações", "Acompanhamento da implementação"]
    ),
    included: [
      "Kickoff para entender produto e usuários",
      "Wireframes de baixa fidelidade",
      "Layout final em alta fidelidade",
      "Protótipo navegável compartilhado",
      "Arquivo Figma organizado e nomeado",
      "Sessão de handoff com o time de dev",
    ],
    faq: [
      {
        question: "Você também faz o desenvolvimento front-end?",
        answer:
          "Meu foco é 100% design, mas entrego o arquivo preparado para qualquer dev seguir sem gargalos: tokens, auto-layout, variantes e specs. Se quiser, indico parceiros de confiança para a implementação.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[0], REVIEW_POOL[5], REVIEW_POOL[8]],
  },
  {
    id: "svc-015",
    title: "Edição de vídeos para YouTube com legendas, B-roll e thumbnails",
    description:
      "Vídeos editados no padrão dos grandes canais brasileiros: corte dinâmico, zooms estratégicos, B-roll contextual, legendas estilizadas, sound design e thumbnail clicável de brinde.\n\nBasta enviar o material bruto pelo Drive e receber o vídeo pronto para publicar. Conheço as retenções do YouTube de verdade: ganchos nos primeiros 30 segundos e ritmo que segura o espectador até o CTA.",
    categorySlug: "edicao-video",
    price: 379,
    deliveryTime: 3,
    rating: 4.8,
    totalOrders: 456,
    workMode: "REMOTE",
    availability: "FULL_TIME",
    createdAt: "2026-08-10",
    freelancer: {
      name: "Lucas Andrade",
      title: "Editor de Vídeo | YouTube & Shorts",
      rating: 4.8,
      totalReviews: 402,
      location: "Fortaleza, CE",
      memberSince: "Membro desde setembro de 2021",
      responseTime: "Responde em cerca de 1 hora",
    },
    images: [
      { gradient: "from-red-500 via-rose-600 to-pink-600", label: "Timeline de edição no Premiere" },
      { gradient: "from-rose-500 via-red-500 to-orange-500", label: "Legendas estilizadas dinâmicas" },
      { gradient: "from-pink-500 via-rose-500 to-red-600", label: "Thumbnails com alta taxa de cliques" },
    ],
    packages: makePackages(
      379,
      3,
      ["1 vídeo de até 10 minutos", "Corte dinâmico e zooms", "Legendas automáticas revisadas", "Música de fundo licenciada"],
      ["1 vídeo de até 20 minutos", "B-roll e motion graphics", "Sound design completo", "2 thumbnails de brinde", "3 cortes para Shorts/TikTok"],
      ["2 vídeos longos + 8 Shorts", "Intro animada personalizada", "Color grading cinematográfico", "4 thumbnails com teste A/B", "Prazo prioritário de 48h"]
    ),
    included: [
      "Organização do material bruto",
      "Montagem seguindo seu roteiro",
      "Correção de cor e áudio",
      "Legendas em português revisadas",
      "Elementos gráficos e transições",
      "Exportação em 1080p (4K opcional)",
    ],
    faq: [
      {
        question: "Como envio o material gravado?",
        answer:
          "Por Google Drive, Dropbox ou WeTransfer, o que preferir. Assim que o upload terminar, confirmo o recebimento, checo a qualidade do áudio e inicio a edição, enviando uma prévia parcial para aprovação.",
      },
      ...COMMON_FAQS,
    ],
    reviews: [REVIEW_POOL[9], REVIEW_POOL[4], REVIEW_POOL[6]],
  },
];
