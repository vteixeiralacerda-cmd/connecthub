"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Briefcase, Building2, Eye, EyeOff, Lock, Mail, User as UserIcon } from "lucide-react";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores";
import { registerSchema, type RegisterInput } from "@/lib/validators";
import { cn } from "@/lib/utils";

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06L5.84 9.9C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("fill-current", className)} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z" />
    </svg>
  );
}

const roleOptions = [
  {
    value: "FREELANCER" as const,
    label: "Freelancer",
    description: "Ofereça serviços e encontre projetos",
    icon: UserIcon,
  },
  {
    value: "CLIENT" as const,
    label: "Cliente",
    description: "Contrate profissionais para seus projetos",
    icon: Briefcase,
  },
  {
    value: "COMPANY" as const,
    label: "Empresa",
    description: "Publique vagas e monte seu time",
    icon: Building2,
  },
];

export default function RegisterPage() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: undefined,
    },
  });

  const selectedRole = watch("role");

  async function onSubmit(data: RegisterInput) {
    if (!acceptedTerms) return;
    await new Promise((resolve) => setTimeout(resolve, 800));

    setUser({
      id: "simulated-user-id",
      name: data.name,
      email: data.email,
      role: data.role,
      onboardingCompleted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as never);

    router.push("/onboarding");
  }

  return (
    <AuthLayout>
      <div className="space-y-8">
        <div className="space-y-2 text-center lg:text-left">
          <h1 className="font-display text-3xl font-bold tracking-tight text-surface-900 dark:text-surface-50">
            Crie sua conta
          </h1>
          <p className="text-sm text-surface-500 dark:text-surface-400">
            Junte-se a milhares de profissionais e empresas
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <Input
            label="Nome completo"
            type="text"
            placeholder="Seu nome"
            autoComplete="name"
            icon={<UserIcon className="h-4 w-4" />}
            error={errors.name?.message}
            {...register("name")}
          />

          <Input
            label="Email"
            type="email"
            placeholder="seu@email.com"
            autoComplete="email"
            icon={<Mail className="h-4 w-4" />}
            error={errors.email?.message}
            {...register("email")}
          />

          <div className="space-y-2">
            <span className="block text-sm font-medium text-surface-700 dark:text-surface-300">
              Eu sou
            </span>
            <div className="grid grid-cols-3 gap-2">
              {roleOptions.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.value;
                return (
                  <button
                    key={role.value}
                    type="button"
                    onClick={() => setValue("role", role.value, { shouldValidate: true })}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all duration-200",
                      isSelected
                        ? "border-brand-500 bg-brand-50 dark:bg-brand-900/20 ring-2 ring-brand-500/30"
                        : "border-surface-200 dark:border-surface-700 hover:border-brand-300 dark:hover:border-brand-600"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                        isSelected
                          ? "bg-brand-600 text-white"
                          : "bg-surface-100 dark:bg-surface-800 text-surface-500 dark:text-surface-400"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-surface-900 dark:text-surface-100">
                      {role.label}
                    </span>
                    <span className="text-xs leading-snug text-surface-500 dark:text-surface-400">
                      {role.description}
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.role && (
              <p className="text-sm text-danger-500">{errors.role.message}</p>
            )}
          </div>

          <Input
            label="Senha"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            autoComplete="new-password"
            icon={<Lock className="h-4 w-4" />}
            iconRight={
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowPassword((v) => !v)}
                className="transition-colors hover:text-surface-600 dark:hover:text-surface-300"
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
            error={errors.password?.message}
            {...register("password")}
          />

          <Input
            label="Confirmar senha"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            autoComplete="new-password"
            icon={<Lock className="h-4 w-4" />}
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />

          <label className="flex cursor-pointer items-start gap-2 text-sm text-surface-600 dark:text-surface-300">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-surface-300 dark:border-surface-600 text-brand-600 focus:ring-brand-500/50"
            />
            <span>
              Concordo com os{" "}
              <Link href="/terms" className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300">
                Termos de Uso
              </Link>{" "}
              e a{" "}
              <Link href="/privacy" className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300">
                Política de Privacidade
              </Link>
            </span>
          </label>

          <Button type="submit" size="lg" loading={isSubmitting} disabled={!acceptedTerms} className="w-full">
            Criar conta
          </Button>
        </form>

        <div className="flex items-center gap-4">
          <span className="h-px flex-1 bg-surface-200 dark:bg-surface-700" />
          <span className="text-xs font-medium uppercase tracking-wide text-surface-400 dark:text-surface-500">
            ou continue com
          </span>
          <span className="h-px flex-1 bg-surface-200 dark:bg-surface-700" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button type="button" variant="outline" size="lg" icon={<GoogleIcon className="h-5 w-5" />}>
            Google
          </Button>
          <Button type="button" variant="outline" size="lg" icon={<AppleIcon className="h-5 w-5" />}>
            Apple
          </Button>
        </div>

        <p className="text-center text-sm text-surface-500 dark:text-surface-400">
          Já tem uma conta?{" "}
          <Link
            href="/login"
            className="font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
          >
            Faça login
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
