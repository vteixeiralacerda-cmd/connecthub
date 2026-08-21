"use client";

import Link from "next/link";
import { Hexagon, Sparkles, Users, Briefcase } from "lucide-react";
import { APP_NAME, APP_DESCRIPTION } from "@/lib/constants";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const highlights = [
  { icon: Users, label: "Conecte-se com profissionais" },
  { icon: Briefcase, label: "Encontre projetos e vagas" },
  { icon: Sparkles, label: "Ofereça seus serviços" },
];

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen bg-surface-50 dark:bg-surface-950">
      {/* Left decorative panel */}
      <aside className="relative hidden w-1/2 overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 lg:flex lg:flex-col lg:justify-between">
        {/* Decorative shapes */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-24 -top-24 h-96 w-96 animate-float rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-32 -right-16 h-[28rem] w-[28rem] rounded-full bg-brand-400/20 blur-3xl animation-delay-400" />
          <div className="absolute left-1/3 top-1/4 h-64 w-64 animate-float rounded-full border border-white/15 animation-delay-200" />
          <div className="absolute bottom-1/4 left-16 h-40 w-40 rounded-full border border-white/10 animation-delay-600" />
          <div className="absolute right-1/4 top-16 h-24 w-24 rotate-12 rounded-3xl bg-accent-500/20 blur-xl" />
          <Hexagon
            className="absolute bottom-24 right-24 h-48 w-48 text-white/5"
            strokeWidth={0.5}
          />
          <Hexagon
            className="absolute left-10 top-1/3 h-24 w-24 text-white/10"
            strokeWidth={1}
          />
        </div>

        {/* Branding */}
        <div className="relative z-10 p-12">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
              <Hexagon className="h-6 w-6 text-white" fill="currentColor" />
            </span>
            <span className="font-display text-2xl font-bold tracking-tight text-white">
              {APP_NAME}
            </span>
          </Link>
        </div>

        <div className="relative z-10 space-y-8 p-12 pb-16">
          <div className="space-y-4">
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white">
              Onde talentos e
              <br />
              oportunidades
              <br />
              <span className="text-accent-300">se encontram.</span>
            </h1>
            <p className="max-w-md text-base leading-relaxed text-brand-100">
              {APP_DESCRIPTION}
            </p>
          </div>

          <ul className="space-y-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
                    <Icon className="h-4 w-4 text-accent-300" />
                  </span>
                  <span className="text-sm font-medium text-brand-50">
                    {item.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      {/* Right form panel */}
      <main className="scrollbar-thin flex w-full flex-1 items-center justify-center overflow-y-auto p-6 sm:p-10 lg:w-1/2">
        <div className="animate-fade-in w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
