export type JobSeniority = "INTERN" | "JUNIOR" | "MID" | "SENIOR" | "LEAD";
export type JobWorkMode = "REMOTE" | "ONSITE" | "HYBRID";
export type SalaryType = "hourly" | "monthly" | "annual";

export interface MockCompany {
  name: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  about: string;
  color: string;
}

export interface MockJob {
  id: string;
  title: string;
  company: MockCompany;
  categorySlug: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  salaryMin: number;
  salaryMax: number;
  salaryType: SalaryType;
  seniority: JobSeniority;
  workMode: JobWorkMode;
  skills: string[];
  postedDaysAgo: number;
  applicationDeadlineDaysFromNow: number;
  applicationCount: number;
}

const COMPANIES = {
  nuvempay: {
    name: "NuvemPay",
    industry: "Tecnologia Financeira (Fintech)",
    size: "201-500 funcionários",
    location: "São Paulo, SP",
    website: "nuvempay.com.br",
    about:
      "A NuvemPay é a fintech que simplifica a vida de quem vende online. Nossa plataforma de pagamentos atende mais de 40 mil lojistas em todo o Brasil, processando bilhões de reais por ano. Somos um time obcecado por produto e experiência do usuário.",
    color: "bg-brand-500",
  },
  studioNorte: {
    name: "Studio Norte",
    industry: "Design e Publicidade",
    size: "51-200 funcionários",
    location: "Curitiba, PR",
    website: "studionorte.design",
    about:
      "Somos uma agência de design premiada do sul do país. Criamos marcas, produtos digitais e experiências para clientes como grandes varejistas e startups de tecnologia. Nosso estúdio é conhecido pela cultura colaborativa e projetos desafiadores.",
    color: "bg-violet-500",
  },
  modaViva: {
    name: "Moda Viva",
    industry: "E-commerce de Moda",
    size: "501-1.000 funcionários",
    location: "Fortaleza, CE",
    website: "modaviva.com.br",
    about:
      "A Moda Viva é um dos maiores e-commerces de moda sustentável do Nordeste, com mais de 2 milhões de clientes ativos. Produzimos com algodão orgânico e temos compromisso público com a moda circular.",
    color: "bg-emerald-500",
  },
  saudeJa: {
    name: "SaúdeJá",
    industry: "Saúde Digital (Healthtech)",
    size: "201-500 funcionários",
    location: "Belo Horizonte, MG",
    website: "saudeja.com.br",
    about:
      "Conectamos pacientes a médicos em menos de 10 minutos por telemedicina. Já realizamos mais de 3 milhões de atendimentos e somos líderes em saúde digital no Brasil. Crescemos 180% ao ano.",
    color: "bg-cyan-500",
  },
  vetorDigital: {
    name: "Vetor Digital",
    industry: "Agência Digital",
    size: "11-50 funcionários",
    location: "São Paulo, SP",
    website: "vetordigital.agency",
    about:
      "Agência boutique especializada em performance digital para e-commerces de médio porte. Time enxuto, ambiente descontraído e aprendizado acelerado. Aqui você vai tocar projetos de verdade desde o primeiro dia.",
    color: "bg-amber-500",
  },
  educaMais: {
    name: "EducaMais",
    industry: "Edtech",
    size: "51-200 funcionários",
    location: "Remoto — Brasil",
    website: "educamais.com.br",
    about:
      "Nossa missão é democratizar o acesso à educação de qualidade no Brasil. Nossa plataforma de cursos preparatórios já ajudou mais de 800 mil alunos a aprovarem em concursos e vestibulares. Trabalhamos 100% remotos desde a fundação.",
    color: "bg-indigo-500",
  },
  agroVerde: {
    name: "AgroTech Campo Verde",
    industry: "Agrotech",
    size: "51-200 funcionários",
    location: "Campinas, SP",
    website: "campoverde.agr.br",
    about:
      "Usamos tecnologia para aumentar a produtividade do agronegócio brasileiro. Nossos sensores IoT e aplicativos de gestão agrícola monitoram mais de 2 milhões de hectares. Café, soja e cana-de-açúcar são nossas principais culturas atendidas.",
    color: "bg-lime-600",
  },
  logAgil: {
    name: "Logística Ágil S.A.",
    industry: "Logística e Transporte",
    size: "1.001-5.000 funcionários",
    location: "Santos, SP",
    website: "logisticaagil.com.br",
    about:
      "Um dos maiores operadores logísticos do país, com frota própria de 800 veículos e centros de distribuição em 9 estados. Estamos digitalizando toda a nossa operação com foco em rastreamento em tempo real.",
    color: "bg-sky-600",
  },
  playGames: {
    name: "PlayGames Studio",
    industry: "Games e Entretenimento",
    size: "51-200 funcionários",
    location: "São Paulo, SP",
    website: "playgames.studio",
    about:
      "Estúdio brasileiro de games casuais com mais de 50 milhões de downloads no mundo. Criamos jogos divertidos com equipes pequenas e autônomas. Temos escritório na Vila Madalena com arcade liberado o dia todo.",
    color: "bg-fuchsia-500",
  },
  dataMiner: {
    name: "DataMiner Brasil",
    industry: "Análise de Dados e BI",
    size: "51-200 funcionários",
    location: "Florianópolis, SC",
    website: "dataminerbr.com",
    about:
      "Transformamos dados em decisões para varejo e indústria. Nossa plataforma de analytics processa mais de 1 bilhão de eventos por dia. Vale do Silício brasileiro? Aqui é o Vale da Eletrônica, e estamos no centro dele.",
    color: "bg-rose-500",
  },
  verdeBio: {
    name: "VerdeBio Cosméticos",
    industry: "Beleza e Cuidados Pessoais",
    size: "51-200 funcionários",
    location: "Recife, PE",
    website: "verdebio.com.br",
    about:
      "Cosméticos naturais nordestinos com ingredientes da flora brasileira. Vendemos D2C pelo nosso site e marketplaces, com crescimento de 300% nos últimos dois anos. Marca B Corp certificada.",
    color: "bg-teal-500",
  },
} as const;

