import type { UserSkill as PrismaUserSkill, Experience as PrismaExperience, Education as PrismaEducation, Certification as PrismaCertification, Language as PrismaLanguage, Service as PrismaService, ServicePackage as PrismaServicePackage, ServiceCategory as PrismaServiceCategory, Review as PrismaReview, Proposal as PrismaProposal, ProjectMilestone as PrismaProjectMilestone, Comment as PrismaComment, PostLike as PrismaPostLike, PostSave as PrismaPostSave, ConversationParticipant as PrismaConversationParticipant, Portfolio as PrismaPortfolio } from "@prisma/client";

export type { Skill, Experience, Education, Certification, Language, UserSkill, UserLanguage, Service, ServicePackage, ServiceCategory, Order, Project, ProjectMilestone, ProjectFile, Proposal, Post, Comment, PostLike, PostSave, Connection, Message, Conversation, ConversationParticipant, Notification, Review, Job, JobApplication, Company, Community, CommunityMember, Event, EventAttendee, Portfolio, Wallet, Transaction, Report, Follow, PageView } from "@prisma/client";

export interface UserWithProfile {
  id: string;
  email: string;
  password: string;
  name: string;
  avatar?: string | null;
  coverImage?: string | null;
  bio?: string | null;
  title?: string | null;
  location?: string | null;
  phone?: string | null;
  website?: string | null;
  hourlyRate?: number | null;
  availability?: "FULL_TIME" | "PART_TIME" | "FREELANCE" | "NOT_AVAILABLE" | null;
  workMode?: "REMOTE" | "ONSITE" | "HYBRID" | null;
  role: "FREELANCER" | "CLIENT" | "COMPANY" | "ADMIN";
  rating: number;
  totalReviews: number;
  totalProjects: number;
  isOnline: boolean;
  isVerified: boolean;
  profileStrength: number;
  onboardingCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
  skills?: PrismaUserSkill[];
  experiences?: PrismaExperience[];
  educations?: PrismaEducation[];
  certifications?: PrismaCertification[];
  languages?: PrismaLanguage[];
  services?: PrismaService[];
  portfolios?: PrismaPortfolio[];
  _count?: {
    followers?: number;
    following?: number;
    services?: number;
    posts?: number;
  };
}

export type User = UserWithProfile;

export interface ServiceWithDetails {
  id: string;
  userId: string;
  ownerId: string;
  title: string;
  description: string;
  categoryId?: string | null;
  price: number;
  deliveryTime: number;
  revisions: number;
  features: string;
  images: string;
  video?: string | null;
  rating: number;
  totalOrders: number;
  isActive: boolean;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
  user?: UserWithProfile;
  category?: PrismaServiceCategory;
  packages?: PrismaServicePackage[];
  reviews?: PrismaReview[];
  _count?: {
    orders?: number;
  };
}

export interface ProjectWithDetails {
  id: string;
  clientId: string;
  freelancerId?: string | null;
  title: string;
  description: string;
  categoryId?: string | null;
  budget?: number | null;
  minBudget?: number | null;
  maxBudget?: number | null;
  deadline?: Date | null;
  status: "OPEN" | "IN_PROGRESS" | "REVIEW" | "COMPLETED" | "CANCELLED" | "DISPUTED";
  skills: string;
  workMode?: "REMOTE" | "ONSITE" | "HYBRID" | null;
  location?: string | null;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
  client?: UserWithProfile;
  freelancer?: UserWithProfile;
  proposals?: PrismaProposal[];
  milestones?: PrismaProjectMilestone[];
  _count?: {
    proposals?: number;
  };
}

export interface PostWithDetails {
  id: string;
  userId: string;
  content: string;
  type: "TEXT" | "IMAGE" | "VIDEO" | "ARTICLE" | "PROJECT" | "JOB" | "SERVICE" | "ACHIEVEMENT";
  media: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  savesCount: number;
  createdAt: Date;
  updatedAt: Date;
  user?: UserWithProfile;
  comments?: PrismaComment[];
  postLikes?: PrismaPostLike[];
  postSaves?: PrismaPostSave[];
}

export interface MessageWithSender {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  type: "TEXT" | "IMAGE" | "FILE" | "AUDIO" | "SYSTEM";
  isRead: boolean;
  readAt?: Date | null;
  createdAt: Date;
  sender?: UserWithProfile;
}

export interface ConversationWithDetails {
  id: string;
  type: "DIRECT" | "GROUP" | "PROJECT";
  title?: string | null;
  createdAt: Date;
  updatedAt: Date;
  participants?: (PrismaConversationParticipant & { user?: UserWithProfile })[];
  messages?: MessageWithSender[];
  lastMessage?: MessageWithSender;
}

export interface DashboardStats {
  earnings?: number;
  activeProjects?: number;
  pendingProposals?: number;
  profileViews?: number;
  serviceClicks?: number;
  rating?: number;
  unreadMessages?: number;
  recommendedOpportunities?: number;
}

export interface SearchFilters {
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  location?: string;
  workMode?: string;
  availability?: string;
  skills?: string[];
  sort?: "newest" | "price_low" | "price_high" | "rating" | "popular";
  page?: number;
  limit?: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
