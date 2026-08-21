"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  CalendarDays,
  CalendarX,
  Check,
  Clock,
  Globe,
  MapPin,
  Plus,
  Search,
  Users,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { EVENTS, type EventItem, type EventStatus } from "@/lib/mock-events";
import { cn, formatCurrency } from "@/lib/utils";

type EventsTab = "proximos" | "aovivo" | "passados";

const TABS: { id: EventsTab; label: string; status: EventStatus }[] = [
  { id: "proximos", label: "Próximos", status: "upcoming" },
  { id: "aovivo", label: "Ao vivo", status: "live" },
  { id: "passados", label: "Passados", status: "past" },
];

const dayFormatter = new Intl.DateTimeFormat("pt-BR", { day: "2-digit" });
const monthFormatter = new Intl.DateTimeFormat("pt-BR", { month: "short" });
const weekdayFormatter = new Intl.DateTimeFormat("pt-BR", { weekday: "long" });
const timeFormatter = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });

function formatDay(date: string): string {
  return dayFormatter.format(new Date(date));
}

function formatMonth(date: string): string {
  return monthFormatter.format(new Date(date)).replace(".", "");
}

function formatTime(date: string): string {
  return timeFormatter.format(new Date(date));
}

interface EventCardProps {
  event: EventItem;
  index: number;
  joined: boolean;
  onToggleJoin: () => void;
}