export const MOCK_JOBS: MockJob[] = [
  {
    id: "job-001",
    title: "Desenvolvedor(a) Front-end React Pleno",
    company: COMPANIES.nuvempay,
    categorySlug: "tecnologia",
    description:
      "Como pessoa desenvolvedora front-end plena no time de Pagamentos, você será responsável por evoluir o checkout que processa milhões de transações por mês. Trabalhamos com React, Next.js e TypeScript em uma arquitetura de micro-frontends. Você vai participar das decisões técnicas, fazer code review com o time e ter impacto direto nas taxas de conversão dos nossos lojistas.",
    responsibilities: [
      "Desenvolver e manter interfaces do checkout e dashboard do lojista",
      "Colaborar com designers e PMs na definição de novas funcionalidades",
      "Garantir acessibilidade (WCAG) e performance das aplicações",
      "Escrever testes automatizados e participar de code reviews",
    ],
    requirements: [
      "3+ anos de experiência com React e TypeScript",
      "Experiência com Next.js e gerenciamento de estado (Zustand, Redux ou similar)",
      "Conhecimento sólido de CSS moderno (Tailwind, CSS Modules)",
      "Vivência com testes automatizados (Jest, Testing Library, Cypress)",
      "Inglês técnico para leitura e escrita",
    ],
    benefits: [
      "Salário compatível com o mercado + bônus semestral",
      "Auxílio home office de R$ 300/mês",
      "Plano de saúde e odontológico SulAmérica",
      "Day off no aniversário",
      "Orçamento anual de R$ 2.500 para cursos e eventos",
    ],
    salaryMin: 9000,
    salaryMax: 14000,
    salaryType: "monthly",
    seniority: "MID",
    workMode: "REMOTE",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Testes Automatizados"],
    postedDaysAgo: 2,
    applicationDeadlineDaysFromNow: 26,
    applicationCount: 47,
  },
  {
    id: "job-002",
    title: "Designer de Produto Sênior",
    company: COMPANIES.studioNorte,
    categorySlug: "design",
    description:
      "Buscamos uma pessoa designer sênior para liderar projetos de produto digital para grandes contas da agência. Você vai conduzir discovery, workshops com stakeholders, prototipagem de alta fidelidade no Figma e validar soluções junto aos usuários finais. Terá autonomia total sobre suas entregas e apoio de um designer júnior para execução.",
    responsibilities: [
      "Liderar o processo de design de ponta a ponta em projetos de clientes",
      "Facilitar workshops de discovery e alinhamento com stakeholders",
      "Criar protótipos navegáveis e especificações para desenvolvimento",
      "Mentorar designers júniores do estúdio",
    ],
    requirements: [
      "5+ anos de experiência em design de produto digital",
      "Portfólio consolidado com cases de apps e plataformas web",
      "Domínio avançado de Figma e sistemas de design",
      "Experiência com pesquisa com usuários e testes de usabilidade",
      "Excelente comunicação para apresentar conceitos a clientes",
    ],
    benefits: [
      "Modelo híbrido flexível (2x na semana no estúdio)",
      "Plano de saúde Unimed nacional",
      "MacBook Pro e monitor no home office",
      "Horário flexível com núcleo de 10h às 16h",
      "Participação nos lucros anuais",
    ],
    salaryMin: 11000,
    salaryMax: 16000,
    salaryType: "monthly",
    seniority: "SENIOR",
    workMode: "HYBRID",
    skills: ["Figma", "UX Design", "UI Design", "Design System", "UX Research"],
    postedDaysAgo: 4,
    applicationDeadlineDaysFromNow: 24,
    applicationCount: 33,
  },
  {
    id: "job-003",
    title: "Analista de Marketing Digital Júnior",
    company: COMPANIES.modaViva,
    categorySlug: "marketing",
    description:
      "Quer começar sua carreira em marketing digital em um e-commerce que cresce 100% ao ano? Como analista júnior do time de Aquisição, você vai apoiar a gestão de campanhas de Meta Ads e Google Ads, analisar métricas de performance, criar relatórios semanais e aprender com especialistas sêniores do mercado fashion tech.",
    responsibilities: [
      "Apoiar a criação e otimização de campanhas de mídia paga",
      "Monitorar KPIs diários (ROAS, CPA, CTR) e reportar ao time",
      "Produzir relatórios de performance semanais e mensais",
      "Colaborar com o time criativo em testes A/B de anúncios",
    ],
    requirements: [
      "Formação em Marketing, Publicidade ou áreas afins (concluída ou cursando)",
      "Conhecimento básico de Meta Ads e/ou Google Ads",
      "Perfil analítico e domínio de Excel ou Google Sheets",
      "Vontade de aprender e crescer em ambiente acelerado",
    ],
    benefits: [
      "Plano de carreira estruturado com promoção em 12-18 meses",
      "VR de R$ 600/mês + VT",
      "Ginástica laboral e academia na empresa",
      "Desconto de 40% em produtos",
      "Programa de mentoria interna",
    ],
    salaryMin: 2500,
    salaryMax: 3500,
    salaryType: "monthly",
    seniority: "JUNIOR",
    workMode: "ONSITE",
    skills: ["Meta Ads", "Google Ads", "Google Analytics", "Excel", "Marketing Digital"],
    postedDaysAgo: 1,
    applicationDeadlineDaysFromNow: 29,
    applicationCount: 89,
  },
  {
    id: "job-004",
    title: "Engenheiro(a) de Software Back-end Sênior",
    company: COMPANIES.saudeJa,
    categorySlug: "tecnologia",
    description:
      "Você vai liderar tecnicamente a evolução da nossa plataforma de telemedicina que realiza milhares de consultas por dia. Arquitetura baseada em microsserviços Node.js e Python na AWS, com filas Kafka e bancos PostgreSQL e DynamoDB. Buscamos alguém que goste de problemas de escala, confiabilidade e baixa latência — cada segundo conta quando a saúde está em jogo.",
    responsibilities: [
      "Projetar e implementar microsserviços críticos da plataforma",
      "Definir arquitetura junto ao capítulo de engenharia",
      "Reduzir latência e garantir disponibilidade 99,9% dos serviços",
      "Mentorar engenheiros plenos e juniores do squad",
    ],
    requirements: [
      "6+ anos de experiência com Node.js e/ou Python",
      "Experiência com arquitetura de microsserviços e mensageria (Kafka, RabbitMQ)",
      "Banco de dados relacionais e NoSQL em produção",
      "AWS (ECS, Lambda, RDS, SQS) e infraestrutura como código",
      "Observabilidade: Datadog, Grafana ou similares",
    ],
    benefits: [
      "Trabalho 100% remoto dentro do Brasil",
      "Salário top de mercado + RSU simulada",
      "Flexibilidade total de horário",
      "Auxílio creche para filhos até 5 anos",
      "Curso de inglês corporativo gratuito",
    ],
    salaryMin: 18000,
    salaryMax: 26000,
    salaryType: "monthly",
    seniority: "SENIOR",
    workMode: "REMOTE",
    skills: ["Node.js", "Python", "AWS", "Kafka", "PostgreSQL", "Microserviços"],
    postedDaysAgo: 6,
    applicationDeadlineDaysFromNow: 22,
    applicationCount: 58,
  },
  {
    id: "job-005",
    title: "Estagiário(a) de Desenvolvimento Web",
    company: COMPANIES.vetorDigital,
    categorySlug: "tecnologia",
    description:
      "Primeira vaga de estágio da Vetor Digital! Você vai trabalhar lado a lado com desenvolvedores seniores construindo sites e landing pages de alta conversão para nossos clientes de e-commerce. Stack moderna: HTML, CSS, JavaScript e WordPress headless. Oferecemos trilha de aprendizado estruturada e possibilidade efetivação em 12 meses.",
    responsibilities: [
      "Desenvolver páginas e componentes front-end sob supervisão",
      "Aprender e aplicar boas práticas de HTML, CSS e JavaScript",
      "Apoiar na manutenção de sites de clientes da agência",
      "Participar de dailies e rituais ágeis do time",
    ],
    requirements: [
      "Estar cursando superior em TI ou áreas afins",
      "Noções de HTML, CSS e JavaScript",
      "Inglês básico para leitura de documentação",
      "Proatividade e vontade genuína de aprender",
    ],
    benefits: [
      "Bolsa-auxílio + auxílio transporte",
      "Mentoria individual semanal",
      "Horário flexível para conciliar com a faculdade",
      "Snacks e café ilimitados no escritório",
      "Efetivação após 12 meses de excelente desempenho",
    ],
    salaryMin: 1400,
    salaryMax: 2000,
    salaryType: "monthly",
    seniority: "INTERN",
    workMode: "HYBRID",
    skills: ["HTML", "CSS", "JavaScript", "Git", "WordPress"],
    postedDaysAgo: 3,
    applicationDeadlineDaysFromNow: 18,
    applicationCount: 124,
  },
  {
    id: "job-006",
    title: "Gerente de Produto (Product Manager)",
    company: COMPANIES.educaMais,
    categorySlug: "produto",
    description:
      "Será o(a) dono(a) do produto de assinaturas da maior plataforma de preparação para concursos do Brasil. Seu desafio: aumentar a retenção de alunos pagantes através de melhorias contínuas na jornada de estudo. Você vai definir roadmap com base em dados, entrevistas com alunos e experimentos A/B constantes.",
    responsibilities: [
      "Definir e priorizar o roadmap do produto de assinaturas",
      "Conduzir entrevistas com usuários e análise de dados de comportamento",
      "Escrever PRDs e especificações claras para o time de engenharia",
      "Acompanhar métricas de retenção, churn e LTV",
    ],
    requirements: [
      "4+ anos como Product Manager em produtos digitais B2C",
      "Experiência com growth, retenção e experimentação A/B",
      "Fluência em ferramentas de analytics (Amplitude, Mixpanel ou GA4)",
      "Excelente comunicação escrita e verbal",
    ],
    benefits: [
      "100% remoto com retreats trimestrais presenciais",
      "Plano de saúde e odontológico Bradesco Top",
      "Stock options",
      "Licença parental estendida de 6 meses",
      "Auxílio educação de R$ 3.000/ano",
    ],
    salaryMin: 15000,
    salaryMax: 22000,
    salaryType: "monthly",
    seniority: "LEAD",
    workMode: "REMOTE",
    skills: ["Gestão de Produto", "Analytics", "A/B Testing", "Roadmap", "Metodologias Ágeis"],
    postedDaysAgo: 8,
    applicationDeadlineDaysFromNow: 20,
    applicationCount: 41,
  },
  {
    id: "job-007",
    title: "Desenvolvedor(a) Mobile Flutter Pleno",
    company: COMPANIES.agroVerde,
    categorySlug: "tecnologia",
    description:
      "Desenvolva o app usado por agrônomos em campo para monitorar lavouras em tempo real: mapas offline, câmera com detecção de pragas por IA e sincronização em áreas sem sinal. Desafios técnicos únicos na interseção entre mobile, IoT e machine learning. Nossos usuários dependem do app todos os dias sob sol de 35°C — performance e bateria são sagrados.",
    responsibilities: [
      "Evoluir o app Flutter usado por milhares de agrônomos",
      "Implementar funcionalidades de mapa offline e sincronização",
      "Integrar APIs internas de sensores IoT e visão computacional",
      "Otimizar consumo de bateria e performance em dispositivos antigos",
    ],
    requirements: [
      "3+ anos desenvolvendo apps mobile com Flutter/Dart",
      "Publicação de apps nas lojas Apple App Store e Google Play",
      "Integração com APIs REST e WebSockets",
      "Diferencial: experiência com Google Maps SDK e SQLite local",
    ],
    benefits: [
      "Híbrido em Campinas (3x presencial opcional)",
      "Plano de saúde Amil + seguro de vida",
      "Pickup truck disponível para visitas técnicas ao campo",
      "Frutas frescas todas as semanas",
      "PLR semestral",
    ],
    salaryMin: 10000,
    salaryMax: 15000,
    salaryType: "monthly",
    seniority: "MID",
    workMode: "HYBRID",
    skills: ["Flutter", "Dart", "REST APIs", "SQLite", "Git"],
    postedDaysAgo: 5,
    applicationDeadlineDaysFromNow: 25,
    applicationCount: 27,
  },
  {
    id: "job-008",
    title: "DevOps Engineer Sênior",
    company: COMPANIES.logAgil,
    categorySlug: "tecnologia",
    description:
      "Lidere a transformação DevOps de uma operação logística gigante: 800 veículos rastreados enviando telemetria a cada 30 segundos, pipelines legados migrando para Kubernetes e cultura de SRE sendo implantada agora. Você terá carta branca para modernizar infraestrutura e influenciar decisões arquiteturais em nível executivo.",
    responsibilities: [
      "Gerenciar clusters EKS e infraestrutura AWS multi-região",
      "Automatizar pipelines CI/CD (GitHub Actions + ArgoCD)",
      "Implementar observabilidade completa (Prometheus, Grafana, Loki)",
      "Reduzir custos de cloud com FinOps",
    ],
    requirements: [
      "5+ anos em DevOps/SRE/Infraestrutura",
      "Kubernetes em produção em larga escala",
      "Terraform e GitOps no dia a dia",
      "Experiência com migração de sistemas legados",
      "Certificação AWS (desejável)",
    ],
    benefits: [
      "Híbrido em Santos (2x/semana) ou remoto negociável",
      "Salário + bônus anual de até 2 salários",
      "Previdência privada com match de 100%",
      "Reembolso de certificações AWS, GCP e CKA",
      "Estacionamento ou VT fretado",
    ],
    salaryMin: 20000,
    salaryMax: 28000,
    salaryType: "monthly",
    seniority: "SENIOR",
    workMode: "HYBRID",
    skills: ["Kubernetes", "AWS", "Terraform", "CI/CD", "Prometheus", "Docker"],
    postedDaysAgo: 7,
    applicationDeadlineDaysFromNow: 21,
    applicationCount: 19,
  },
  {
    id: "job-009",
    title: "UX Writer Pleno",
    company: COMPANIES.playGames,
    categorySlug: "design",
    description:
      "Sim, games precisam de UX writer! Você vai criar microcopy dos nossos jogos casuais: tutoriais, notificações push, telas de compra e mensagens de sistema. O desafio é escrever textos divertidos e claros que convertem e retêm jogadores no Brasil e em mercados de língua espanhola. Trabalho direto com game designers e product managers.",
    responsibilities: [
      "Escrever microcopy de interfaces, onboarding e notificações",
      "Adaptar textos para testes A/B de conversão",
      "Manter o guia de voz e tom da marca nos jogos",
      "Localizar conteúdo para o mercado hispânico com o time de i18n",
    ],
    requirements: [
      "3+ anos com UX writing, content design ou redação digital",
      "Portfólio com trabalhos para produtos digitais",
      "Conhecimento de princípios de UX e writing para conversão",
      "Espanhol intermediário (diferencial forte)",
    ],
    benefits: [
      "Escritório na Vila Madalena com arcade e fliperama",
      "Híbrido flexível (quantas vezes quiser na semana)",
      "Plano de saúde e odontológico",
      "Console e jogos emprestados para o casa",
      "Game jam interna 2x por ano",
    ],
    salaryMin: 7000,
    salaryMax: 10000,
    salaryType: "monthly",
    seniority: "MID",
    workMode: "HYBRID",
    skills: ["UX Writing", "Copywriting", "Figma", "Localização", "Testes A/B"],
    postedDaysAgo: 9,
    applicationDeadlineDaysFromNow: 19,
    applicationCount: 36,
  },
  {
    id: "job-010",
    title: "Cientista de Dados Sênior",
    company: COMPANIES.dataMiner,
    categorySlug: "dados",
    description:
      "Lidere projetos de machine learning para nossos clientes de varejo: previsão de demanda, recomendação de produtos e precificação dinâmica. Você vai do problema de negócio à produção, trabalhando com times de engenharia de dados que já têm pipelines maduros. Modelos em produção impactam decisões de bilhões de reais em estoque.",
    responsibilities: [
      "Desenvolver modelos de ML end-to-end (do briefing à produção)",
      "Previsão de séries temporais para varejo e indústria",
      "Sistemas de recomendação e otimização de preços",
      "Apresentar resultados técnicos para executivos clientes",
    ],
    requirements: [
      "5+ anos em ciência de dados com modelos em produção",
      "Python avançado (scikit-learn, XGBoost, PyTorch)",
      "SQL avançado e conhecimento de data warehouses (BigQuery, Snowflake)",
      "MLOps: MLflow, feature stores e monitoramento de modelos",
      "Mestrado em estatística, computação ou afins (desejável)",
    ],
    benefits: [
      "Híbrido em Florianópolis (perto da praia!)",
      "Plano de saúde premium sem coparticipação",
      "Conferências internacionais 1x por ano (DSLP, QCon)",
      "Horário flexível e async first",
      "Acesso a cluster GPU para experimentos",
    ],
    salaryMin: 16000,
    salaryMax: 24000,
    salaryType: "monthly",
    seniority: "SENIOR",
    workMode: "HYBRID",
    skills: ["Python", "Machine Learning", "SQL", "BigQuery", "PyTorch", "MLOps"],
    postedDaysAgo: 10,
    applicationDeadlineDaysFromNow: 28,
    applicationCount: 22,
  },
  {
    id: "job-011",
    title: "Social Media Júnior",
    company: COMPANIES.verdeBio,
    categorySlug: "marketing",
    description:
      "Seja a voz da VerdeBio nas redes! Vamos produzir conteúdo diário para Instagram e TikTok mostrando os bastidores da nossa fábrica de cosméticos naturais no Recife. Você vai planejar pautas, gravar e editar vídeos curtos, responder comentários e acompanhar tendências. Adoramos quem tem repertório de internet e criatividade de sobra.",
    responsibilities: [
      "Planejar e produzir conteúdo para Instagram e TikTok",
      "Gravar e editar Reels e TikToks (capCut ou similar)",
      "Gerenciar comunidade: responder DMs e comentários",
      "Reportar métricas de crescimento e engajamento semanalmente",
    ],
    requirements: [
      "Experiência prévia com gestão de redes sociais (portfólio ou perfil próprio conta!)",
      "Edição de vídeo vertical mobile-first",
      "Redação impecável e conhecimento de trends",
      "Paixão por sustentabilidade e beleza natural",
    ],
    benefits: [
      "Kit completo de produtos VerdeBio todo mês",
      "Horário flexível com banco de horas",
      "Dia remoto por semana",
      "Plano de saúde Unimed",
      "Treinamentos com creators convidados",
    ],
    salaryMin: 2200,
    salaryMax: 3200,
    salaryType: "monthly",
    seniority: "JUNIOR",
    workMode: "ONSITE",
    skills: ["Instagram", "TikTok", "CapCut", "Copywriting", "Community Management"],
    postedDaysAgo: 2,
    applicationDeadlineDaysFromNow: 27,
    applicationCount: 76,
  },
  {
    id: "job-012",
    title: "Tech Lead Full-Stack",
    company: COMPANIES.educaMais,
    categorySlug: "tecnologia",
    description:
      "Lidere o squad de Experiência do Aluno: 4 devs full-stack construindo a plataforma de estudos que serve 800 mil usuários. Stack: Next.js, NestJS, PostgreSQL e Redis na GCP. Como tech lead, você vai codar 50% do tempo, fazer decisões arquiteturais, cuidar da qualidade técnica e desenvolver as pessoas do time.",
    responsibilities: [
      "Liderar tecnicamente o squad de Experiência do Aluno",
      "Definir arquitetura e padrões de código do time",
      "Codar features críticas e fazer code reviews",
      "Realizar 1:1s e planos de desenvolvimento com os devs",
    ],
    requirements: [
      "6+ anos de experiência full-stack (Node.js + React)",
      "Experiência anterior liderando times de 3+ desenvolvedores",
      "Arquitetura de aplicações escaláveis e boas práticas de API",
      "GCP ou AWS em produção",
    ],
    benefits: [
      "100% remoto",
      "Salário líder de mercado + bônus por OKRs",
      "Orçamento ilimitado para livros técnicos",
      "Home office completo (cadeira Ergonômica + setup)",
      "Sextou às sextas: afternoon off quinzenal",
    ],
    salaryMin: 22000,
    salaryMax: 30000,
    salaryType: "monthly",
    seniority: "LEAD",
    workMode: "REMOTE",
    skills: ["Node.js", "React", "Next.js", "PostgreSQL", "GCP", "Liderança"],
    postedDaysAgo: 12,
    applicationDeadlineDaysFromNow: 16,
    applicationCount: 15,
  },
];

export const JOB_CATEGORIES = [
  { name: "Tecnologia", slug: "tecnologia" },
  { name: "Design", slug: "design" },
  { name: "Marketing", slug: "marketing" },
  { name: "Produto", slug: "produto" },
  { name: "Dados", slug: "dados" },
] as const;

export function getJobById(id: string): MockJob | undefined {
  return MOCK_JOBS.find((job) => job.id === id);
}

export function getSimilarJobs(job: MockJob, count = 3): MockJob[] {
  const sameCategory = MOCK_JOBS.filter(
    (j) => j.id !== job.id && j.categorySlug === job.categorySlug
  );
  const others = MOCK_JOBS.filter(
    (j) => j.id !== job.id && j.categorySlug !== job.categorySlug
  );
  return [...sameCategory, ...others].slice(0, count);
}
