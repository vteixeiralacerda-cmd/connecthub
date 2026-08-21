"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users, DollarSign, FolderOpen, ArrowUpRight, ArrowDownRight,
  TrendingUp, Activity, Clock, AlertTriangle
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { formatCurrency } from "@/lib/utils";

const stats = [
  { label: "Total de usuários", value: "15.234", change: "+12.5%", up: true, icon: Users, color: "text-brand-600", bg: "bg-brand-50 dark:bg-brand-900/20" },
  { label: "Receita mensal", value: formatCurrency(127500), change: "+8.3%", up: true, icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
  { label: "Projetos ativos", value: "3.212", change: "+5.7%", up: true, icon: FolderOpen, color: "text-accent-600", bg: "bg-accent-50 dark:bg-accent-900/20" },
  { label: "Transações", value: "8.456", change: "-2.1%", up: false, icon: Activity, color: "text-violet-600", bg: "bg-violet-50 dark:bg-violet-900/20" },
];

const monthlyRevenue = [
  { month: "Jan", value: 89000 },
  { month: "Fev", value: 95000 },
  { month: "Mar", value: 102000 },
  { month: "Abr", value: 108000 },
  { month: "Mai", value: 118000 },
  { month: "Jun", value: 127500 },
];

const recentActivity = [
  { user: "Ana Silva", action: "Criou um novo serviço", time: "5 min", type: "service" },
  { user: "Carlos Souza", action: "Completou um projeto", time: "12 min", type: "project" },
  { user: "Maria Costa", action: "Registrou-se na plataforma", time: "25 min", type: "register" },
  { user: "Pedro Lima", action: "Recebeu pagamento de R$ 2.500", time: "38 min", type: "payment" },
  { user: "TechCorp", action: "Publicou 3 vagas", time: "1h", type: "job" },
  { user: "Juliana Ferreira", action: "Enviou proposta para projeto", time: "1h", type: "proposal" },
  { user: "Ricardo Almeida", action: "Avaliou um freelancer", time: "2h", type: "review" },
  { user: "Marina Santos", action: "Registrou-se na plataforma", time: "2h", type: "register" },
];

const topCategories = [
  { name: "Desenvolvimento Web", revenue: formatCurrency(45200), count: 1247 },
  { name: "Design Gráfico", revenue: formatCurrency(32100), count: 892 },
  { name: "Marketing Digital", revenue: formatCurrency(28900), count: 756 },
  { name: "Redação", revenue: formatCurrency(21300), count: 534 },
];

const typeColors: Record<string, string> = {
  service: "bg-brand-100 text-brand-700",
  project: "bg-emerald-100 text-emerald-700",
  register: "bg-violet-100 text-violet-700",
  payment: "bg-amber-100 text-amber-700",
  job: "bg-cyan-100 text-cyan-700",
  proposal: "bg-pink-100 text-pink-700",
  review: "bg-orange-100 text-orange-700",
};

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Dashboard</h1>
          <p className="text-surface-500 mt-1">Visão geral da plataforma</p>
        </div>
        <Badge variant="primary" size="md">Admin</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card>
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${stat.up ? "text-emerald-600" : "text-rose-600"}`}>
                  {stat.up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {stat.change}
                </div>
              </div>
              <div className="mt-3">
                <div className="text-2xl font-bold text-surface-900 dark:text-surface-100">{stat.value}</div>
                <div className="text-sm text-surface-500 mt-0.5">{stat.label}</div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2" padding="lg">
          <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-4">Receita Mensal</h2>
          <div className="flex items-end gap-3 h-48">
            {monthlyRevenue.map((m, i) => {
              const maxVal = Math.max(...monthlyRevenue.map((r) => r.value));
              const height = (m.value / maxVal) * 100;
              const isLast = i === monthlyRevenue.length - 1;
              return (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-medium text-surface-500">{formatCurrency(m.value)}</span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    className={`w-full rounded-t-lg ${isLast ? "bg-brand-500" : "bg-brand-200 dark:bg-brand-800"}`}
                  />
                  <span className="text-xs text-surface-500">{m.month}</span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card padding="lg">
          <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-4">Categorias Populares</h2>
          <div className="space-y-4">
            {topCategories.map((cat) => (
              <div key={cat.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-surface-700 dark:text-surface-300">{cat.name}</span>
                  <span className="text-surface-500">{cat.revenue}</span>
                </div>
                <Progress value={cat.count} max={1500} size="sm" className="mt-1.5" />
                <span className="text-xs text-surface-400 mt-0.5">{cat.count} serviços</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card padding="lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">Atividade Recente</h2>
          <button className="text-sm text-brand-600 hover:text-brand-700 font-medium">Ver tudo</button>
        </div>
        <div className="space-y-3">
          {recentActivity.map((a, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors">
              <div className="w-2 h-2 rounded-full bg-surface-300 dark:bg-surface-600" />
              <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-600 text-xs font-bold">
                {a.user[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-surface-900 dark:text-surface-100">
                  <span className="font-semibold">{a.user}</span>{" "}
                  <span className="text-surface-600 dark:text-surface-400">{a.action}</span>
                </p>
              </div>
              <Badge variant="neutral" size="sm" className={typeColors[a.type]}>{a.type}</Badge>
              <span className="text-xs text-surface-400 whitespace-nowrap">{a.time}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-amber-200 dark:border-amber-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <div className="text-xl font-bold text-surface-900 dark:text-surface-100">12</div>
              <div className="text-sm text-surface-500">Denúncias pendentes</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <div className="text-xl font-bold text-surface-900 dark:text-surface-100">98.7%</div>
              <div className="text-sm text-surface-500">Uptime</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center">
              <Clock className="w-5 h-5 text-brand-600" />
            </div>
            <div>
              <div className="text-xl font-bold text-surface-900 dark:text-surface-100">2.3min</div>
              <div className="text-sm text-surface-500">Tempo resposta</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center">
              <Users className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <div className="text-xl font-bold text-surface-900 dark:text-surface-100">+342</div>
              <div className="text-sm text-surface-500">Novos hoje</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
