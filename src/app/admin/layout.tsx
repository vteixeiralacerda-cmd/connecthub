"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CreditCard,
  Flag,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Usuários", icon: Users },
  { href: "/admin/services", label: "Serviços", icon: Wrench },
  { href: "/admin/projects", label: "Projetos", icon: FolderKanban },
  { href: "/admin/payments", label: "Pagamentos", icon: CreditCard },
  { href: "/admin/reports", label: "Denúncias", icon: Flag, badge: 7 },
  { href: "/admin/settings", label: "Configurações", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950">
      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-surface-950/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-surface-950 border-r border-surface-800/60 flex flex-col transition-transform duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Branding */}
        <div className="h-16 flex items-center gap-3 px-5 border-b border-surface-800/60 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-glow">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <p className="text-white font-bold text-sm">ConnectHub</p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-400">Admin</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto lg:hidden p-1 rounded-lg text-surface-400 hover:text-white hover:bg-surface-800 transition-colors"
            aria-label="Fechar menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navegação */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-surface-600">
            Gerenciamento
          </p>
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-brand-600 text-white shadow-glow"
                    : "text-surface-400 hover:text-white hover:bg-surface-800/70"
                )}
              >
                <item.icon className={cn("w-5 h-5 shrink-0", active ? "text-white" : "text-surface-500 group-hover:text-brand-400")} />
                {item.label}
                {"badge" in item && item.badge ? (
                  <span className="ml-auto inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-danger-500 text-white text-[11px] font-bold">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Rodapé */}
        <div className="p-3 border-t border-surface-800/60 shrink-0">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-surface-400 hover:text-danger-400 hover:bg-surface-800/70 transition-colors">
            <LogOut className="w-5 h-5" />
            Sair do painel
          </button>
        </div>
      </aside>

      {/* Área principal */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 bg-white/80 dark:bg-surface-900/80 backdrop-blur-lg border-b border-surface-200 dark:border-surface-800 flex items-center gap-3 px-4 sm:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-xl text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
            aria-label="Abrir menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden md:block w-full max-w-md">
            <Input placeholder="Buscar usuários, serviços, transações..." icon={<Search className="w-4 h-4" />} className="!py-2 !rounded-lg" />
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <button className="relative p-2 rounded-xl text-surface-500 hover:text-surface-900 dark:hover:text-white hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors" aria-label="Notificações">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger-500 ring-2 ring-white dark:ring-surface-900" />
            </button>

            <div className="h-8 w-px bg-surface-200 dark:bg-surface-700" />

            <button className="flex items-center gap-3 rounded-xl p-1 pr-2 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors">
              <Avatar name="Ana Administradora" size="sm" />
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-sm font-semibold text-surface-900 dark:text-white">Ana Administradora</p>
                <p className="text-xs text-surface-500">Super Admin</p>
              </div>
            </button>
          </div>
        </header>

        {/* Conteúdo */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
