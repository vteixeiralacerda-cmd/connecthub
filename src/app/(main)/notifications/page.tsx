"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  BellOff,
  CheckCheck,
  DollarSign,
  FileText,
  Heart,
  MessageCircle,
  MessageSquare,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type NotificationType =
  | "mensagem"
  | "proposta"
  | "conexao"
  | "curtida"
  | "comentario"
  | "avaliacao"
  | "pagamento"
  | "pedido";

type NotificationTab = "todas" | "nao-lidas" | "propostas" | "mensagens" | "social";

type DayGroup = "hoje" | "ontem" | "anteriores";

interface AppNotification {
  id: string;
  type: NotificationType;
  actor: string;
  action: string;
  detail?: string;
  time: string;
  group: DayGroup;
  read: boolean;
}

const NOTIFICATION_TABS: { id: NotificationTab; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "nao-lidas", label: "Não lidas" },
  { id: "propostas", label: "Propostas" },
  { id: "mensagens", label: "Mensagens" },
  { id: "social", label: "Social" },
];

const GROUP_ORDER: DayGroup[] = ["hoje", "ontem", "anteriores"];

const GROUP_LABELS: Record<DayGroup, string> = {
  hoje: "Hoje",
  ontem: "Ontem",
  anteriores: "Anteriores",
};

const TYPE_CONFIG: Record<NotificationType, { icon: LucideIcon; classes: string }> = {
  mensagem: {
    icon: MessageCircle,
    classes: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
  },
  proposta: {
    icon: FileText,
    classes: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
  },
  conexao: {
    icon: Users,
    classes: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
  },
  curtida: {
    icon: Heart,
    classes: "bg-red-100 dark:bg-red-900/30 text-red-500 dark:text-red-400",
  },
  comentario: {
    icon: MessageSquare,
    classes: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
  },
  avaliacao: {
    icon: Star,
    classes: "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400",
  },
  pagamento: {
    icon: DollarSign,
    classes: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
  },
  pedido: {
    icon: Bell,
    classes: "bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400",
  },
};

const EMPTY_MESSAGES: Record<NotificationTab, string> = {
  todas: "Você está em dia! Novas atividades aparecerão aqui.",
  "nao-lidas": "Todas as notificações foram lidas. Bom trabalho!",
  propostas: "Você ainda não recebeu propostas nesta categoria.",
  mensagens: "Sem novas mensagens no momento.",
  social: "Curtidas, comentários e conexões aparecerão aqui.",
};

