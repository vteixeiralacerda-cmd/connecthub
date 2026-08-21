"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  Search,
  Bell,
  MessageCircle,
  User,
  LayoutDashboard,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuthStore, useUIStore, useNotificationStore, useMessageStore } from "@/stores";

const menuItems = [
  { label: "Meu Perfil", href: "profile", icon: User },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Configurações", href: "/settings", icon: Settings },
] as const;

export function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { toggleSidebar } = useUIStore();
  const unreadNotifications = useNotificationStore((s) => s.unreadCount);
  const unreadMessages = useMessageStore((s) => s.unreadCount);

  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    router.push("/login");
  };

  const profileHref = user ? `/profile/${user.id}` : "/profile";

  return (
    <header className="glass fixed inset-x-0 top-0 z-40 flex h-16 items-center gap-3 border-b border-surface-200/60 px-4 dark:border-surface-800/60 sm:px-6">
      {/* Left */}
      <div className="flex flex-1 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={toggleSidebar}
          className="btn-icon md:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <form onSubmit={handleSearch} className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400 dark:text-surface-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar serviços, projetos, pessoas..."
            className="input input-sm rounded-full pl-9"
            aria-label="Buscar"
          />
        </form>
      </div>

      {/* Center: empty — sidebar handles navigation */}

      {/* Right */}
      <div className="flex items-center gap-1 sm:gap-2">
        <Link
          href="/notifications"
          className="btn-icon relative"
          aria-label="Notificações"
        >
          <Bell className="h-5 w-5" />
          {unreadNotifications > 0 && (
            <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-danger-500 dark:border-surface-900" />
          )}
        </Link>

        <Link
          href="/messages"
          className="btn-icon relative"
          aria-label="Mensagens"
        >
          <MessageCircle className="h-5 w-5" />
          {unreadMessages > 0 && (
            <Badge
              variant="danger"
              className="absolute -right-1 -top-1 min-w-[18px] justify-center px-1 py-0 text-[10px] leading-4"
            >
              {unreadMessages > 99 ? "99+" : unreadMessages}
            </Badge>
          )}
        </Link>

        {/* User dropdown */}
        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex items-center gap-2 rounded-xl p-1 transition-colors hover:bg-surface-100 dark:hover:bg-surface-800"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-label="Menu do usuário"
          >
            <Avatar
              src={user?.avatar}
              name={user?.name ?? "Usuário"}
              size="sm"
            />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                role="menu"
                className="glass-card absolute right-0 mt-2 w-56 origin-top-right overflow-hidden p-1.5 shadow-medium"
              >
                <div className="border-b border-surface-200/70 px-3 py-2.5 dark:border-surface-800/70">
                  <p className="truncate text-sm font-semibold text-surface-900 dark:text-white">
                    {user?.name ?? "Usuário"}
                  </p>
                  <p className="truncate text-xs text-surface-500 dark:text-surface-400">
                    {user?.email}
                  </p>
                </div>

                <div className="py-1">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const href =
                      item.href === "profile" ? profileHref : item.href;
                    return (
                      <Link
                        key={item.label}
                        href={href}
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-surface-700 transition-colors hover:bg-surface-100 hover:text-surface-900 dark:text-surface-300 dark:hover:bg-surface-800 dark:hover:text-white"
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>

                <div className="border-t border-surface-200/70 pt-1 dark:border-surface-800/70">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 transition-colors",
                      "hover:bg-rose-50 hover:text-rose-700 dark:text-rose-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-300"
                    )}
                  >
                    <LogOut className="h-4 w-4" />
                    Sair
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
