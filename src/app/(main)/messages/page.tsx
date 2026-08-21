"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCheck,
  MessageCircle,
  MoreVertical,
  Paperclip,
  Phone,
  Search,
  SearchX,
  Send,
  Smile,
  Video,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type ConversationTab = "todas" | "nao-lidas" | "projetos";

interface Conversation {
  id: string;
  name: string;
  type: "direta" | "projeto";
  projectName?: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

interface ThreadDivider {
  kind: "divider";
  id: string;
  label: string;
}

interface ThreadMessage {
  kind: "message";
  id: string;
  sender: "me" | "them";
  text: string;
  time: string;
  read: boolean;
}

type ThreadItem = ThreadDivider | ThreadMessage;

const MESSAGE_TABS: { id: ConversationTab; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "nao-lidas", label: "Não lidas" },
  { id: "projetos", label: "Projetos" },
];

const CONVERSATIONS: Conversation[] = [
  {
    id: "c1",
    name: "Ana Silva",
    type: "projeto",
    projectName: "Redesign App Fintech",
    lastMessage: "Já decido a paleta com o cliente amanhã cedo. Pode deixar comigo!",
    time: "16:32",
    unread: 2,
    online: true,
  },
  {
    id: "c2",
    name: "Carlos Souza",
    type: "direta",
    lastMessage: "Beleza! Depois te mostro o deploy da API.",
    time: "15:04",
    unread: 0,
    online: false,
  },
  {
    id: "c3",
    name: "Maria Costa",
    type: "projeto",
    projectName: "Landing Page StartupX",
    lastMessage: "Reunião de alinhamento amanhã às 10h, pode ser?",
    time: "14:21",
    unread: 1,
    online: true,
  },
  {
    id: "c4",
    name: "Pedro Lima",
    type: "direta",
    lastMessage: "Te enviei a segunda versão do texto da home.",
    time: "11:47",
    unread: 0,
    online: false,
  },
  {
    id: "c5",
    name: "TechCorp",
    type: "projeto",
    projectName: "Plataforma E-commerce",
    lastMessage: "O contrato do marco 3 foi assinado. Bora começar! 🚀",
    time: "10:15",
    unread: 4,
    online: true,
  },
  {
    id: "c6",
    name: "Juliana Ferreira",
    type: "direta",
    lastMessage: "Os resultados da pesquisa com usuários ficaram ótimos!",
    time: "Ontem",
    unread: 0,
    online: true,
  },
  {
    id: "c7",
    name: "Ricardo Almeida",
    type: "direta",
    lastMessage: "Vamos revisar a campanha na semana que vem.",
    time: "Ontem",
    unread: 0,
    online: false,
  },
  {
    id: "c8",
    name: "Marina Santos",
    type: "projeto",
    projectName: "Identidade Visual Café Aurora",
    lastMessage: "Terminei as ilustrações finais, dá uma olhada! ☕",
    time: "Seg",
    unread: 3,
    online: false,
  },
];

const ANA_THREAD: ThreadItem[] = [
  { kind: "divider", id: "d0", label: "Hoje às 09:12" },
  { kind: "message", id: "m1", sender: "them", text: "Oi! Vi o protótipo novo do dashboard e achei incrível 😍", time: "09:14", read: true },
  { kind: "message", id: "m2", sender: "them", text: "Consegue ajustar o espaçamento dos cards na versão mobile?", time: "09:15", read: true },
  { kind: "message", id: "m3", sender: "me", text: "Oi Ana! Que bom que gostou 😄 Consigo sim, já deixo tudo alinhado com o grid de 8px.", time: "09:31", read: true },
  { kind: "divider", id: "d1", label: "Hoje às 11:47" },
  { kind: "message", id: "m4", sender: "me", text: "Prontinho! Ajustei o espaçamento e aproveitei para corrigir o contraste dos botões de ação.", time: "11:52", read: true },
  { kind: "message", id: "m5", sender: "them", text: "Ficou perfeito! Vou validar com o time de produto hoje à tarde.", time: "11:55", read: true },
  { kind: "message", id: "m6", sender: "them", text: "Só fica a dúvida: o gráfico de receita vai atualizar em tempo real?", time: "11:56", read: true },
  { kind: "message", id: "m7", sender: "me", text: "Sim! Vamos usar WebSocket, então ele atualiza a cada 30 segundos ou sempre que uma nova transação entrar.", time: "12:03", read: true },
  { kind: "divider", id: "d2", label: "Hoje às 14:05" },
  { kind: "message", id: "m8", sender: "them", text: "Show! O cliente vai adorar isso. Subi os comentários no Figma, dá uma olhada quando puder 🙌", time: "14:07", read: true },
  { kind: "message", id: "m9", sender: "me", text: "Vou conferir agora mesmo!", time: "14:12", read: true },
  { kind: "divider", id: "d3", label: "Hoje às 16:32" },
  { kind: "message", id: "m10", sender: "me", text: "Comentei tudo no Figma. Só ficou pendente a definição da paleta da tela de relatórios.", time: "16:28", read: true },
  { kind: "message", id: "m11", sender: "them", text: "Já decido com o cliente amanhã cedo. Pode deixar comigo!", time: "16:32", read: true },
  { kind: "message", id: "m12", sender: "me", text: "Combinado! Qualquer coisa me chama por aqui. 🚀", time: "16:33", read: true },
];

