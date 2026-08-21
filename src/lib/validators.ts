import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
  confirmPassword: z.string(),
  role: z.enum(["FREELANCER", "CLIENT", "COMPANY"]),
}).refine((data) => data.password === data.confirmPassword, {
  message: "As senhas não coincidem",
  path: ["confirmPassword"],
});

export const onboardingSchema = z.object({
  title: z.string().min(2, "Título profissional é obrigatório"),
  bio: z.string().optional(),
  location: z.string().optional(),
  hourlyRate: z.number().min(0).optional(),
  availability: z.enum(["FULL_TIME", "PART_TIME", "FREELANCE", "NOT_AVAILABLE"]).optional(),
  workMode: z.enum(["REMOTE", "ONSITE", "HYBRID"]).optional(),
  skills: z.array(z.string()).min(1, "Selecione pelo menos uma habilidade"),
});

export const serviceSchema = z.object({
  title: z.string().min(3, "Título deve ter pelo menos 3 caracteres"),
  description: z.string().min(20, "Descrição deve ter pelo menos 20 caracteres"),
  categoryId: z.string().optional(),
  price: z.number().min(1, "Preço deve ser maior que 0"),
  deliveryTime: z.number().min(1, "Prazo deve ser pelo menos 1 dia"),
  revisions: z.number().min(0).default(1),
  features: z.array(z.string()).optional(),
});

export const projectSchema = z.object({
  title: z.string().min(3, "Título deve ter pelo menos 3 caracteres"),
  description: z.string().min(20, "Descrição deve ter pelo menos 20 caracteres"),
  categoryId: z.string().optional(),
  budget: z.number().min(0).optional(),
  minBudget: z.number().min(0).optional(),
  maxBudget: z.number().min(0).optional(),
  deadline: z.string().optional(),
  skills: z.array(z.string()).optional(),
  workMode: z.enum(["REMOTE", "ONSITE", "HYBRID"]).optional(),
  location: z.string().optional(),
});

export const proposalSchema = z.object({
  amount: z.number().min(1, "Valor deve ser maior que 0"),
  deliveryTime: z.number().min(1, "Prazo deve ser pelo menos 1 dia"),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
  portfolio: z.array(z.string()).optional(),
});

export const postSchema = z.object({
  content: z.string().min(1, "Conteúdo é obrigatório").max(5000, "Conteúdo muito longo"),
  type: z.enum(["TEXT", "IMAGE", "VIDEO", "ARTICLE", "PROJECT", "JOB", "SERVICE", "ACHIEVEMENT"]).default("TEXT"),
  media: z.array(z.string()).optional(),
});

export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  quality: z.number().min(1).max(5).optional(),
  communication: z.number().min(1).max(5).optional(),
  professionalism: z.number().min(1).max(5).optional(),
  timeliness: z.number().min(1).max(5).optional(),
  valueForMoney: z.number().min(1).max(5).optional(),
  comment: z.string().optional(),
});

export const jobSchema = z.object({
  title: z.string().min(3, "Título deve ter pelo menos 3 caracteres"),
  description: z.string().min(20, "Descrição deve ter pelo menos 20 caracteres"),
  requirements: z.string().optional(),
  salary: z.number().min(0).optional(),
  salaryType: z.enum(["HOURLY", "MONTHLY", "ANNUAL"]).optional(),
  location: z.string().optional(),
  workMode: z.enum(["REMOTE", "ONSITE", "HYBRID"]).optional(),
  seniority: z.enum(["INTERN", "JUNIOR", "MID", "SENIOR", "LEAD", "MANAGER", "DIRECTOR"]).optional(),
  skills: z.array(z.string()).optional(),
  benefits: z.string().optional(),
  applicationDeadline: z.string().optional(),
});

export const messageSchema = z.object({
  content: z.string().min(1, "Mensagem não pode estar vazia"),
  type: z.enum(["TEXT", "IMAGE", "FILE", "AUDIO"]).default("TEXT"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type OnboardingInput = z.infer<typeof onboardingSchema>;
export type ServiceInput = z.infer<typeof serviceSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type ProposalInput = z.infer<typeof proposalSchema>;
export type PostInput = z.infer<typeof postSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type JobInput = z.infer<typeof jobSchema>;
export type MessageInput = z.infer<typeof messageSchema>;
