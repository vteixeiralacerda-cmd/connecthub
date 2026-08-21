"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { Check, Flame, Plus, Search, SearchX, Sparkles, Users } from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  CATEGORY_STYLES,
  COMMUNITIES,
  MEMBER_POOL,
  type Community,
  type CommunityCategory,
} from "@/lib/mock-communities";
import { cn, formatCount } from "@/lib/utils";

type CategoryFilter = "Todas" | CommunityCategory;

const CATEGORIES: CategoryFilter[] = ["Todas", "Design", "Dev", "Marketing", "Business", "Tech"];

interface CommunityCardProps {
  community: Community;
  index: number;
  joined: boolean;
  onToggleJoin: () => void;
}

function CommunityCard({ community, index, joined, onToggleJoin }: CommunityCardProps) {
  const router = useRouter();
  const styles = CATEGORY_STYLES[community.category];
  const previews = [0, 1, 2, 3].map((offset) => MEMBER_POOL[(index * 3 + offset) % MEMBER_POOL.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.05, 0.35), duration: 0.3 }}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <Card
        hover
        padding="none"
        className="group h-full overflow-hidden"
        onClick={() => router.push(`/communities/${community.id}`)}
      >
        <div className={cn("relative h-24 bg-gradient-to-br", styles.gradient)}>
          <span className="pointer-events-none absolute inset-0 flex select-none items-center justify-center text-6xl font-black text-white/20">
            {community.name.charAt(0)}
          </span>
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
          <div className="absolute left-3 top-3 flex gap-1.5">
            {community.featured && (
              <Badge variant="warning" className="shadow-sm">
                <Flame className="mr-1 h-3 w-3" />
                Destaque
              </Badge>
            )}
            {community.isNew && (
              <Badge variant="success" className="shadow-sm">
                Nova
              </Badge>
            )}
          </div>
          <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-surface-800 backdrop-blur">
            {community.category}
          </span>
        </div>

        <div className="flex h-[calc(100%-6rem)] flex-col p-4">
          <h3 className="text-sm font-bold text-surface-900 transition-colors group-hover:text-brand-600 dark:text-surface-100 dark:group-hover:text-brand-400">
            {community.name}
          </h3>
          <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-xs leading-relaxed text-surface-500 dark:text-surface-400">
            {community.description}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex -space-x-2">
                {previews.map((name) => (
                  <Avatar key={name} name={name} size="xs" />
                ))}
              </div>
              <span className="truncate text-[11px] font-medium text-surface-400">
                {formatCount(community.members)} membros
              </span>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              {community.onlineNow} online
            </span>
          </div>

          <Button
            size="sm"
            variant={joined ? "secondary" : "primary"}
            icon={joined ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            onClick={(event) => {
              event.stopPropagation();
              onToggleJoin();
            }}
            className="mt-auto w-full !pt-2"
          >
            {joined ? "Membro" : "Entrar"}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

export default function CommunitiesPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("Todas");
  const [joinedIds, setJoinedIds] = useState<Set<string>>(
    () => new Set(COMMUNITIES.filter((community) => community.defaultJoined).map((community) => community.id))
  );

  const filteredCommunities = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return COMMUNITIES.filter((community) => {
      const matchesCategory = category === "Todas" || community.category === category;
      const matchesQuery =
        !query ||
        community.name.toLowerCase().includes(query) ||
        community.description.toLowerCase().includes(query) ||
        community.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, category]);

  function toggleMembership(community: Community) {
    setJoinedIds((prev) => {
      const next = new Set(prev);
      if (next.has(community.id)) {
        next.delete(community.id);
        toast(`Você saiu de ${community.name}.`);
      } else {
        next.add(community.id);
        toast.success(`Bem-vindo(a) à comunidade ${community.name}!`);
      }
      return next;
    });
  }

  function clearFilters() {
    setSearchQuery("");
    setCategory("Todas");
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
              Comunidades
            </h1>
            <p className="mt-1 text-sm text-surface-500">
              Conecte-se com profissionais, troque experiências e cresça junto.
            </p>
          </div>
          <Button
            icon={<Plus className="h-4 w-4" />}
            onClick={() => toast.success("A criação de comunidades chega em breve!")}
          >
            Criar comunidade
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center"
        >
          <div className="flex-1">
            <Input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Buscar comunidades por nome ou tema..."
              icon={<Search className="h-4 w-4" />}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none]">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={cn(
                  "whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-all",
                  category === item
                    ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                    : "border-surface-200 text-surface-600 hover:border-brand-300 hover:text-brand-600 dark:border-surface-700 dark:text-surface-400"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>

        <p className="mt-4 text-xs text-surface-400">
          {filteredCommunities.length} comunidade(s) encontrada(s)
        </p>

        <AnimatePresence mode="wait">
          {filteredCommunities.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Card padding="lg" className="mt-4 border-dashed text-center">
                <SearchX className="mx-auto h-10 w-10 text-surface-300 dark:text-surface-600" />
                <p className="mt-3 text-sm font-medium text-surface-500">
                  Nenhuma comunidade encontrada com esses filtros.
                </p>
                <Button variant="outline" size="sm" className="mt-3" onClick={clearFilters}>
                  Limpar filtros
                </Button>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key={`${category}-${searchQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredCommunities.map((community, index) => (
                <CommunityCard
                  key={community.id}
                  community={community}
                  index={index}
                  joined={joinedIds.has(community.id)}
                  onToggleJoin={() => toggleMembership(community)}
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
                <Sparkles className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-bold">Crie sua própria comunidade</h2>
                <p className="text-sm text-white/85">
                  Reúna profissionais do seu nicho, compartilhe conhecimento e fortaleça sua autoridade no mercado.
                </p>
              </div>
              <Button
                variant="secondary"
                icon={<Users className="h-4 w-4" />}
                className="shrink-0 bg-white text-brand-700 hover:bg-white/90 dark:bg-white dark:text-brand-700"
                onClick={() => toast.success("A criação de comunidades chega em breve!")}
              >
                Começar agora
              </Button>
            </div>
          </Card>
        </motion.section>
      </div>
    </AppLayout>
  );
}