const REPLIES: string[] = [
  "Perfeito, obrigado por avisar!",
  "Boa! Vou verificar por aqui e já te retorno.",
  "Combinado! 👍",
  "Ótimo, podemos seguir assim então.",
  "Anotado! Falamos mais tarde.",
];

function truncate(text: string, maxLength = 50) {
  return text.length > maxLength ? `${text.slice(0, maxLength)}…` : text;
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function buildDefaultThread(conversation: Conversation): ThreadItem[] {
  return [
    { kind: "divider", id: `${conversation.id}-d0`, label: "Ontem" },
    { kind: "message", id: `${conversation.id}-m0`, sender: "them", text: "Olá! Tudo bem por aí?", time: "18:40", read: true },
    { kind: "message", id: `${conversation.id}-m1`, sender: "me", text: "Tudo ótimo! E com você?", time: "18:44", read: true },
    { kind: "divider", id: `${conversation.id}-d1`, label: "Hoje" },
    {
      kind: "message",
      id: `${conversation.id}-m2`,
      sender: "them",
      text: conversation.lastMessage,
      time: conversation.time === "Ontem" || conversation.time === "Seg" ? "09:30" : conversation.time,
      read: true,
    },
  ];
}

export default function MessagesPage() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<ConversationTab>("todas");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [threads, setThreads] = useState<Record<string, ThreadItem[]>>(() =>
    Object.fromEntries(
      CONVERSATIONS.map((conversation) => [
        conversation.id,
        conversation.id === "c1" ? ANA_THREAD : buildDefaultThread(conversation),
      ])
    )
  );
  const scrollRef = useRef<HTMLDivElement>(null);
  const replyTimeout = useRef<number | null>(null);

  const activeConversation = CONVERSATIONS.find((conversation) => conversation.id === activeId) ?? null;
  const thread = activeId ? threads[activeId] ?? [] : [];

  const filteredConversations = useMemo(() => {
    const query = search.trim().toLowerCase();
    return CONVERSATIONS.filter((conversation) => {
      if (tab === "nao-lidas" && conversation.unread === 0) return false;
      if (tab === "projetos" && conversation.type !== "projeto") return false;
      if (
        query &&
        !conversation.name.toLowerCase().includes(query) &&
        !conversation.lastMessage.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });
  }, [search, tab]);

  useEffect(() => {
    const element = scrollRef.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [thread, isTyping, activeId]);

  useEffect(() => {
    setDraft("");
    setIsTyping(false);
  }, [activeId]);

  useEffect(() => {
    return () => {
      if (replyTimeout.current) window.clearTimeout(replyTimeout.current);
    };
  }, []);

  function handleSelect(conversationId: string) {
    setActiveId(conversationId);
    setMobileChatOpen(true);
  }

  function handleSend(event: React.FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !activeId) return;

    const conversationId = activeId;
    setThreads((prev) => ({
      ...prev,
      [conversationId]: [
        ...(prev[conversationId] ?? []),
        { kind: "message", id: `${Date.now()}`, sender: "me", text, time: formatTime(new Date()), read: false },
      ],
    }));
    setDraft("");

    if (replyTimeout.current) window.clearTimeout(replyTimeout.current);
    setIsTyping(true);
    replyTimeout.current = window.setTimeout(() => {
      setIsTyping(false);
      setThreads((prev) => {
        const current = prev[conversationId] ?? [];
        const marked = current.map((item) =>
          item.kind === "message" && item.sender === "me" ? { ...item, read: true } : item
        );
        return {
          ...prev,
          [conversationId]: [
            ...marked,
            {
              kind: "message",
              id: `${Date.now()}-r`,
              sender: "them",
              text: REPLIES[Math.floor(Math.random() * REPLIES.length)],
              time: formatTime(new Date()),
              read: true,
            },
          ],
        };
      });
    }, 2200);
  }

  return (
    <AppLayout>
      <div className="mx-auto h-[calc(100vh-12rem)] min-h-[480px] max-w-7xl px-4 py-6 md:h-[calc(100vh-9rem)]">
        <div className="flex h-full gap-4">
          <Card
            padding="none"
            className={cn("w-80 shrink-0 flex-col overflow-hidden", mobileChatOpen ? "hidden md:flex" : "flex")}
          >
            <div className="border-b border-surface-200 p-4 dark:border-surface-800">
              <h1 className="mb-3 text-lg font-extrabold tracking-tight text-surface-900 dark:text-white">
                Mensagens
              </h1>
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar conversa..."
                icon={<Search className="h-4 w-4" />}
                className="rounded-xl py-2.5"
              />
              <div className="mt-3 flex gap-2">
                {MESSAGE_TABS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={cn(
                      "flex-1 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-all",
                      tab === item.id
                        ? "bg-brand-600 text-white shadow-sm"
                        : "bg-surface-100 text-surface-600 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-400 dark:hover:bg-surface-700"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filteredConversations.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                  <SearchX className="h-8 w-8 text-surface-300 dark:text-surface-600" />
                  <p className="text-sm font-medium text-surface-500">Nenhuma conversa encontrada</p>
                </div>
              ) : (
                filteredConversations.map((conversation, index) => {
                  const isActive = conversation.id === activeId;
                  return (
                    <motion.button
                      key={conversation.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.04 }}
                      onClick={() => handleSelect(conversation.id)}
                      className={cn(
                        "flex w-full items-center gap-3 border-l-4 px-4 py-3 text-left transition-colors",
                        isActive
                          ? "border-brand-600 bg-brand-50/60 dark:bg-brand-900/20"
                          : "border-transparent hover:bg-surface-50 dark:hover:bg-surface-800/60"
                      )}
                    >
                      <Avatar name={conversation.name} size="md" showOnline isOnline={conversation.online} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={cn(
                              "truncate text-sm",
                              conversation.unread > 0
                                ? "font-bold text-surface-900 dark:text-white"
                                : "font-semibold text-surface-800 dark:text-surface-200"
                            )}
                          >
                            {conversation.name}
                          </p>
                          <span className="shrink-0 text-[11px] text-surface-400">{conversation.time}</span>
                        </div>
                        <div className="mt-0.5 flex items-center justify-between gap-2">
                          <p className="truncate text-xs text-surface-500 dark:text-surface-400">
                            {truncate(conversation.lastMessage)}
                          </p>
                          {conversation.unread > 0 && (
                            <Badge className="shrink-0 bg-brand-600 text-white">{conversation.unread}</Badge>
                          )}
                        </div>
                      </div>
                    </motion.button>
                  );
                })
              )}
            </div>
          </Card>

          <Card
            padding="none"
            className={cn("min-w-0 flex-1 flex-col overflow-hidden", mobileChatOpen ? "flex" : "hidden md:flex")}
          >
            {activeConversation ? (
              <>
                <header className="flex items-center gap-3 border-b border-surface-200 px-4 py-3 dark:border-surface-800">
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label="Voltar"
                    onClick={() => setMobileChatOpen(false)}
                    className="h-9 w-9 rounded-full p-0 md:hidden"
                    icon={<ArrowLeft className="h-5 w-5" />}
                  />
                  <Avatar
                    name={activeConversation.name}
                    size="md"
                    showOnline
                    isOnline={activeConversation.online}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-surface-900 dark:text-white">
                      {activeConversation.name}
                    </p>
                    <p className="truncate text-xs text-surface-500 dark:text-surface-400">
                      {isTyping
                        ? "digitando..."
                        : activeConversation.online
                          ? "Online agora"
                          : "Visto por último há 2 h"}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label="Ligar"
                      className="h-9 w-9 rounded-full p-0"
                      icon={<Phone className="h-4.5 w-4.5" />}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label="Videochamada"
                      className="h-9 w-9 rounded-full p-0"
                      icon={<Video className="h-5 w-5" />}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label="Mais opções"
                      className="h-9 w-9 rounded-full p-0"
                      icon={<MoreVertical className="h-5 w-5" />}
                    />
                  </div>
                </header>

                <div
                  ref={scrollRef}
                  className="flex-1 space-y-2 overflow-y-auto bg-surface-50 p-4 dark:bg-surface-950/40"
                >
                  {thread.map((item) =>
                    item.kind === "divider" ? (
                      <div key={item.id} className="my-4 flex items-center gap-3">
                        <span className="h-px flex-1 bg-surface-200 dark:bg-surface-700" />
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-surface-400">
                          {item.label}
                        </span>
                        <span className="h-px flex-1 bg-surface-200 dark:bg-surface-700" />
                      </div>
                    ) : (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn("flex", item.sender === "me" ? "justify-end" : "justify-start")}
                      >
                        <div
                          className={cn(
                            "max-w-[75%] rounded-2xl px-4 py-2.5 shadow-sm",
                            item.sender === "me"
                              ? "rounded-br-md bg-brand-600 text-white"
                              : "rounded-bl-md bg-surface-200 text-surface-900 dark:bg-surface-800 dark:text-surface-100"
                          )}
                        >
                          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{item.text}</p>
                          <div
                            className={cn(
                              "mt-1 flex items-center justify-end gap-1 text-[10px]",
                              item.sender === "me" ? "text-brand-200" : "text-surface-400 dark:text-surface-500"
                            )}
                          >
                            <span>{item.time}</span>
                            {item.sender === "me" && (
                              <CheckCheck
                                className={cn("h-3.5 w-3.5", item.read ? "text-sky-300" : "text-brand-300/70")}
                              />
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )
                  )}

                  <AnimatePresence>
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex justify-start"
                      >
                        <div className="flex items-center gap-2 rounded-2xl rounded-bl-md bg-surface-200 px-4 py-3 dark:bg-surface-800">
                          {[0, 1, 2].map((dot) => (
                            <motion.span
                              key={dot}
                              className="h-1.5 w-1.5 rounded-full bg-surface-400 dark:bg-surface-500"
                              animate={{ y: [0, -4, 0] }}
                              transition={{ repeat: Infinity, duration: 0.9, delay: dot * 0.15 }}
                            />
                          ))}
                          <span className="ml-1 text-xs font-medium text-surface-500 dark:text-surface-400">
                            digitando...
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <form
                  onSubmit={handleSend}
                  className="flex items-center gap-2 border-t border-surface-200 p-3 dark:border-surface-800"
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label="Emojis"
                    className="h-9 w-9 shrink-0 rounded-full p-0"
                    icon={<Smile className="h-5 w-5" />}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label="Anexar arquivo"
                    className="h-9 w-9 shrink-0 rounded-full p-0"
                    icon={<Paperclip className="h-5 w-5" />}
                  />
                  <Input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Digite uma mensagem..."
                    className="rounded-full py-2"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    aria-label="Enviar mensagem"
                    disabled={!draft.trim()}
                    className="h-9 w-9 shrink-0 rounded-full p-0"
                    icon={<Send className="h-4 w-4" />}
                  />
                </form>
              </>
            ) : (
              <div className="hidden flex-1 flex-col items-center justify-center gap-4 p-8 text-center md:flex">
                <div className="rounded-full bg-surface-100 p-6 dark:bg-surface-800">
                  <MessageCircle className="h-12 w-12 text-surface-300 dark:text-surface-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-surface-900 dark:text-white">Suas mensagens</h2>
                  <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">
                    Selecione uma conversa para começar
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
