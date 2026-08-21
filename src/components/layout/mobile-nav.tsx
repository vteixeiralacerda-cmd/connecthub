"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Users,
  Plus,
  FolderOpen,
  UserRound,
  PenLine,
  Briefcase,
  FolderPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores";

const createActions = [
  { label: "Novo Post", href: "/posts/new", icon: PenLine },
  { label: "Novo Serviço", href: "/services/new", icon: Briefcase },
  { label: "Novo Projeto", href: "/projects/new", icon: FolderPlus },
] as const;

export function MobileNav() {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const [createOpen, setCreateOpen] = useState(false);

  const profileHref = user ? `/profile/${user.id}` : "/profile";

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const tabs = [
    { label: "Feed", href: "/feed", icon: Home },
    { label: "Rede", href: "/network", icon: Users },
    { label: "create" as const },
    { label: "Projetos", href: "/projects", icon: FolderOpen },
    { label: "Perfil", href: profileHref, icon: UserRound },
  ] as const;

  return (
    <nav className="glass fixed inset-x-0 bottom-0 z-40 border-t border-surface-200/60 pb-[env(safe-area-inset-bottom)] dark:border-surface-800/60 md:hidden">
      {/* Quick-create action sheet */}
      <AnimatePresence>
        {createOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 z-40 bg-surface-950/40 backdrop-blur-sm"
              onClick={() => setCreateOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="glass-card absolute bottom-full left-1/2 z-50 mb-4 w-56 -translate-x-1/2 p-1.5 shadow-medium"
            >
              {createActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.href}
                    href={action.href}
                    onClick={() => setCreateOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-surface-700 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:text-surface-300 dark:hover:bg-brand-900/20 dark:hover:text-brand-300"
                  >
                    <Icon className="h-4 w-4" />
                    {action.label}
                  </Link>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-5 items-center px-2 pt-1.5">
        {tabs.map((tab) => {
          if ("create" in tab) {
            return (
              <div key="create" className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setCreateOpen((open) => !open)}
                  aria-label="Criar"
                  aria-expanded={createOpen}
                  className={cn(
                    "-mt-6 flex h-14 w-14 items-center justify-center rounded-full",
                    "bg-gradient-to-br from-accent-400 to-accent-600 text-white shadow-glow ring-4 ring-white dark:ring-surface-950",
                    "transition-transform duration-200 active:scale-90"
                  )}
                >
                  <motion.span
                    animate={{ rotate: createOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex"
                  >
                    <Plus className="h-7 w-7" strokeWidth={2.5} />
                  </motion.span>
                </button>
              </div>
            );
          }

          const regularTab = tab as { label: string; href: string; icon: React.ComponentType<Record<string, unknown>> };
          const Icon = regularTab.icon;
          const active = isActive(regularTab.href);
          return (
            <Link
              key={regularTab.label}
              href={regularTab.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-xl py-2 text-[11px] font-medium transition-colors duration-200",
                active
                  ? "text-brand-600 dark:text-brand-400"
                  : "text-surface-500 hover:text-surface-800 dark:text-surface-400 dark:hover:text-surface-100"
              )}
            >
              <span className="relative flex">
                <Icon
                  className={cn("h-5 w-5 transition-transform", active && "scale-110")}
                  strokeWidth={active ? 2.5 : 2}
                />
                {active && (
                  <motion.span
                    layoutId="mobile-nav-indicator"
                    className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand-500"
                  />
                )}
              </span>
              {regularTab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
