"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  FileText,
  FolderKanban,
  MessageSquare,
  Plus,
  Send,
  Star,
  Target,
  UserPlus,
  Wallet,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn, formatCurrency } from "@/lib/utils";
import { useAuthStore } from "@/stores";

type Period = "semana" | "mes" | "trimestre";

interface StatItem {
  label: string;
  value: string;
  trendUp: boolean;
  trendText: string;
  icon: typeof Wallet;
  iconBg: string;
}

const PERIOD_OPTIONS: { id: Period; label: string }[] = [
  { id: "semana", label: "Semana" },
  { id: "mes", label: "Mês" },
  { id: "trimestre", label: "Trimestre" },
];

const STATS_BY_PERIOD: Record<Period, { earningsLabel: string; stats: StatItem[] }> = {
  semana: {
    earningsLabel: "Ganhos na semana",
    stats: [
      { label: "Ganhos na semana", value: formatCurrency(1180), trendUp: true, trendText: "+8,2%", icon: Wallet, iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
      { label: "Projetos ativos", value: "3", trendUp: true, trendText: "+1", icon: FolderKanban, iconBg: "bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400" },
      { label: "Propostas pendentes", value: "7", trendUp: false, trendText: "-2", icon: FileText, iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" },
      { label: "Avaliação", value: "4.8", trendUp: true, trendText: "+0.2", icon: Star, iconBg: "bg-accent-100 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400" },
    ],
  },
  mes: {
    earningsLabel: "Ganhos do mês",
    stats: [
      { label: "Ganhos do mês", value: formatCurrency(4250), trendUp: true, trendText: "+12,5%", icon: Wallet, iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
      { label: "Projetos ativos", value: "3", trendUp: true, trendText: "+1", icon: FolderKanban, iconBg: "bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400" },
      { label: "Propostas pendentes", value: "7", trendUp: false, trendText: "-2", icon: FileText, iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" },
      { label: "Avaliação", value: "4.8", trendUp: true, trendText: "+0.2", icon: Star, iconBg: "bg-accent-100 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400" },
    ],
  },
  trimestre: {
    earningsLabel: "Ganhos no trimestre",
    stats: [
      { label: "Ganhos no trimestre", value: formatCurrency(11900), trendUp: true, trendText: "+15,1%", icon: Wallet, iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
      { label: "Projetos ativos", value: "3", trendUp: true, trendText: "+1", icon: FolderKanban, iconBg: "bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400" },
      { label: "Propostas pendentes", value: "7", trendUp: false, trendText: "-2", icon: FileText, iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" },
      { label: "Avaliação", value: "4.8", trendUp: true, trendText: "+0.2", icon: Star, iconBg: "bg-accent-100 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400" },
    ],
  },
};

interface ActivityItem {
  id: string;
  type: "payment" | "view" | "message" | "milestone" | "follower";
  actor?: string;
  text: string;
  detail: string;
  timeAgo: string;
}

const RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: "a1",
    type: "payment",
    text: "Pagamento recebido",
    detail: `${formatCurrency(1200)} referente ao projeto "Redesign de E-commerce"`,
    timeAgo: "há 2h",
  },
  {
    id: "a2",
    type: "view",
    actor: "Mariana Costa",
    text: "visualizou sua proposta",
    detail: '"Aplicativo de Delivery" foi vista pela cliente',
    timeAgo: "há 4h",
  },
  {
    id: "a3",
    type: "message",
    actor: "Carlos Mendes",
    text: "enviou uma mensagem",
    detail: '"Perfeito! Pode enviar o deploy hoje ainda?"',
    timeAgo: "há 6h",
  },
  {
    id: "a4",
    type: "milestone",
    text: "Marco concluído",
    detail: '"Landing Page para SaaS" atingiu 85% de conclusão',
    timeAgo: "ontem",
  },
  {
    id: "a5",
    type: "follower",
    actor: "Fernanda Lima",
    text: "começou a seguir você",
    detail: "Sua rede cresceu para 512 conexões",
    timeAgo: "ontem",
  },
];

const QUICK_ACTIONS = [
  { label: "Criar serviço", description: "Ofereça um novo trabalho", href: "/services/create", icon: Plus },
  { label: "Publicar projeto", description: "Encontre talentos ideais", href: "/projects/create", icon: Send },
  { label: "Ver propostas", description: "Acompanhe suas propostas", href: "/projects", icon: FileText },
];

const ACTIVITY_ICONS = {
  payment: { icon: Wallet, className: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
  view: { icon: Eye, className: "bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400" },
  message: { icon: MessageSquare, className: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400" },
  milestone: { icon: CheckCircle2, className: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400" },
  follower: { icon: UserPlus, className: "bg-accent-100 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400" },
};

export default function DashboardPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const [period, setPeriod] = useState<Period>("mes");

  const firstName = user?.name?.split(" ")[0] ?? "Profissional";
  const { earningsLabel, stats } = STATS_BY_PERIOD[period];

  useEffect(() => {
    if (!user) return;
    if (user.role === "CLIENT") {
      router.replace("/dashboard/client");
    } else if (user.role === "COMPANY") {
      router.replace("/dashboard/company");
    }
  }, [user, router]);

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">
              Bem-vindo de volta, {firstName}!
            </h1>
            <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">
              Aqui está um resumo do que está acontecendo na sua conta hoje.
            </p>
          </div>

          <Card padding="none" className="flex gap-1 p-1">
            {PERIOD_OPTIONS.map((option) => (
              <button
                key={option.id}
                onClick={() => setPeriod(option.id)}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                  period === option.id
                    ? "text-white"
                    : "text-surface-500 hover:text-surface-800 dark:text-surface-400 dark:hover:text-surface-200"
                )}
              >
                {period === option.id && (
                  <motion.span
                    layoutId="dashboard-period-pill"
                    className="absolute inset-0 rounded-lg bg-brand-600 shadow-sm"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{option.label}</span>
              </button>
            ))}
          </Card>
        </motion.div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.3 }}
            >
              <Card hover className="p-5">
                <div className="flex items-start justify-between">
                  <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl", stat.iconBg)}>
                    <stat.icon className="h-5 w-5" />
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-bold",
                      stat.trendUp
                        ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
                        : "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400"
                    )}
                  >
                    {stat.trendUp ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                    {stat.trendText}
                  </span>
                </div>
                <p className="mt-4 text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-sm text-surface-500 dark:text-surface-400">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card padding="none">
              <div className="flex items-center justify-between px-6 pb-2 pt-5">
                <div>
                  <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Atividade recente</h2>
                  <p className="text-xs text-surface-400">Últimas movimentações da sua conta</p>
                </div>
                <Badge variant="primary" dot>
                  Ao vivo
                </Badge>
              </div>
              <div className="divide-y divide-surface-100 dark:divide-surface-800">
                {RECENT_ACTIVITY.map((activity) => {
                  const config = ACTIVITY_ICONS[activity.type];
                  return (
                    <div key={activity.id} className="flex items-start gap-3 px-6 py-4 transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50">
                      {activity.actor ? (
                        <Avatar name={activity.actor} size="md" />
                      ) : (
                        <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", config.className)}>
                          <config.icon className="h-5 w-5" />
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-surface-700 dark:text-surface-300">
                          {activity.actor && (
                            <span className="font-bold text-surface-900 dark:text-surface-100">{activity.actor} </span>
                          )}
                          <span className="font-medium">{activity.text}</span>
                        </p>
                        <p className="truncate text-xs text-surface-400">{activity.detail}</p>
                      </div>
                      <span className="shrink-0 text-xs text-surface-400">{activity.timeAgo}</span>
                    </div>
                  );
                })}
              </div>
            </Card>
          </motion.div>

          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <Card>
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                  <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Meta do mês</h2>
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold text-surface-900 dark:text-surface-50">{formatCurrency(4250)}</span>
                  <span className="text-sm text-surface-400">de {formatCurrency(5000)}</span>
                </div>
                <Progress value={85} size="md" color="brand" className="mt-3" />
                <p className="mt-2 text-xs text-surface-500 dark:text-surface-400">
                  Você está a {formatCurrency(750)} de bater sua meta mensal. Continue assim!
                </p>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card>
                <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Ações rápidas</h2>
                <div className="mt-4 space-y-2">
                  {QUICK_ACTIONS.map((action) => (
                    <Link key={action.label} href={action.href} className="block">
                      <Button
                        variant="outline"
                        className="w-full justify-start gap-3 !rounded-xl !border-surface-200 !px-3 !py-3 hover:!border-brand-300 hover:!bg-brand-50/50 dark:!border-surface-700 dark:hover:!border-brand-700 dark:hover:!bg-brand-900/20"
                        icon={
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
                            <action.icon className="h-5 w-5" />
                          </span>
                        }
                      >
                        <span className="min-w-0 text-left">
                          <span className="block text-sm font-bold text-surface-900 dark:text-surface-100">{action.label}</span>
                          <span className="block truncate text-xs font-normal text-surface-400">{action.description}</span>
                        </span>
                      </Button>
                    </Link>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
