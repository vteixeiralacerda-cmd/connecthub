"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  DollarSign,
  MapPin,
  PartyPopper,
  Search,
  Sparkles,
  User as UserIcon,
} from "lucide-react";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useAuthStore } from "@/stores";
import { SKILL_SUGGESTIONS, AVAILABILITY_OPTIONS, WORK_MODE_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const TOTAL_STEPS = 4;

const stepVariants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

interface OnboardingData {
  title: string;
  bio: string;
  location: string;
  skills: string[];
  availability: string | null;
  workMode: string | null;
  hourlyRate: string;
}

const initialData: OnboardingData = {
  title: "",
  bio: "",
  location: "",
  skills: [],
  availability: null,
  workMode: null,
  hourlyRate: "",
};

export default function OnboardingPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OnboardingData>(initialData);
  const [skillQuery, setSkillQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  const update = <K extends keyof OnboardingData>(key: K, value: OnboardingData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  const filteredSkills = useMemo(() => {
    const query = skillQuery.trim().toLowerCase();
    const suggestions = (SKILL_SUGGESTIONS as readonly string[]).filter(
      (skill) => !data.skills.includes(skill)
    );
    if (!query) return suggestions.slice(0, 12);
    return suggestions.filter((skill) => skill.toLowerCase().includes(query)).slice(0, 12);
  }, [skillQuery, data.skills]);

  const toggleSkill = (skill: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
    setError(null);
  };

  const validateStep = (): boolean => {
    if (step === 1 && data.title.trim().length < 2) {
      setError("Informe seu título profissional");
      return false;
    }
    if (step === 2 && data.skills.length === 0) {
      setError("Selecione pelo menos uma habilidade");
      return false;
    }
    if (step === 3 && (!data.availability || !data.workMode)) {
      setError("Selecione sua disponibilidade e modo de trabalho");
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    setStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  };

  const handleBack = () => {
    setError(null);
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSkip = () => {
    completeOnboarding(true);
  };

  function completeOnboarding(skip = false) {
    const u = user as Record<string, unknown> | null;
    setUser({
      id: (u?.id as string) || "simulated-user-id",
      name: (u?.name as string) || "Usuário",
      email: (u?.email as string) || "usuario@email.com",
      role: (u?.role as string) || "FREELANCER",
      password: (u?.password as string) || "",
      onboardingCompleted: true,
      title: skip ? undefined : data.title,
      bio: skip ? undefined : data.bio || undefined,
      location: skip ? undefined : data.location || undefined,
      hourlyRate: skip ? undefined : data.hourlyRate ? Number(data.hourlyRate) : undefined,
      createdAt: (u?.createdAt as Date) ?? new Date(),
      updatedAt: new Date(),
      rating: (u?.rating as number) ?? 0,
      totalReviews: (u?.totalReviews as number) ?? 0,
      totalProjects: (u?.totalProjects as number) ?? 0,
      isOnline: (u?.isOnline as boolean) ?? false,
      isVerified: (u?.isVerified as boolean) ?? false,
      profileStrength: (u?.profileStrength as number) ?? 0,
    } as never);

    router.push("/feed");
  }

  const availabilityLabel =
    AVAILABILITY_OPTIONS.find((o) => o.value === data.availability)?.label ?? null;
  const workModeLabel = WORK_MODE_OPTIONS.find((o) => o.value === data.workMode)?.label ?? null;

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h1 className="font-display text-2xl font-bold tracking-tight text-surface-900 dark:text-surface-50">
              Complete seu perfil
            </h1>
            <Badge variant="primary" size="md">
              Passo {step} de {TOTAL_STEPS}
            </Badge>
          </div>
          <Progress value={step} max={TOTAL_STEPS} size="sm" />
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="space-y-5"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300">
                  <UserIcon className="h-4 w-4" />
                </span>
                <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50">
                  Informações profissionais
                </h2>
              </div>

              <Input
                label="Título profissional"
                placeholder="Ex: Desenvolvedor Full Stack"
                value={data.title}
                onChange={(e) => update("title", e.target.value)}
              />

              <div>
                <label
                  htmlFor="onboarding-bio"
                  className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300"
                >
                  Bio
                </label>
                <textarea
                  id="onboarding-bio"
                  rows={4}
                  placeholder="Conte um pouco sobre você e sua experiência..."
                  value={data.bio}
                  onChange={(e) => update("bio", e.target.value)}
                  className="w-full resize-none rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 px-4 py-3 text-surface-900 dark:text-surface-100 placeholder:text-surface-400 dark:placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all duration-200"
                />
              </div>

              <Input
                label="Localização"
                placeholder="Ex: São Paulo, SP"
                icon={<MapPin className="h-4 w-4" />}
                value={data.location}
                onChange={(e) => update("location", e.target.value)}
              />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="space-y-5"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300">
                  <Sparkles className="h-4 w-4" />
                </span>
                <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50">
                  Suas habilidades
                </h2>
              </div>

              <Input
                type="search"
                placeholder="Buscar habilidade..."
                icon={<Search className="h-4 w-4" />}
                value={skillQuery}
                onChange={(e) => setSkillQuery(e.target.value)}
              />

              {data.skills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {data.skills.map((skill) => (
                    <button key={skill} type="button" onClick={() => toggleSkill(skill)}>
                      <Badge variant="primary" size="md" className="cursor-pointer hover:bg-brand-200 dark:hover:bg-brand-900/50">
                        {skill}
                        <span className="ml-1.5 text-brand-500 dark:text-brand-400">×</span>
                      </Badge>
                    </button>
                  ))}
                </div>
              )}

              <div className="space-y-2">
                <p className="text-sm font-medium text-surface-700 dark:text-surface-300">
                  Sugestões populares
                </p>
                <div className="flex flex-wrap gap-2">
                  {filteredSkills.length > 0 ? (
                    filteredSkills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className="rounded-full border border-surface-200 dark:border-surface-700 px-3 py-1.5 text-sm text-surface-600 dark:text-surface-300 transition-all duration-200 hover:border-brand-400 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-900/20 dark:hover:text-brand-300"
                      >
                        + {skill}
                      </button>
                    ))
                  ) : (
                    <p className="text-sm text-surface-400">Nenhuma habilidade encontrada</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300">
                  <Clock className="h-4 w-4" />
                </span>
                <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50">
                  Disponibilidade e modo de trabalho
                </h2>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-surface-700 dark:text-surface-300">
                  Disponibilidade
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {AVAILABILITY_OPTIONS.filter((o) => o.value !== "NOT_AVAILABLE").map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => update("availability", option.value)}
                      className={cn(
                        "rounded-xl border px-3 py-3 text-sm font-medium transition-all duration-200",
                        data.availability === option.value
                          ? "border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 ring-2 ring-brand-500/30"
                          : "border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-300 hover:border-brand-300 dark:hover:border-brand-600"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-surface-700 dark:text-surface-300">
                  Modo de trabalho
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {WORK_MODE_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => update("workMode", option.value)}
                      className={cn(
                        "rounded-xl border px-3 py-3 text-sm font-medium transition-all duration-200",
                        data.workMode === option.value
                          ? "border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 ring-2 ring-brand-500/30"
                          : "border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-300 hover:border-brand-300 dark:hover:border-brand-600"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <Input
                label="Valor por hora (R$)"
                type="number"
                min={0}
                placeholder="0"
                icon={<DollarSign className="h-4 w-4" />}
                value={data.hourlyRate}
                onChange={(e) => update("hourlyRate", e.target.value)}
                helperText="Opcional — você pode ajustar depois"
              />
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step-4"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="space-y-5"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300">
                  <PartyPopper className="h-4 w-4" />
                </span>
                <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50">
                  Revise e conclua
                </h2>
              </div>

              <div className="divide-y divide-surface-100 dark:divide-surface-800 overflow-hidden rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900">
                <ReviewRow label="Título" value={data.title || "—"} />
                <ReviewRow label="Localização" value={data.location || "—"} />
                <ReviewRow
                  label="Habilidades"
                  value={
                    data.skills.length > 0 ? (
                      <span className="flex flex-wrap gap-1.5">
                        {data.skills.map((skill) => (
                          <Badge key={skill}>{skill}</Badge>
                        ))}
                      </span>
                    ) : (
                      "—"
                    )
                  }
                />
                <ReviewRow label="Disponibilidade" value={availabilityLabel ?? "—"} />
                <ReviewRow label="Modo de trabalho" value={workModeLabel ?? "—"} />
                <ReviewRow
                  label="Valor por hora"
                  value={data.hourlyRate ? `R$ ${data.hourlyRate}/h` : "—"}
                />
              </div>

              <Button size="lg" className="w-full" onClick={() => completeOnboarding()}>
                Concluir perfil
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {error && <p className="text-sm text-danger-500">{error}</p>}

        <div className="flex items-center gap-3">
          {step > 1 && (
            <Button variant="outline" size="lg" onClick={handleBack} icon={<ArrowLeft className="h-4 w-4" />}>
              Voltar
            </Button>
          )}
          {step < TOTAL_STEPS && (
            <Button size="lg" className="flex-1" onClick={handleNext} iconRight={<ArrowRight className="h-4 w-4" />}>
              Continuar
            </Button>
          )}
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="w-full text-center text-sm font-medium text-surface-400 transition-colors hover:text-surface-600 dark:text-surface-500 dark:hover:text-surface-300"
        >
          Pular por agora
        </button>
      </div>
    </AuthLayout>
  );
}

function ReviewRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 px-4 py-3">
      <span className="shrink-0 text-sm font-medium text-surface-500 dark:text-surface-400">
        {label}
      </span>
      <span className="text-right text-sm text-surface-900 dark:text-surface-100">{value}</span>
    </div>
  );
}
