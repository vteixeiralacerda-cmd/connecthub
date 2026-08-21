"use client";

import { useState } from "react";
import { Search, Star, Eye, Trash2, StarOff } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const services = [
  { id: "1", title: "Desenvolvimento de Site Institucional", freelancer: "Ana Silva", category: "Desenvolvimento Web", price: 2500, rating: 4.9, orders: 47, status: "active" },
  { id: "2", title: "Criação de Logo Profissional", freelancer: "Carlos Souza", category: "Design Gráfico", price: 450, rating: 4.8, orders: 123, status: "featured" },
  { id: "3", title: "Gestão de Redes Sociais", freelancer: "Maria Costa", category: "Marketing", price: 1800, rating: 4.7, orders: 32, status: "active" },
  { id: "4", title: "App Mobile React Native", freelancer: "Pedro Lima", category: "Desenvolvimento Mobile", price: 8500, rating: 3.2, orders: 12, status: "flagged" },
  { id: "5", title: "Copywriting para Landing Pages", freelancer: "Juliana Ferreira", category: "Redação", price: 800, rating: 4.9, orders: 89, status: "active" },
  { id: "6", title: "Edição de Vídeo Profissional", freelancer: "Marina Santos", category: "Vídeo", price: 1200, rating: 4.6, orders: 28, status: "active" },
  { id: "7", title: "Consultoria em Marketing Digital", freelancer: "Ricardo Almeida", category: "Consultoria", price: 3500, rating: 4.8, orders: 15, status: "featured" },
  { id: "8", title: "Tradução EN→PT Profissional", freelancer: "Camila Pereira", category: "Tradução", price: 350, rating: 4.5, orders: 67, status: "active" },
  { id: "9", title: "Fotografia de Produtos", freelancer: "Gabriel Mendes", category: "Fotografia", price: 650, rating: 4.4, orders: 41, status: "active" },
  { id: "10", title: "Design de Interface UI/UX", freelancer: "Lucas Oliveira", category: "UI/UX Design", price: 4200, rating: 4.7, orders: 19, status: "flagged" },
];

const statusBadge: Record<string, { label: string; className: string }> = {
  active: { label: "Ativo", className: "bg-emerald-100 text-emerald-700" },
  featured: { label: "Destaque", className: "bg-amber-100 text-amber-700" },
  flagged: { label: "Denunciado", className: "bg-rose-100 text-rose-700" },
};

export default function AdminServices() {
  const [search, setSearch] = useState("");
  const filtered = services.filter((s) => !search || s.title.toLowerCase().includes(search.toLowerCase()) || s.freelancer.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Gerenciar Serviços</h1><p className="text-surface-500 mt-1">{filtered.length} serviços</p></div>
      <Input placeholder="Buscar serviços..." icon={<Search className="w-4 h-4" />} value={search} onChange={(e) => setSearch(e.target.value)} />
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-surface-200 dark:border-surface-800">
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Serviço</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase hidden md:table-cell">Categoria</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Preço</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase hidden md:table-cell">Avaliação</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Status</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-surface-500 uppercase">Ações</th>
            </tr></thead>
            <tbody>{filtered.map((s) => (
              <tr key={s.id} className="border-b border-surface-100 dark:border-surface-800/50 hover:bg-surface-50 dark:hover:bg-surface-800/30 transition-colors">
                <td className="px-4 py-3"><div className="font-medium text-sm text-surface-900 dark:text-surface-100">{s.title}</div><div className="text-xs text-surface-500">{s.freelancer} · {s.orders} pedidos</div></td>
                <td className="px-4 py-3 text-sm text-surface-600 dark:text-surface-400 hidden md:table-cell">{s.category}</td>
                <td className="px-4 py-3 text-sm font-medium text-surface-900 dark:text-surface-100">R$ {s.price.toLocaleString("pt-BR")}</td>
                <td className="px-4 py-3 hidden md:table-cell"><div className="flex items-center gap-1 text-sm"><Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />{s.rating}</div></td>
                <td className="px-4 py-3"><Badge className={statusBadge[s.status].className}>{statusBadge[s.status].label}</Badge></td>
                <td className="px-4 py-3"><div className="flex items-center justify-end gap-1">
                  <button className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400"><Eye className="w-4 h-4" /></button>
                  <button className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400">{s.status === "featured" ? <StarOff className="w-4 h-4 text-amber-500" /> : <Star className="w-4 h-4" />}</button>
                  <button className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400"><Trash2 className="w-4 h-4 text-rose-500" /></button>
                </div></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
