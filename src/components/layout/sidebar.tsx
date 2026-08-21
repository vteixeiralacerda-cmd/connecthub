"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Hexagon,
  Home,
  Users,
  Briefcase,
  FolderOpen,
  MapPin,
  UsersRound,
  Calendar,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { useAuthStore, useUIStore } from "@/stores";
import { APP_NAME } from "@/lib/constants";

const navItems = [
  { label: "Feed", href: "/feed", icon: Home },
  { label: "Rede", href: "/network", icon: Users },
  { label: "Serviços", href: "/services", icon: Briefcase },
  { label: "Projetos", href: "/projects", icon: FolderOpen },
  { label: "Vagas", href: "/jobs", icon: MapPin },
  { label: "Comunidades", href: "/communities", icon: UsersRound },
  { label: "Eventos", href: "/events", icon: Calendar },
] as const;

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { sidebarOpen, toggleSidebar } = useUIStore();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const handleNavigate = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      toggleSidebar();
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <aside
      className={cn(
        "glass fixed inset-y-0 left-0 z-50 flex h-full w-[260px] flex-col border-r border-surface-200/60 shadow-medium transition-transform duration-300 ease-in-out md:translate-x-0 md:shadow-none dark:border-surface-800/60",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-6 py-5">
        <Link
          href="/feed"
          onClick={handleNavigate}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow">
            <Hexagon className="h-5 w-5 text-white" fill="currentColor" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-surface-900 dark:text-white">
            {APP_NAME}
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="scrollbar-thin flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={handleNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "sidebar-link",
                active && "sidebar-link-active"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5 shrink-0 transition-colors",
                  active ? "text-brand-600 dark:text-brand-400" : ""
                )}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-surface-200/60 p-3 dark:border-surface-800/60">
        <Link
          href={user ? `/profile/${user.id}` : "/profile"}
          onClick={handleNavigate}
          className="mb-1 flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-surface-100 dark:hover:bg-surface-800"
        >
          <Avatar
            src={user?.avatar}
            name={user?.name ?? "Usuário"}
            size="md"
            showOnline
            isOnline
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-surface-900 dark:text-white">
              {user?.name ?? "Usuário"}
            </p>
            <p className="truncate text-xs text-surface-500 dark:text-surface-400">
              {user?.title ?? "Profissional"}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/settings"
            onClick={handleNavigate}
            className="btn-icon flex-1 justify-start gap-3 px-3"
            aria-label="Configurações"
          >
            <Settings className="h-4 w-4" />
            <span className="text-sm font-medium">Configurações</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-icon shrink-0 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
            aria-label="Sair"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
