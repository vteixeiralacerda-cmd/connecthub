export const APP_NAME = "ConnectHub";
export const APP_DESCRIPTION = "O lugar onde profissionais encontram oportunidades e oportunidades encontram profissionais.";
export const APP_URL = process.env.NEXTAUTH_URL || "http://localhost:3000";

export const SERVICE_CATEGORIES = [
  { name: "Design Gráfico", slug: "design-grafico", icon: "Palette" },
  { name: "Desenvolvimento Web", slug: "desenvolvimento-web", icon: "Code" },
  { name: "Desenvolvimento Mobile", slug: "desenvolvimento-mobile", icon: "Smartphone" },
  { name: "Marketing Digital", slug: "marketing-digital", icon: "TrendingUp" },
  { name: "Redes Sociais", slug: "redes-sociais", icon: "Share2" },
  { name: "Copywriting", slug: "copywriting", icon: "PenTool" },
  { name: "Fotografia", slug: "fotografia", icon: "Camera" },
  { name: "Vídeo e Animação", slug: "video-animacao", icon: "Video" },
  { name: "Áudio e Música", slug: "audio-musica", icon: "Music" },
  { name: "Tradução", slug: "traducao", icon: "Languages" },
  { name: "Consultoria", slug: "consultoria", icon: "Briefcase" },
  { name: "Redação e Conteúdo", slug: "redacao-conteudo", icon: "FileText" },
  { name: "SEO", slug: "seo", icon: "Search" },
  { name: "Inteligência Artificial", slug: "ia", icon: "Brain" },
  { name: "UI/UX Design", slug: "ui-ux-design", icon: "Layout" },
  { name: "Edição de Vídeo", slug: "edicao-video", icon: "Film" },
  { name: "Modelagem 3D", slug: "modelagem-3d", icon: "Box" },
  { name: "Contabilidade", slug: "contabilidade", icon: "Calculator" },
  { name: "Jurídico", slug: "juridico", icon: "Scale" },
  { name: "Outros", slug: "outros", icon: "MoreHorizontal" },
] as const;

export const AVAILABILITY_OPTIONS = [
  { value: "FULL_TIME", label: "Tempo integral" },
  { value: "PART_TIME", label: "Meio período" },
  { value: "FREELANCE", label: "Freelancer" },
  { value: "NOT_AVAILABLE", label: "Indisponível" },
] as const;

export const WORK_MODE_OPTIONS = [
  { value: "REMOTE", label: "Remoto" },
  { value: "ONSITE", label: "Presencial" },
  { value: "HYBRID", label: "Híbrido" },
] as const;

export const SENIORITY_OPTIONS = [
  { value: "INTERN", label: "Estagiário" },
  { value: "JUNIOR", label: "Júnior" },
  { value: "MID", label: "Pleno" },
  { value: "SENIOR", label: "Sênior" },
  { value: "LEAD", label: "Líder" },
  { value: "MANAGER", label: "Gerente" },
  { value: "DIRECTOR", label: "Diretor" },
] as const;

export const SKILL_SUGGESTIONS = [
  "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Python", "Java",
  "C#", "PHP", "Laravel", "Django", "Flask", "Ruby on Rails", "Go", "Rust",
  "Swift", "Kotlin", "Flutter", "React Native", "Angular", "Vue.js", "Svelte",
  "HTML", "CSS", "Tailwind CSS", "SASS", "Bootstrap",
  "PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Supabase",
  "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "CI/CD",
  "Figma", "Adobe Photoshop", "Adobe Illustrator", "Adobe Premiere",
  "After Effects", "Blender", "Sketch",
  "SEO", "Google Ads", "Facebook Ads", "Marketing Digital",
  "Copywriting", "Content Marketing", "Email Marketing",
  "UI Design", "UX Design", "UX Research",
  "Gestão de Projetos", "Agile", "Scrum", "Kanban",
  "Comunicação", "Liderança", "Trabalho em Equipe",
  "Inglês", "Espanhol", "Francês", "Alemão", "Chinês",
] as const;

export const NAVIGATION_ITEMS = [
  { label: "Feed", href: "/feed", icon: "Home" },
  { label: "Rede", href: "/network", icon: "Users" },
  { label: "Serviços", href: "/services", icon: "Briefcase" },
  { label: "Projetos", href: "/projects", icon: "FolderOpen" },
  { label: "Vagas", href: "/jobs", icon: "MapPin" },
] as const;

export const POST_REACTIONS = ["👍", "❤️", "🎉", "🤔", "👏", "💡"] as const;
