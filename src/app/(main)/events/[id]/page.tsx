"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  Globe,
  Linkedin,
  Link2,
  MapPin,
  MessageCircle,
  Send,
  Share2,
  Ticket,
  Twitter,
  Users,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ATTENDEE_NAMES,
  EVENTS,
  getEventById,
  getRelatedEvents,
  type EventItem,
} from "@/lib/mock-events";
import { cn, formatCurrency } from "@/lib/utils";

const dayFormatter = new Intl.DateTimeFormat("pt-BR", { day: "2-digit" });
const monthFormatter = new Intl.DateTimeFormat("pt-BR", { month: "long" });
const yearFormatter = new Intl.DateTimeFormat("pt-BR", { year: "numeric" });
const timeFormatter = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });

function formatFullDate(date: string): string {
  const parsed = new Date(date);
  return `${dayFormatter.format(parsed)} de ${monthFormatter.format(parsed)} de ${yearFormatter.format(parsed)}`;
}

function formatTime(date: string): string {
  return timeFormatter.format(new Date(date));
}

interface DetailViewProps {
  event: EventItem;
}

function EventDetailView({ event }: DetailViewProps) {
  const router = useRouter();
  const relatedEvents = useMemo(() => getRelatedEvents(event, 3), [event]);
  const [participating, setParticipating] = useState(false);
  const [message, setMessage] = useState("");

  const fillPercent = Math.min(Math.round((event.attendees / event.maxAttendees) * 100), 100);
  const isLive = event.status === "live";

  function toggleParticipation() {
    setParticipating((prev) => {
      toast.success(prev ? "Participação cancelada." : `Inscrição confirmada em ${event.title}!`);
      return !prev;
    });
  }

  function copyLink() {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => undefined);
    }
    toast.success("Link do evento copiado!");
  }

  function sendMessage() {
    if (!message.trim()) return;
    setMessage("");
    toast.success(`Mensagem enviada para ${event.organizer.name}!`);
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-5xl px-4 py-6 lg:px-8 lg:py-8">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <div className={cn("relative overflow-hidden rounded-3xl bg-gradient-to-br", event.gradient)}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
            <div className="absolute -bottom-16 right-1/4 h-44 w-44 rounded-full bg-black/10" />
            <div className="relative flex h-60 flex-col justify-between p-5 md:h-64 md:p-7">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => router.push("/events")}
                  aria-label="Voltar para eventos"
                  className="rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/30"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={copyLink}
                  aria-label="Copiar link do evento"
                  className="rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/30"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur">
                    {event.type}
                  </span>
                  {isLive && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                      Ao vivo agora
                    </span>
                  )}
                  <Badge variant={event.isOnline ? "primary" : "neutral"} className="shadow-sm">
                    {event.isOnline ? "Online" : "Presencial"}
                  </Badge>
                  <Badge variant={event.price === 0 ? "success" : "warning"} className="shadow-sm">
                    {event.price === 0 ? "Gratuito" : formatCurrency(event.price)}
                  </Badge>
                </div>
                <h1 className="mt-3 max-w-2xl text-2xl font-extrabold leading-tight text-white md:text-3xl">
                  {event.title}
                </h1>
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-white/85">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {formatFullDate(event.startsAt)} · {formatTime(event.startsAt)} – {formatTime(event.endsAt)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    {event.isOnline ? <Globe className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}
                    {event.location}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
              <Card>
                <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Sobre o evento</h2>
                <p className="mt-2 text-sm leading-relaxed text-surface-600 dark:text-surface-400">
                  {event.description}
                </p>
                {event.highlights && (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {event.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 rounded-xl bg-surface-50 p-3 text-sm text-surface-600 dark:bg-surface-800/50 dark:text-surface-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">Participantes</h2>
                  <span className="text-xs font-medium text-surface-400">{event.attendees} confirmados</span>
                </div>
                <div className="mt-4 flex items-center">
                  <div className="flex -space-x-3">
                    {ATTENDEE_NAMES.slice(0, 8).map((name) => (
                      <Avatar key={name} name={name} size="md" />
                    ))}
                  </div>
                  <span className="ml-3 text-xs font-semibold text-surface-500 dark:text-surface-400">
                    +{Math.max(event.attendees - ATTENDEE_NAMES.slice(0, 8).length, 0)} participantes
                  </span>
                </div>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">
                Eventos relacionados
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedEvents.map((related) => (
                  <Link key={related.id} href={`/events/${related.id}`} className="block">
                    <div className="group flex items-center gap-3 rounded-2xl border border-surface-200 p-3 transition-all hover:border-brand-300 hover:shadow-soft dark:border-surface-800 dark:hover:border-brand-700">
                      <div
                        className={cn(
                          "h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br",
                          related.gradient
                        )}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-surface-900 transition-colors group-hover:text-brand-600 dark:text-surface-100 dark:group-hover:text-brand-400">
                          {related.title}
                        </p>
                        <p className="truncate text-[11px] text-surface-400">
                          {formatFullDate(related.startsAt)} ·{" "}
                          {related.isOnline ? "Online" : related.location.split("·")[0]}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-surface-300 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-500" />
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>

          <aside className="space-y-4 self-start lg:sticky lg:top-20">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
              <Card>
                <p className="text-xs font-semibold uppercase tracking-wide text-surface-400">
                  Organizado por
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <Avatar name={event.organizer.name} size="lg" showOnline isOnline />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-surface-900 dark:text-surface-100">
                      {event.organizer.name}
                    </p>
                    <p className="truncate text-xs text-surface-400">{event.organizer.role}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4 w-full"
                  onClick={() => toast(`Abrindo perfil de ${event.organizer.name}...`)}
                >
                  Ver perfil
                </Button>
                <div className="mt-3 flex items-end gap-2">
                  <Input
                    value={message}
                    onChange={(inputEvent) => setMessage(inputEvent.target.value)}
                    placeholder="Enviar mensagem..."
                    className="py-2 text-sm"
                  />
                  <Button
                    size="sm"
                    aria-label="Enviar mensagem"
                    onClick={sendMessage}
                    disabled={!message.trim()}
                    className="shrink-0 px-3"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
              <Card>
                <h2 className="text-base font-bold text-surface-900 dark:text-surface-100">
                  Informações
                </h2>
                <div className="mt-3 space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    <div>
                      <p className="font-semibold text-surface-800 dark:text-surface-200">Data e horário</p>
                      <p className="text-xs text-surface-500 dark:text-surface-400">
                        {formatFullDate(event.startsAt)}
                        <br />
                        {formatTime(event.startsAt)} – {formatTime(event.endsAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    {event.isOnline ? (
                      <Globe className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    ) : (
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    )}
                    <div>
                      <p className="font-semibold text-surface-800 dark:text-surface-200">Local</p>
                      <p className="text-xs text-surface-500 dark:text-surface-400">{event.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    <div>
                      <p className="font-semibold text-surface-800 dark:text-surface-200">Duração</p>
                      <p className="text-xs text-surface-500 dark:text-surface-400">
                        {Math.max(
                          Math.round(
                            (new Date(event.endsAt).getTime() - new Date(event.startsAt).getTime()) / 60000
                          ),
                          30
                        )}{" "}
                        minutos
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 border-t border-surface-100 pt-4 dark:border-surface-800">
                  <div className="flex justify-between text-xs font-semibold text-surface-500 dark:text-surface-400">
                    <span>
                      {event.attendees}/{event.maxAttendees} inscritos
                    </span>
                    <span>{fillPercent}% da capacidade</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-100 dark:bg-surface-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${fillPercent}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500"
                    />
                  </div>
                  <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-surface-400">
                    <Users className="h-3 w-3" />
                    {Math.max(event.maxAttendees - event.attendees, 0)} vagas restantes
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
              <Card className="border-transparent bg-gradient-to-br from-brand-600 to-accent-600 text-white">
                <p className="text-sm font-medium text-white/85">
                  {event.price === 0 ? "Participação gratuita" : `Inscrição · ${formatCurrency(event.price)}`}
                </p>
                {event.status === "past" ? (
                  <Button
                    variant="secondary"
                    className="mt-3 w-full border-0 bg-white text-brand-700 hover:bg-white/90 dark:bg-white dark:text-brand-700"
                    onClick={() => toast("A gravação será enviada por e-mail.")}
                  >
                    Assistir gravação
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    icon={participating ? <Check className="h-4 w-4" /> : <Ticket className="h-4 w-4" />}
                    className="mt-3 w-full border-0 bg-white text-brand-700 hover:bg-white/90 dark:bg-white dark:text-brand-700"
                    onClick={toggleParticipation}
                  >
                    {participating ? "Participando" : "Participar"}
                  </Button>
                )}
                <div className="mt-4 border-t border-white/20 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                    Compartilhar
                  </p>
                  <div className="mt-2 flex gap-2">
                    <button
                      onClick={() => toast.success("Compartilhando no LinkedIn...")}
                      aria-label="Compartilhar no LinkedIn"
                      className="rounded-lg bg-white/15 p-2 transition hover:bg-white/25"
                    >
                      <Linkedin className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => toast.success("Compartilhando no X...")}
                      aria-label="Compartilhar no X"
                      className="rounded-lg bg-white/15 p-2 transition hover:bg-white/25"
                    >
                      <Twitter className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => toast.success("Compartilhando no WhatsApp...")}
                      aria-label="Compartilhar no WhatsApp"
                      className="rounded-lg bg-white/15 p-2 transition hover:bg-white/25"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </button>
                    <button
                      onClick={copyLink}
                      aria-label="Copiar link"
                      className="rounded-lg bg-white/15 p-2 transition hover:bg-white/25"
                    >
                      <Link2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </aside>
        </div>
      </div>
    </AppLayout>
  );
}

export default function EventDetailPage() {
  const params = useParams();
  const eventId = typeof params.id === "string" ? params.id : "";
  const event = useMemo(() => getEventById(eventId) ?? EVENTS[0], [eventId]);

  return <EventDetailView key={event.id} event={event} />;
}
