"use client";

import { useState } from "react";
import { Search, Eye, Archive, FolderOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const projects = [
  { id: "1", title: "App de Delivery de Alimentos", client: "Maria Costa", freelancer: "Pedro Lima", budget: 15000, status: "IN_PROGRESS", proposals: 12, created: "2024-06-01" },
  { id: "2", title: "Redesign de Plataforma SaaS", client: "TechCorp", freelancer: "Ana Silva", budget: 22000, status: "OPEN", proposals: 8, created: "2024-06-10" },
  { id: "3", title: "Campanha de Marketing Digital", client: "Ricardo Almeida", freelancer: "Maria Costa", budget: 5000, status: "COMPLETED", proposals: 15, created: "2024-05-15" },
  { id: "4", title: "Sistema de Gestão Escolar", client: "InvestPro", freelancer: "Carlos Souza", budget: 35000, status: "IN_PROGRESS", proposals: 6, created: "2024-04-20" },
  { id: "5", title: "Landing Page para Startup", client: "Camila Pereira", freelancer: "Juliana Ferreira", budget: 3000, status: "REVIEW", proposals: 20, created: "2024-06-12" },
  { id: "6", title: "App de Fitness Cross-Platform", client: "Maria Costa", freelancer: "Lucas Oliveira", budget: 28000, status: "OPEN", proposals: 4, created: "2024-06-15" },
  { id: "7", title: "Rebranding Completo Empresa", client: "TechCorp", freelancer: "Gabriel Mendes", budget: 8500, status: "COMPLETED", proposals: 9, created: "2024-03-10" },
  { id: "8", title: "Dashboard Analytics IA", client: "InvestPro", freelancer: "Ana Silva", budget: 42000, status: "OPEN", proposals: 3, created: "2024-06-18" },
  { id: "9", title: "E-commerce Moda Feminina", client: "Fernanda Rocha", freelancer: "Carlos Souza", budget: 18000, status: "CANCELLED", proposals: 11, created: "2024-05-01" },
  { id: "10", title: "App de Meditação", client: "Ricardo Almeida", freelancer: "Pedro Lima", budget: 12000, status: "IN_PROGRESS", proposals: 7, created: "2024-05-25" },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  OPEN: { label: "Aberto", className: "bg-emerald-100 text-emerald-700" },
  IN_PROGRESS: { label: "Em andamento", className: "bg-brand-100 text-brand-700" },
  REVIEW: { label: "Em revisão", className: "bg-amber-100 text-amber-700" },
  COMPLETED: { label: "Concluído", className: "bg-surface-100 text-surface-600" },
  CANCELLED: { label: "Cancelado", className: "bg-rose-100 text-rose-700" },
};

export default function AdminProjects() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const filtered = projects.filter((p) => {
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter !== "ALL" && p.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Gerenciar Projetos</h1><p className="text-surface-500 mt-1">{filtered.length} projetos</p></div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1"><Input placeholder="Buscar projetos..." icon={<Search className="w-4 h-4" />} value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2.5 bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm">
          <option value="ALL">Todos</option>
          <option value="OPEN">Aberto</option>
          <option value="IN_PROGRESS">Em andamento</option>
          <option value="REVIEW">Em revisão</option>
          <option value="COMPLETED">Concluído</option>
          <option value="CANCELLED">Cancelado</option>
        </select>
      </div>
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-surface-200 dark:border-surface-800">
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Projeto</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase hidden md:table-cell">Cliente</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Orçamento</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase hidden md:table-cell">Propostas</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Status</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Ações</th>
            </tr></thead>
            <tbody>{filtered.map((p) => (
              <tr key={p.id} className="border-b border-surface-100 dark:border-surface-800/50 hover:bg-surface-50 dark:hover:bg-surface-800/30 transition-colors">
                <td className="px-4 py-3"><div className="font-medium text-sm text-surface-900 dark:text-surface-100">{p.title}</div><div className="text-xs text-surface-500">{p.freelancer || "Sem freelancer"}</div></td>
                <td className="px-4 py-3 text-sm text-surface-600 dark:text-surface-400 hidden md:table-cell">{p.client}</td>
                <td className="px-4 py-3 text-sm font-medium text-surface-900 dark:text-surface-100">R$ {p.budget.toLocaleString("pt-BR")}</td>
                <td className="px-4 py-3 text-sm text-surface-600 dark:text-surface-400 hidden md:table-cell">{p.proposals}</td>
                <td className="px-4 py-3"><Badge className={statusConfig[p.status].className}>{statusConfig[p.status].label}</Badge></td>
                <td className="px-4 py-3"><div className="flex items-center justify-end gap-1">
                  <button className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400"><Eye className="w-4 h-4" /></button>
                  <button className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400"><Archive className="w-4 h-4" /></button>
                </div></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