const NOTIFICATIONS: AppNotification[] = [
  {
    id: "n1",
    type: "proposta",
    actor: "Rafael Monteiro",
    action: "enviou uma proposta para o seu projeto",
    detail: "Redesign do App Fintech · R$ 4.500,00 · 12 dias",
    time: "há 5 min",
    group: "hoje",
    read: false,
  },
  {
    id: "n2",
    type: "mensagem",
    actor: "Ana Silva",
    action: "te enviou uma mensagem:",
    detail: "Consegue revisar o protótipo do dashboard hoje?",
    time: "há 12 min",
    group: "hoje",
    read: false,
  },
  {
    id: "n3",
    type: "conexao",
    actor: "Bruno Carvalho",
    action: "quer se conectar com você.",
    detail: "Desenvolvedor Back-end · 6 conexões em comum",
    time: "há 28 min",
    group: "hoje",
    read: false,
  },
  {
    id: "n4",
    type: "curtida",
    actor: "Camila Rocha",
    action: "curtiu seu post sobre design de interfaces.",
    time: "há 1 h",
    group: "hoje",
    read: false,
  },
  {
    id: "n5",
    type: "comentario",
    actor: "Lucas Martins",
    action: "comentou no seu artigo:",
    detail: "Excelente conteúdo sobre arquitetura de software! A parte de microsserviços me ajudou demais.",
    time: "há 2 h",
    group: "hoje",
    read: false,
  },
  {
    id: "n6",
    type: "pagamento",
    actor: "TechCorp",
    action: "liberou o pagamento do marco 2 do projeto Plataforma E-commerce.",
    detail: "R$ 2.500,00 disponíveis na sua carteira",
    time: "há 3 h",
    group: "hoje",
    read: true,
  },
  {
    id: "n7",
    type: "pedido",
    actor: "Pedido #1042",
    action: "foi atualizado pelo freelancer responsável.",
    detail: "Entrega prevista para sexta-feira, 21/08",
    time: "há 5 h",
    group: "hoje",
    read: true,
  },
  {
    id: "n8",
    type: "comentario",
    actor: "Beatriz Alves",
    action: "comentou no projeto Identidade Visual Café Aurora.",
    detail: "Adorei a paleta escolhida, combina perfeitamente com a marca!",
    time: "há 8 h",
    group: "hoje",
    read: true,
  },
  {
    id: "n9",
    type: "avaliacao",
    actor: "Patrícia Nunes",
    action: "avaliou seu trabalho com 5 estrelas.",
    detail: "Profissional incrível, entrega impecável e antes do prazo!",
    time: "há 10 h",
    group: "hoje",
    read: true,
  },
  {
    id: "n10",
    type: "proposta",
    actor: "Studio Criativo",
    action: "respondeu à sua proposta:",
    detail: "Adoramos sua ideia! Podemos alinhar os detalhes amanhã?",
    time: "Ontem às 19:42",
    group: "ontem",
    read: false,
  },
  {
    id: "n11",
    type: "mensagem",
    actor: "Carlos Souza",
    action: "te enviou uma mensagem:",
    detail: "Fechado! Nos falamos amanhã então.",
    time: "Ontem às 18:15",
    group: "ontem",
    read: true,
  },
  {
    id: "n12",
    type: "conexao",
    actor: "Fernanda Lima",
    action: "começou a seguir você.",
    detail: "UX Writer · São Paulo, SP",
    time: "Ontem às 16:03",
    group: "ontem",
    read: true,
  },
  {
    id: "n13",
    type: "curtida",
    actor: "TechCorp",
    action: "curtiu seu comentário no fórum da comunidade.",
    time: "Ontem às 14:27",
    group: "ontem",
    read: true,
  },
  {
    id: "n14",
    type: "avaliacao",
    actor: "Eduardo Prado",
    action: "avaliou sua última entrega com 4,8 estrelas.",
    detail: "Muito bom! Só ajustaria pequenos detalhes de tipografia.",
    time: "Ontem às 11:50",
    group: "ontem",
    read: true,
  },
  {
    id: "n15",
    type: "pedido",
    actor: "Novo pedido recebido",
    action: "na sua loja de serviços.",
    detail: "Desenvolvimento de landing page · orçamento R$ 1.200,00",
    time: "Ontem às 09:12",
    group: "ontem",
    read: true,
  },
  {
    id: "n16",
    type: "proposta",
    actor: "Mariana Duarte",
    action: "aceitou sua proposta para o projeto Consultoria SEO.",
    detail: "Contrato enviado para assinatura eletrônica",
    time: "Seg às 17:36",
    group: "anteriores",
    read: true,
  },
  {
    id: "n17",
    type: "pagamento",
    actor: "Você recebeu um pagamento",
    action: "pela consultoria de marketing digital.",
    detail: "R$ 1.800,00 · Transferência concluída",
    time: "Seg às 15:20",
    group: "anteriores",
    read: true,
  },
  {
    id: "n18",
    type: "mensagem",
    actor: "Marina Santos",
    action: "te enviou uma mensagem:",
    detail: "Enviei os arquivos finais das ilustrações por aqui!",
    time: "Seg às 10:44",
    group: "anteriores",
    read: true,
  },
  {
    id: "n19",
    type: "conexao",
    actor: "Giovana Torres",
    action: "aceitou seu convite de conexão.",
    detail: "Product Manager · Rio de Janeiro, RJ",
    time: "Seg às 08:31",
    group: "anteriores",
    read: true,
  },
  {
    id: "n20",
    type: "curtida",
    actor: "Ricardo Almeida",
    action: "curtiu seu projeto Dashboard Analytics.",
    time: "Dom às 20:05",
    group: "anteriores",
    read: true,
  },
  {
    id: "n21",
    type: "comentario",
    actor: "João Pedro",
    action: "respondeu sua pergunta no fórum:",
    detail: "Use debounce no campo de busca, resolve esse problema de requisições duplicadas.",
    time: "Dom às 16:48",
    group: "anteriores",
    read: true,
  },
  {
    id: "n22",
    type: "pedido",
    actor: "Pedido #987",
    action: "foi entregue e concluído com sucesso.",
    detail: "Não se esqueça de avaliar o freelancer",
    time: "Dom às 12:00",
    group: "anteriores",
    read: true,
  },
];

