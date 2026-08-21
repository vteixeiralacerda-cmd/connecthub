"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MoreVertical, Eye, Ban, Shield, ShieldOff, ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const roleBadge: Record<string, string> = {
  FREELANCER: "bg-brand-100 text-brand-700",
  CLIENT: "bg-emerald-100 text-emerald-700",
  COMPANY: "bg-violet-100 text-violet-700",
  ADMIN: "bg-amber-100 text-amber-700",
};

const users = [
  { id: "1", name: "Ana Silva", email: "ana@email.com", role: "FREELANCER", status: "active", joined: "2024-01-15", projects: 127, rating: 4.9, initials: "AS", color: "bg-brand-500" },
  { id: "2", name: "Carlos Souza", email: "carlos@email.com", role: "FREELANCER", status: "active", joined: "2024-02-20", projects: 89, rating: 4.8, initials: "CS", color: "bg-emerald-500" },
  { id: "3", name: "Maria Costa", email: "maria@email.com", role: "CLIENT", status: "active", joined: "2024-03-10", projects: 15, rating: 4.7, initials: "MC", color: "bg-accent-500" },
  { id: "4", name: "Pedro Lima", email: "pedro@email.com", role: "FREELANCER", status: "suspended", joined: "2024-04-05", projects: 64, rating: 3.2, initials: "PL", color: "bg-violet-500" },
  { id: "5", name: "TechCorp", email: "contato@techcorp.com", role: "COMPANY", status: "active", joined: "2024-01-20", projects: 8, rating: 4.6, initials: "TC", color: "bg-cyan-500" },
  { id: "6", name: "Juliana Ferreira", email: "juliana@email.com", role: "FREELANCER", status: "active", joined: "2024-05-12", projects: 42, rating: 4.9, initials: "JF", color: "bg-rose-500" },
  { id: "7", name: "Ricardo Almeida", email: "ricardo@email.com", role: "CLIENT", status: "active", joined: "2024-06-01", projects: 7, rating: 4.5, initials: "RA", color: "bg-amber-500" },
  { id: "8", name: "Marina Santos", email: "marina@email.com", role: "FREELANCER", status: "active", joined: "2024-06-15", projects: 23, rating: 4.7, initials: "MS", color: "bg-indigo-500" },
  { id: "9", name: "Lucas Oliveira", email: "lucas@email.com", role: "FREELANCER", status: "active", joined: "2024-07-01", projects: 56, rating: 4.4, initials: "LO", color: "bg-teal-500" },
  { id: "10", name: "Fernanda Rocha", email: "fernanda@email.com", role: "COMPANY", status: "active", joined: "2024-03-22", projects: 12, rating: 4.8, initials: "FR", color: "bg-pink-500" },
  { id: "11", name: "Gabriel Mendes", email: "gabriel@email.com", role: "FREELANCER", status: "active", joined: "2024-08-10", projects: 18, rating: 4.6, initials: "GM", color: "bg-lime-500" },
  { id: "12", name: "Camila Pereira", email: "camila@email.com", role: "CLIENT", status: "active", joined: "2024-04-18", projects: 5, rating: 4.3, initials: "CP", color: "bg-orange-500" },
  { id: "13", name: "InvestPro", email: "admin@investpro.com", role: "COMPANY", status: "active", joined: "2024-02-08", projects: 22, rating: 4.9, initials: "IP", color: "bg-sky-500" },
  { id: "14", name: "Thiago Barros", email: "thiago@email.com", role: "FREELANCER", status: "suspended", joined: "2024-05-30", projects: 31, rating: 2.8, initials: "TB", color: "bg-red-500" },
  { id: "15", name: "Admin", email: "admin@connecthub.com", role: "ADMIN", status: "active", joined: "2023-01-01", projects: 0, rating: 0, initials: "AD", color: "bg-surface-700" },
];

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = users.filter((u) => {
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
    if (roleFilter !== "ALL" && u.role !== roleFilter) return false;
    if (statusFilter !== "ALL" && u.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Gerenciar Usuários</h1>
        <p className="text-surface-500 mt-1">{filtered.length} usuários encontrados</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input placeholder="Buscar por nome ou email..." icon={<Search className="w-4 h-4" />} value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="px-4 py-2.5 bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm">
          <option value="ALL">Todas as funções</option>
          <option value="FREELANCER">Freelancer</option>
          <option value="CLIENT">Cliente</option>
          <option value="COMPANY">Empresa</option>
          <option value="ADMIN">Admin</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2.5 bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm">
          <option value="ALL">Todos os status</option>
          <option value="active">Ativo</option>
          <option value="suspended">Suspenso</option>
        </select>
      </div>

      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-200 dark:border-surface-800">
                <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Usuário</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Função</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider hidden md:table-cell">Projetos</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider hidden md:table-cell">Avaliação</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider hidden lg:table-cell">Cadastro</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <motion.tr
                  key={u.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-surface-100 dark:border-surface-800/50 hover:bg-surface-50 dark:hover:bg-surface-800/30 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${u.color} flex items-center justify-center text-white text-xs font-bold`}>{u.initials}</div>
                      <div>
                        <div className="font-medium text-surface-900 dark:text-surface-100 text-sm">{u.name}</div>
                        <div className="text-xs text-surface-500">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><Badge className={roleBadge[u.role]}>{u.role}</Badge></td>
                  <td className="px-4 py-3">
                    <Badge variant={u.status === "active" ? "success" : "danger"}>
                      {u.status === "active" ? "Ativo" : "Suspenso"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-surface-600 dark:text-surface-400 hidden md:table-cell">{u.projects}</td>
                  <td className="px-4 py-3 text-sm text-surface-600 dark:text-surface-400 hidden md:table-cell">{u.rating > 0 ? u.rating : "-"}</td>
                  <td className="px-4 py-3 text-sm text-surface-500 hidden lg:table-cell">{new Date(u.joined).toLocaleDateString("pt-BR")}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400"><Eye className="w-4 h-4" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400">
                        {u.status === "active" ? <Ban className="w-4 h-4 text-amber-500" /> : <Shield className="w-4 h-4 text-emerald-500" />}
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-surface-200 dark:border-surface-800">
          <span className="text-sm text-surface-500">Mostrando {filtered.length} de {users.length}</span>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400"><ChevronLeft className="w-4 h-4" /></button>
            <button className="w-8 h-8 rounded-lg bg-brand-600 text-white text-sm font-medium">1</button>
            <button className="w-8 h-8 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-600 text-sm font-medium">2</button>
            <button className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </Card>
    </div>
  );
}
