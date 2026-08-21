"use client";

import { useState } from "react";
import { Search, DollarSign, TrendingUp, ArrowDownRight, ArrowUpRight, Wallet, RefreshCcw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const stats = [
  { label: "Volume total", value: "R$ 1.247.500", change: "+15.3%", up: true, icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "Taxas da plataforma", value: "R$ 124.750", change: "+12.1%", up: true, icon: TrendingUp, color: "text-brand-600", bg: "bg-brand-50" },
  { label: "Saques pendentes", value: "R$ 32.400", change: "+8", up: true, icon: Wallet, color: "text-amber-600", bg: "bg-amber-50" },
  { label: "Reembolsos", value: "R$ 4.200", change: "-2", up: false, icon: RefreshCcw, color: "text-rose-600", bg: "bg-rose-50" },
];

const transactions = [
  { id: "TXN-001", user: "Ana Silva", type: "PAYMENT", amount: 2500, status: "COMPLETED", date: "2024-06-18" },
  { id: "TXN-002", user: "Carlos Souza", type: "WITHDRAWAL", amount: -4800, status: "PENDING", date: "2024-06-18" },
  { id: "TXN-003", user: "Maria Costa", type: "PAYMENT", amount: 1800, status: "COMPLETED", date: "2024-06-17" },
  { id: "TXN-004", user: "Pedro Lima", type: "FEE", amount: 375, status: "COMPLETED", date: "2024-06-17" },
  { id: "TXN-005", user: "TechCorp", type: "PAYMENT", amount: 8500, status: "COMPLETED", date: "2024-06-16" },
  { id: "TXN-006", user: "Juliana Ferreira", type: "WITHDRAWAL", amount: -3200, status: "COMPLETED", date: "2024-06-16" },
  { id: "TXN-007", user: "Ricardo Almeida", type: "REFUND", amount: -1200, status: "COMPLETED", date: "2024-06-15" },
  { id: "TXN-008", user: "Marina Santos", type: "DEPOSIT", amount: 5000, status: "COMPLETED", date: "2024-06-15" },
  { id: "TXN-009", user: "Gabriel Mendes", type: "PAYMENT", amount: 3500, status: "COMPLETED", date: "2024-06-14" },
  { id: "TXN-010", user: "Lucas Oliveira", type: "FEE", amount: 420, status: "COMPLETED", date: "2024-06-14" },
  { id: "TXN-011", user: "Fernanda Rocha", type: "PAYMENT", amount: 6200, status: "COMPLETED", date: "2024-06-13" },
  { id: "TXN-012", user: "Camila Pereira", type: "WITHDRAWAL", amount: -1500, status: "PENDING", date: "2024-06-13" },
  { id: "TXN-013", user: "InvestPro", type: "PAYMENT", amount: 15000, status: "COMPLETED", date: "2024-06-12" },
  { id: "TXN-014", user: "Thiago Barros", type: "REFUND", amount: -800, status: "COMPLETED", date: "2024-06-12" },
  { id: "TXN-015", user: "Ana Silva", type: "WITHDRAWAL", amount: -6500, status: "COMPLETED", date: "2024-06-11" },
];

const typeConfig: Record<string, { label: string; className: string }> = {
  PAYMENT: { label: "Pagamento", className: "bg-emerald-100 text-emerald-700" },
  WITHDRAWAL: { label: "Saque", className: "bg-brand-100 text-brand-700" },
  FEE: { label: "Taxa", className: "bg-amber-100 text-amber-700" },
  DEPOSIT: { label: "Depósito", className: "bg-violet-100 text-violet-700" },
  REFUND: { label: "Reembolso", className: "bg-rose-100 text-rose-700" },
};

const statusConfig: Record<string, { label: string; className: string }> = {
  COMPLETED: { label: "Concluído", className: "bg-emerald-100 text-emerald-700" },
  PENDING: { label: "Pendente", className: "bg-amber-100 text-amber-700" },
  FAILED: { label: "Falhou", className: "bg-rose-100 text-rose-700" },
};

export default function AdminPayments() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const filtered = transactions.filter((t) => {
    if (search && !t.user.toLowerCase().includes(search.toLowerCase()) && !t.id.toLowerCase().includes(search.toLowerCase())) return false;
    if (typeFilter !== "ALL" && t.type !== typeFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Pagamentos</h1><p className="text-surface-500 mt-1">Gerenciamento financeiro da plataforma</p></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <div className="flex items-start justify-between">
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}><s.icon className={`w-5 h-5 ${s.color}`} /></div>
              <div className={`flex items-center gap-1 text-sm font-medium ${s.up ? "text-emerald-600" : "text-rose-600"}`}>
                {s.up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}{s.change}
              </div>
            </div>
            <div className="mt-3"><div className="text-2xl font-bold text-surface-900 dark:text-surface-100">{s.value}</div><div className="text-sm text-surface-500 mt-0.5">{s.label}</div></div>
          </Card>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1"><Input placeholder="Buscar por ID ou usuário..." icon={<Search className="w-4 h-4" />} value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-4 py-2.5 bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm">
          <option value="ALL">Todos os tipos</option>
          <option value="PAYMENT">Pagamento</option>
          <option value="WITHDRAWAL">Saque</option>
          <option value="FEE">Taxa</option>
          <option value="DEPOSIT">Depósito</option>
          <option value="REFUND">Reembolso</option>
        </select>
      </div>
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-surface-200 dark:border-surface-800">
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase">ID</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Usuário</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Tipo</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Valor</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Status</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase hidden md:table-cell">Data</th>
            </tr></thead>
            <tbody>{filtered.map((t) => (
              <tr key={t.id} className="border-b border-surface-100 dark:border-surface-800/50 hover:bg-surface-50 dark:hover:bg-surface-800/30 transition-colors">
                <td className="px-4 py-3 text-sm font-mono text-surface-500">{t.id}</td>
                <td className="px-4 py-3 text-sm font-medium text-surface-900 dark:text-surface-100">{t.user}</td>
                <td className="px-4 py-3"><Badge className={typeConfig[t.type].className}>{typeConfig[t.type].label}</Badge></td>
                <td className={`px-4 py-3 text-sm font-medium ${t.amount >= 0 ? "text-emerald-600" : "text-rose-600"}`}>{t.amount >= 0 ? "+" : ""}R$ {Math.abs(t.amount).toLocaleString("pt-BR")}</td>
                <td className="px-4 py-3"><Badge className={statusConfig[t.status].className}>{statusConfig[t.status].label}</Badge></td>
                <td className="px-4 py-3 text-sm text-surface-500 hidden md:table-cell">{new Date(t.date).toLocaleDateString("pt-BR")}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