function EventCard({ event, index, joined, onToggleJoin }: EventCardProps) {
  const router = useRouter();
  const isPast = event.status === "past";
  const fillPercent = Math.min(Math.round((event.attendees / event.maxAttendees) * 100), 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.06, 0.3), duration: 0.3 }}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <Card
        hover
        padding="none"
        className="group h-full overflow-hidden"
        onClick={() => router.push(`/events/${event.id}`)}
      >
        <div className={cn("relative h-32 bg-gradient-to-br", event.gradient)}>
          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10" />
          <span className="absolute left-3 top-3 rounded-full bg-black/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur">
            {event.type}
          </span>
          {event.status === "live" && (
            <Badge variant="danger" dot className="absolute bottom-3 left-3 animate-pulse shadow-sm">
              AO VIVO
            </Badge>
          )}
          {isPast && (
            <Badge variant="neutral" className="absolute bottom-3 left-3 shadow-sm">
              Encerrado
            </Badge>
          )}
          <div className="absolute right-3 top-3 flex h-12 w-12 flex-col items-center justify-center rounded-xl bg-white/95 leading-none shadow-md">
            <span className="text-base font-extrabold text-surface-900">{formatDay(event.startsAt)}</span>
            <span className="mt-0.5 text-[10px] font-bold uppercase text-surface-500">
              {formatMonth(event.startsAt)}
            </span>
          </div>
        </div>

        <div className="flex h-[calc(100%-8rem)] flex-col p-4">
          <h3 className="line-clamp-1 text-sm font-bold text-surface-900 transition-colors group-hover:text-brand-600 dark:text-surface-100 dark:group-hover:text-brand-400">
            {event.title}
          </h3>

          <div className="mt-2 space-y-1.5 text-xs text-surface-500 dark:text-surface-400">
            <p className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {weekdayFormatter.format(new Date(event.startsAt))}, {formatTime(event.startsAt)} –{" "}
                {formatTime(event.endsAt)}
              </span>
            </p>
            <p className="flex items-center gap-1.5">
              {event.isOnline ? (
                <Globe className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <MapPin className="h-3.5 w-3.5 shrink-0" />
              )}
              <span className="truncate">{event.location}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 shrink-0" />
              {event.attendees} inscritos
            </p>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <Avatar name={event.organizer.name} size="xs" />
            <span className="truncate text-[11px] text-surface-400">
              Organizado por{" "}
              <span className="font-semibold text-surface-600 dark:text-surface-300">
                {event.organizer.name}
              </span>
            </span>
          </div>

          <div className="mt-3">
            <div className="flex justify-between text-[10px] font-semibold text-surface-400">
              <span>
                {event.attendees}/{event.maxAttendees} vagas preenchidas
              </span>
              <span>{fillPercent}%</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-100 dark:bg-surface-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500 transition-all duration-500"
                style={{ width: `${fillPercent}%` }}
              />
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 pt-4">
            <span className="text-sm font-extrabold text-surface-900 dark:text-surface-100">
              {event.price === 0 ? "Gratuito" : formatCurrency(event.price)}
            </span>
            {isPast ? (
              <Button
                size="sm"
                variant="outline"
                onClick={(clickEvent) => {
                  clickEvent.stopPropagation();
                  toast("A gravação será enviada por e-mail.");
                }}
              >
                Gravação
              </Button>
            ) : (
              <Button
                size="sm"
                variant={joined ? "secondary" : "primary"}
                icon={joined ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                onClick={(clickEvent) => {
                  clickEvent.stopPropagation();
                  onToggleJoin();
                }}
              >
                {joined ? "Participando" : "Participar"}
              </Button>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default function EventsPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<EventsTab>("proximos");
  const [participatingIds, setParticipatingIds] = useState<Set<string>>(
    () => new Set(["ev-001", "ev-003"])
  );

  const tabCounts = useMemo(
    () => ({
      proximos: EVENTS.filter((event) => event.status === "upcoming").length,
      aovivo: EVENTS.filter((event) => event.status === "live").length,
      passados: EVENTS.filter((event) => event.status === "past").length,
    }),
    []
  );

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const status = TABS.find((tab) => tab.id === activeTab)!.status;
    return EVENTS.filter((event) => {
      const matchesStatus = event.status === status;
      const matchesQuery =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.type.toLowerCase().includes(query) ||
        event.organizer.name.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [activeTab, searchQuery]);

  function toggleParticipation(event: EventItem) {
    setParticipatingIds((prev) => {
      const next = new Set(prev);
      if (next.has(event.id)) {
        next.delete(event.id);
        toast(`Participação em ${event.title} cancelada.`);
      } else {
        next.add(event.id);
        toast.success(`Inscrição confirmada em ${event.title}!`);
      }
      return next;
    });
  }

  function clearSearch() {
    setSearchQuery("");
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">
              Eventos
            </h1>
            <p className="mt-1 text-sm text-surface-500">
              Workshops, meetups e conferências para acelerar sua carreira.
            </p>
          </div>
          <Button icon={<Plus className="h-4 w-4" />} onClick={() => toast.success("A criação de eventos chega em breve!")}>
            Criar evento
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="mt-6">
          <Input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Buscar eventos por nome, tipo ou organizador..."
            icon={<Search className="h-4 w-4" />}
          />
        </motion.div>

        <Card padding="none" className="mt-4 flex gap-1 p-1.5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative flex-1 rounded-xl px-2 py-2 text-xs font-semibold transition-colors sm:text-sm",
                activeTab === tab.id
                  ? "text-white"
                  : "text-surface-500 hover:text-surface-800 dark:text-surface-400 dark:hover:text-surface-200"
              )}
            >
              {activeTab === tab.id && (
                <motion.span
                  layoutId="events-tab-pill"
                  className="absolute inset-0 rounded-xl bg-brand-600 shadow-sm"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {tab.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                    activeTab === tab.id ? "bg-white/25" : "bg-surface-100 dark:bg-surface-800"
                  )}
                >
                  {tabCounts[tab.id]}
                </span>
              </span>
            </button>
          ))}
        </Card>

        <p className="mt-4 text-xs text-surface-400">{filteredEvents.length} evento(s) encontrado(s)</p>

        <AnimatePresence mode="wait">
          {filteredEvents.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Card padding="lg" className="mt-4 border-dashed text-center">
                <CalendarX className="mx-auto h-10 w-10 text-surface-300 dark:text-surface-600" />
                <p className="mt-3 text-sm font-medium text-surface-500">
                  Nenhum evento encontrado nesta aba.
                </p>
                <Button variant="outline" size="sm" className="mt-3" onClick={clearSearch}>
                  Limpar busca
                </Button>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key={`${activeTab}-${searchQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              {filteredEvents.map((event, index) => (
                <EventCard
                  key={event.id}
                  event={event}
                  index={index}
                  joined={participatingIds.has(event.id)}
                  onToggleJoin={() => toggleParticipation(event)}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-8"
        >
          <Card padding="lg" className="bg-gradient-to-br from-brand-600 to-accent-600 text-white">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <span className="rounded-2xl bg-white/20 p-3 backdrop-blur">
                <CalendarDays className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-bold">Fique por dentro de tudo</h2>
                <p className="text-sm text-white/85">
                  Ative os lembretes de eventos e receba avisos antes de cada transmissão começar.
                </p>
              </div>
              <Button
                variant="secondary"
                className="shrink-0 bg-white text-brand-700 hover:bg-white/90 dark:bg-white dark:text-brand-700"
                onClick={() => toast.success("Lembretes de eventos ativados!")}
              >
                Ativar lembretes
              </Button>
            </div>
          </Card>
        </motion.section>
      </div>
    </AppLayout>
  );
}
