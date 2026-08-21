"use client";

import { useState } from "react";
import { Search, Eye, Check, X, AlertTriangle, Ban, MessageSquare, User, Briefcase, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const reports = [
  { id: "1", reporter: "Ana Silva", targetType: "USER", targetId: "Thiago Barros", reason: "Spam", description: "Usuário está enviando mensagens de spam para vários freelancers", status: "PENDING", date: "2024-06-18" },
  { id: "2", reporter: "Carlos Souza", targetType: "SERVICE", targetId: "App Mobile React Native", reason: "Conteúdo impróprio", description: "Descrição contém informações enganosas sobre entregas", status: "PENDING", date: "2024-06-18" },
  { id: "3", reporter: "Maria Costa", targetType: "USER", targetId: "Thiago Barros", reason: "Golpe", description: "Tentou cobrar pagamento fora da plataforma", status: "PENDING", date: "2024-06-17" },
  { id: "4", reporter: "Pedro Lima", targetType: "POST", targetId: "post-123", reason: "Conteúdo ofensivo", description: "Post contém linguagem discriminatória", status: "REVIEWED", date: "2024-06-16" },
  { id: "5", reporter: "Juliana Ferreira", targetType: "MESSAGE", targetId: "msg-456", reason: "Assédio", description: "Mensagens persistentes e inadequadas", status: "PENDING", date: "2024-06-16" },
  { id: "6", reporter: "Ricardo Almeida", targetType: "USER", targetId: "Conta falsa", reason: "Perfil falso", description: "Perfil usa foto e dados de outra pessoa", status: "RESOLVED", date: "2024-06-15" },
  { id: "7", reporter: "Marina Santos", targetType: "SERVICE", targetId: "Design de Interface", reason: "Plágio", description: "Portfolio contém trabalhos que não são do autor", status: "PENDING", date: "2024-06-15" },
  { id: "8", reporter: "Gabriel Mendes", targetType: "PROJECT", targetId: "Projeto suspeito", reason: "Projeto falso", description: "Projeto parece ser tentativa de phishing", status: "DISMISSED", date: "2024-06-14" },
];

const targetTypeIcon: Record<string, React.ReactNode> = {
  USER: <User className="w-4 h-4" />,
  SERVICE: <Briefcase className="w-4 h-4" />,
  POST: <FileText className="w-4 h-4" />,
  MESSAGE: <MessageSquare className="w-4 h-4" />,
  PROJECT: <FileText className="w-4 h-4" />,
};

const statusConfig: Record<string, { label: string; className: string }> = {
  PENDING: { label: "Pendente", className: "bg-amber-100 text-amber-700" },
  REVIEWED: { label: "Revisado", className: "bg-brand-100 text-brand-700" },
  RESOLVED: { label: "Resolvido", className: "bg-emerald-100 text-emerald-700" },
  DISMISSED: { label: "Descartado", className: "bg-surface-100 text-surface-600" },
};

export default function AdminReports() {
  const [tab, setTab] = useState("PENDING");
  const tabs = [
    { key: "PENDING", label: "Pendentes", count: reports.filter((r) => r.status === "PENDING").length },
    { key: "REVIEWED", label: "Revisados", count: reports.filter((r) => r.status === "REVIEWED").length },
    { key: "RESOLVED", label: "Resolvidos", count: reports.filter((r) => r.status === "RESOLVED").length },
    { key: "DISMISSED", label: "Descartados", count: reports.filter((r) => r.status === "DISMISSED").length },
  ];
  const filtered = reports.filter((r) => r.status === tab);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Denúncias</h1><p className="text-surface-500 mt-1">{reports.filter((r) => r.status === "PENDING").length} denúncias pendentes</p></div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${tab === t.key ? "bg-brand-600 text-white" : "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700"}`}>
            {t.label}
            <span className={`px-1.5 py-0.5 rounded-full text-xs ${tab === t.key ? "bg-white/20" : "bg-surface-200 dark:bg-surface-700"}`}>{t.count}</span>
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {filtered.map((r, i) => (
          <Card key={r.id} className="transition-all hover:shadow-medium">
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${r.status === "PENDING" ? "bg-amber-50 text-amber-600" : "bg-surface-100 dark:bg-surface-800 text-surface-500"}`}>
                {targetTypeIcon[r.targetType]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-surface-900 dark:text-surface-100 text-sm">{r.reason}</h3>
                    <p className="text-xs text-surface-500 mt-0.5">Denunciado por <span className="font-medium text-surface-700 dark:text-surface-300">{r.reporter}</span> · {r.targetType} · {r.targetId}</p>
                  </div>
                  <Badge className={statusConfig[r.status].className}>{statusConfig[r.status].label}</Badge>
                </div>
                <p className="mt-2 text-sm text-surface-600 dark:text-surface-400">{r.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-surface-400">{new Date(r.date).toLocaleDateString("pt-BR")}</span>
                  {r.status === "PENDING" && (
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="ghost" icon={<Eye className="w-3.5 h-3.5" />}>Revisar</Button>
                      <Button size="sm" variant="ghost" className="text-emerald-600 hover:bg-emerald-50" icon={<Check className="w-3.5 h-3.5" />}>Resolver</Button>
                      <Button size="sm" variant="ghost" className="text-rose-600 hover:bg-rose-50" icon={<Ban className="w-3.5 h-3.5" />}>Banir</Button>
                      <Button size="sm" variant="ghost" icon={<X className="w-3.5 h-3.5" />}>Descartar</Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <AlertTriangle className="w-12 h-12 text-surface-300 mx-auto mb-3" />
            <p className="text-surface-500">Nenhuma denúncia nesta categoria</p>
          </div>
        )}
      </div>
    </div>
  );
}
