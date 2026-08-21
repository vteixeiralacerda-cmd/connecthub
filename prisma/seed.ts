import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  const password = await bcrypt.hash("password123", 12);

  // Create users
  const ana = await prisma.user.create({
    data: {
      email: "ana@connecthub.com",
      password,
      name: "Ana Silva",
      title: "UI/UX Designer",
      bio: "Designer apaixonada por criar experiências digitais incríveis. +8 anos de experiência em design de interfaces.",
      location: "São Paulo, SP",
      hourlyRate: 120,
      availability: "FREELANCE",
      workMode: "REMOTE",
      role: "FREELANCER",
      rating: 4.9,
      totalReviews: 47,
      totalProjects: 127,
      isOnline: true,
      isVerified: true,
      profileStrength: 95,
      onboardingCompleted: true,
    },
  });

  const carlos = await prisma.user.create({
    data: {
      email: "carlos@connecthub.com",
      password,
      name: "Carlos Souza",
      title: "Full Stack Developer",
      bio: "Desenvolvedor especializado em React, Node.js e arquiteturas escaláveis.",
      location: "Rio de Janeiro, RJ",
      hourlyRate: 150,
      availability: "FREELANCE",
      workMode: "REMOTE",
      role: "FREELANCER",
      rating: 4.8,
      totalReviews: 32,
      totalProjects: 89,
      isOnline: true,
      isVerified: true,
      profileStrength: 90,
      onboardingCompleted: true,
    },
  });

  const maria = await prisma.user.create({
    data: {
      email: "maria@connecthub.com",
      password,
      name: "Maria Costa",
      title: "Gestora de Marketing Digital",
      bio: "Estrategista de marketing digital com foco em crescimento e conversão.",
      location: "Belo Horizonte, MG",
      hourlyRate: 100,
      availability: "FREELANCE",
      workMode: "HYBRID",
      role: "CLIENT",
      rating: 4.7,
      totalReviews: 18,
      totalProjects: 15,
      isOnline: false,
      isVerified: true,
      profileStrength: 85,
      onboardingCompleted: true,
    },
  });

  const pedro = await prisma.user.create({
    data: {
      email: "pedro@connecthub.com",
      password,
      name: "Pedro Lima",
      title: "Mobile Developer",
      bio: "Desenvolvedor mobile com experiência em React Native e Flutter.",
      location: "Curitiba, PR",
      hourlyRate: 130,
      availability: "FREELANCE",
      workMode: "REMOTE",
      role: "FREELANCER",
      rating: 4.7,
      totalReviews: 25,
      totalProjects: 64,
      isOnline: true,
      isVerified: true,
      profileStrength: 88,
      onboardingCompleted: true,
    },
  });

  const juliana = await prisma.user.create({
    data: {
      email: "juliana@connecthub.com",
      password,
      name: "Juliana Ferreira",
      title: "Copywriter & Content Strategist",
      bio: "Especialista em copywriting persuasivo e estratégia de conteúdo.",
      location: "Porto Alegre, RS",
      hourlyRate: 90,
      availability: "FREELANCE",
      workMode: "REMOTE",
      role: "FREELANCER",
      rating: 4.9,
      totalReviews: 56,
      totalProjects: 42,
      isOnline: false,
      isVerified: true,
      profileStrength: 92,
      onboardingCompleted: true,
    },
  });

  // Create skills
  const skills = ["React", "TypeScript", "Node.js", "Figma", "UI Design", "UX Research", "Python", "PostgreSQL", "Next.js", "Tailwind CSS", "Flutter", "React Native", "Marketing Digital", "SEO", "Copywriting", "Gestão de Projetos"];
  const createdSkills = await Promise.all(skills.map((name) => prisma.skill.create({ data: { name } })));

  // Assign skills to users
  await prisma.userSkill.createMany({
    data: [
      { userId: ana.id, skillId: createdSkills[3].id },
      { userId: ana.id, skillId: createdSkills[4].id },
      { userId: ana.id, skillId: createdSkills[5].id },
      { userId: carlos.id, skillId: createdSkills[0].id },
      { userId: carlos.id, skillId: createdSkills[1].id },
      { userId: carlos.id, skillId: createdSkills[2].id },
      { userId: carlos.id, skillId: createdSkills[8].id },
      { userId: pedro.id, skillId: createdSkills[10].id },
      { userId: pedro.id, skillId: createdSkills[11].id },
      { userId: pedro.id, skillId: createdSkills[0].id },
    ],
  });

  // Create experiences
  await prisma.experience.createMany({
    data: [
      { userId: ana.id, company: "Nubank", title: "Senior UI Designer", location: "São Paulo", startDate: new Date("2021-03-01"), isCurrent: true, description: "Design de interfaces para o app bancário principal." },
      { userId: ana.id, company: "iFood", title: "UI Designer", location: "São Paulo", startDate: new Date("2018-06-01"), endDate: new Date("2021-02-28"), description: "Design de fluxos de pedido e restaurante." },
      { userId: carlos.id, company: "Mercado Livre", title: "Full Stack Developer", location: "Rio de Janeiro", startDate: new Date("2020-01-01"), isCurrent: true, description: "Desenvolvimento de microserviços e APIs." },
    ],
  });

  // Create education
  await prisma.education.createMany({
    data: [
      { userId: ana.id, institution: "USP", degree: "Bacharelado", field: "Design Digital", startDate: new Date("2014-03-01"), endDate: new Date("2018-12-15") },
      { userId: carlos.id, institution: "UFRJ", degree: "Bacharelado", field: "Ciência da Computação", startDate: new Date("2015-03-01"), endDate: new Date("2019-12-20") },
    ],
  });

  // Create categories
  const categories = await Promise.all([
    prisma.serviceCategory.create({ data: { name: "Desenvolvimento Web", slug: "desenvolvimento-web", icon: "Code" } }),
    prisma.serviceCategory.create({ data: { name: "Design Gráfico", slug: "design-grafico", icon: "Palette" } }),
    prisma.serviceCategory.create({ data: { name: "Marketing Digital", slug: "marketing-digital", icon: "TrendingUp" } }),
    prisma.serviceCategory.create({ data: { name: "Desenvolvimento Mobile", slug: "desenvolvimento-mobile", icon: "Smartphone" } }),
    prisma.serviceCategory.create({ data: { name: "Redação", slug: "redacao", icon: "PenTool" } }),
  ]);

  // Create services
  await prisma.service.create({
    data: {
      userId: ana.id, ownerId: ana.id, title: "Design de Interface UI/UX Profissional",
      description: "Crio interfaces modernas, intuitivas e responsivas para web e mobile. Inclui wireframes, protótipos navegáveis e design system completo.",
      categoryId: categories[1].id, price: 2500, deliveryTime: 14, revisions: 3,
      features: JSON.stringify(["Wireframes", "Protótipo navegável", "Design System", "3 revisões", "Arquivos fonte"]),
      images: JSON.stringify(["/placeholder1.jpg", "/placeholder2.jpg"]),
      rating: 4.9, totalOrders: 47, isFeatured: true,
    },
  });

  await prisma.service.create({
    data: {
      userId: carlos.id, ownerId: carlos.id, title: "Desenvolvimento de Site Institucional",
      description: "Desenvolvimento completo de site institucional com Next.js, SEO otimizado e performance excepcional.",
      categoryId: categories[0].id, price: 3500, deliveryTime: 21, revisions: 2,
      features: JSON.stringify(["Site responsivo", "SEO básico", "CMS", "Formulário de contato", "Analytics"]),
      images: JSON.stringify(["/placeholder3.jpg"]),
      rating: 4.8, totalOrders: 32, isFeatured: true,
    },
  });

  await prisma.service.create({
    data: {
      userId: juliana.id, ownerId: juliana.id, title: "Copywriting para Landing Pages",
      description: "Textos persuasivos que convertem. Copy para landing pages, LPs de lançamento e funis de vendas.",
      categoryId: categories[4].id, price: 800, deliveryTime: 7, revisions: 2,
      features: JSON.stringify(["Headline principal", "Subheadlines", "Corpo do texto", "CTA otimizado", "2 revisões"]),
      images: JSON.stringify(["/placeholder4.jpg"]),
      rating: 4.9, totalOrders: 89,
    },
  });

  // Create projects
  await prisma.project.create({
    data: {
      clientId: maria.id, title: "App de Delivery de Alimentos",
      description: "Preciso de um app mobile completo para delivery de alimentos, com dashboard administrativo e sistema de pedidos em tempo real.",
      budget: 15000, minBudget: 10000, maxBudget: 20000,
      deadline: new Date("2024-09-01"),
      skills: JSON.stringify(["React Native", "Node.js", "Firebase"]),
      workMode: "REMOTE", status: "OPEN", isPublic: true,
    },
  });

  await prisma.project.create({
    data: {
      clientId: maria.id, title: "Campanha de Marketing Digital Q3",
      description: "Estratégia completa de marketing digital para o terceiro trimestre, incluindo Google Ads e Meta Ads.",
      budget: 5000, deadline: new Date("2024-08-15"),
      skills: JSON.stringify(["Marketing Digital", "Google Ads", "Meta Ads"]),
      workMode: "REMOTE", status: "OPEN", isPublic: true,
    },
  });

  // Create a post
  await prisma.post.create({
    data: {
      userId: ana.id, content: "Acabei de finalizar um projeto incrível de redesign para um app financeiro! 🎨\n\nO desafio era criar uma experiência premium que fosse simultaneously elegante e funcional. Resultado: aumento de 35% no engajamento dos usuários.\n\n#UIDesign #UX #DesignThinking #Projeto",
      type: "ACHIEVEMENT",
    },
  });

  // Create wallet
  await prisma.wallet.create({ data: { userId: ana.id, balance: 2450, pendingBalance: 1200, totalEarned: 45000, totalSpent: 3200 } });
  await prisma.wallet.create({ data: { userId: carlos.id, balance: 5800, pendingBalance: 2300, totalEarned: 78000, totalSpent: 5600 } });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