export default function NotificationsPage() {
  const [tab, setTab] = useState<NotificationTab>("todas");
  const [notifications, setNotifications] = useState<AppNotification[]>(NOTIFICATIONS);

  const unreadCount = notifications.filter((notification) => !notification.read).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      if (tab === "nao-lidas") return !notification.read;
      if (tab === "propostas") return notification.type === "proposta";
      if (tab === "mensagens") return notification.type === "mensagem";
      if (tab === "social") return ["curtida", "comentario", "conexao"].includes(notification.type);
      return true;
    });
  }, [notifications, tab]);

  function markAsRead(id: string) {
    setNotifications((prev) =>
      prev.map((notification) => (notification.id === id ? { ...notification, read: true } : notification))
    );
  }

  function markAllAsRead() {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, read: true })));
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl px-4 py-6 md:py-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-surface-900 dark:text-white">
              Notificações
            </h1>
            <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">
              {unreadCount === 0
                ? "Você está em dia com tudo 🎉"
                : `Você tem ${unreadCount} ${unreadCount === 1 ? "notificação não lida" : "notificações não lidas"}`}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            icon={<CheckCheck className="h-4 w-4" />}
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            Marcar todas como lidas
          </Button>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none]">
          {NOTIFICATION_TABS.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "flex shrink-0 items-center whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
                tab === item.id
                  ? "bg-brand-600 text-white shadow-sm"
                  : "bg-surface-100 text-surface-600 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-400 dark:hover:bg-surface-700"
              )}
            >
              {item.label}
              {item.id === "nao-lidas" && unreadCount > 0 && (
                <Badge className="ml-1.5 bg-brand-600 text-white">{unreadCount}</Badge>
              )}
            </button>
          ))}
        </div>

        {filteredNotifications.length === 0 ? (
          <Card padding="lg" className="flex flex-col items-center py-16 text-center">
            <div className="rounded-full bg-surface-100 p-5 dark:bg-surface-800">
              <BellOff className="h-10 w-10 text-surface-400 dark:text-surface-500" />
            </div>
            <h2 className="mt-4 text-base font-bold text-surface-900 dark:text-white">Nenhuma notificação</h2>
            <p className="mt-1 max-w-sm text-sm text-surface-500 dark:text-surface-400">
              {EMPTY_MESSAGES[tab]}
            </p>
          </Card>
        ) : (
          GROUP_ORDER.map((groupKey) => {
            const groupItems = filteredNotifications.filter((notification) => notification.group === groupKey);
            if (groupItems.length === 0) return null;

            return (
              <section key={groupKey} className="mb-6">
                <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-surface-400 dark:text-surface-500">
                  {GROUP_LABELS[groupKey]}
                </h2>
                <div className="space-y-2.5">
                  {groupItems.map((notification, index) => {
                    const config = TYPE_CONFIG[notification.type];
                    const Icon = config.icon;
                    return (
                      <motion.button
                        key={notification.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: Math.min(index * 0.04, 0.3) }}
                        onClick={() => markAsRead(notification.id)}
                        className={cn(
                          "flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-200",
                          notification.read
                            ? "border-surface-200 bg-white hover:border-brand-300 hover:shadow-soft dark:border-surface-800 dark:bg-surface-900"
                            : "border-brand-200 bg-brand-50/60 hover:border-brand-400 hover:shadow-soft dark:border-brand-800/60 dark:bg-brand-900/20"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                            config.classes
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <Avatar name={notification.actor} size="sm" className="mt-0.5 hidden sm:block" />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm leading-snug text-surface-700 dark:text-surface-300">
                            <span className="font-bold text-surface-900 dark:text-white">{notification.actor}</span>{" "}
                            {notification.action}
                          </p>
                          {notification.detail && (
                            <p className="mt-0.5 truncate text-xs text-surface-500 dark:text-surface-400">
                              {notification.detail}
                            </p>
                          )}
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-2">
                          <span className="text-[11px] text-surface-400 dark:text-surface-500">
                            {notification.time}
                          </span>
                          {!notification.read && <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </section>
            );
          })
        )}
      </div>
    </AppLayout>
  );
}
