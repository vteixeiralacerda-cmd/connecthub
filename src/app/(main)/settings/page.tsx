"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  AlertTriangle,
  Apple,
  AtSign,
  Bell,
  Briefcase,
  CalendarClock,
  Camera,
  Check,
  Chrome,
  CreditCard,
  Crown,
  DollarSign,
  Heart,
  History,
  KeyRound,
  Laptop,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Monitor,
  Moon,
  Newspaper,
  Palette,
  Phone,
  Search,
  ShieldCheck,
  Smartphone,
  Sun,
  User,
  UserPlus,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn, formatCurrency } from "@/lib/utils";

type SettingsSection = "perfil" | "conta" | "seguranca" | "faturamento" | "notificacoes" | "aparencia" | "privacidade";

type ThemeOption = "claro" | "escuro" | "sistema";

type VisibilityOption = "todos" | "membros" | "privado";

interface SectionConfig {
  id: SettingsSection;
  label: string;
  icon: LucideIcon;
}

interface SessionItem {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
  icon: LucideIcon;
}

interface LoginRecord {
  id: string;
  date: string;
  device: string;
  location: string;
  success: boolean;
}

interface PaymentRecord {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: "Pago" | "Pendente" | "Concluído" | "Reembolsado";
}

interface BlockedUser {
  id: string;
  name: string;
  reason: string;
  blockedAt: string;
}

const SECTIONS: SectionConfig[] = [
  { id: "perfil", label: "Perfil", icon: User },
  { id: "conta", label: "Conta", icon: Mail },
  { id: "seguranca", label: "Segurança", icon: ShieldCheck },
  { id: "faturamento", label: "Faturamento", icon: CreditCard },
  { id: "notificacoes", label: "Notificações", icon: Bell },
  { id: "aparencia", label: "Aparência", icon: Palette },
  { id: "privacidade", label: "Privacidade", icon: Lock },
];

const NOTIFICATION_OPTIONS: {
  key: string;
  label: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    key: "messages",
    label: "Mensagens novas",
    description: "Receba um aviso quando alguém enviar uma mensagem direta para você.",
    icon: MessageCircle,
  },
  {
    key: "proposals",
    label: "Propostas e projetos",
    description: "Alertas sobre novas oportunidades compatíveis com o seu perfil.",
    icon: Briefcase,
  },
  {
    key: "connections",
    label: "Novas conexões",
    description: "Saiba quando aceitarem seus convites ou quando alguém quiser se conectar.",
    icon: UserPlus,
  },
  {
    key: "likes",
    label: "Curtidas em publicações",
    description: "Aviso sempre que curtirem uma publicação sua.",
    icon: Heart,
  },
  {
    key: "comments",
    label: "Comentários",
    description: "Acompanhe as respostas e comentários nas suas publicações.",
    icon: MessageSquare,
  },
  {
    key: "mentions",
    label: "Menções",
    description: "Seja notificado quando alguém mencionar você em uma publicação.",
    icon: AtSign,
  },
  {
    key: "events",
    label: "Lembretes de eventos",
    description: "Lembrete enviado 1 hora antes de eventos em que você participa.",
    icon: CalendarClock,
  },
  {
    key: "newsletter",
    label: "Novidades e newsletter",
    description: "Resumo semanal com dicas, tendências e novidades da plataforma.",
    icon: Newspaper,
  },
];

const INITIAL_SESSIONS: SessionItem[] = [
  { id: "s1", device: "MacBook Pro · Chrome", location: "São Paulo, SP", lastActive: "Sessão atual", current: true, icon: Laptop },
  { id: "s2", device: "iPhone 15 · Aplicativo", location: "São Paulo, SP", lastActive: "há 2 horas", current: false, icon: Smartphone },
  { id: "s3", device: "Windows 11 · Firefox", location: "Curitiba, PR", lastActive: "há 3 dias", current: false, icon: Monitor },
];

const LOGIN_HISTORY: LoginRecord[] = [
  { id: "h1", date: "Hoje, 08:42", device: "MacBook Pro · Chrome", location: "São Paulo, SP", success: true },
  { id: "h2", date: "Ontem, 21:15", device: "iPhone 15 · Aplicativo", location: "São Paulo, SP", success: true },
  { id: "h3", date: "12 ago, 03:07", device: "Dispositivo desconhecido · Safari", location: "Lisboa, PT", success: false },
];

const PAYMENTS: PaymentRecord[] = [
  { id: "pay-1", date: "15/08/2026", description: "Projeto: Redesign de app fintech", amount: 3200, status: "Pago" },
  { id: "pay-2", date: "02/08/2026", description: "Saque para conta bancária", amount: -1500, status: "Concluído" },
  { id: "pay-3", date: "28/07/2026", description: "Consultoria: Auditoria de UX", amount: 950, status: "Pago" },
  { id: "pay-4", date: "20/07/2026", description: "Taxa da plataforma (5%)", amount: -47.5, status: "Pago" },
  { id: "pay-5", date: "10/07/2026", description: "Projeto: Design system B2B", amount: 2800, status: "Pendente" },
];

const INITIAL_BLOCKED: BlockedUser[] = [
  { id: "b1", name: "Fernando Queiroz", reason: "Mensagens repetidas", blockedAt: "bloqueado há 3 semanas" },
  { id: "b2", name: "Priscila Monteiro", reason: "Spam de divulgação", blockedAt: "bloqueado há 1 mês" },
  { id: "b3", name: "Usuário #4471", reason: "Comportamento abusivo", blockedAt: "bloqueado há 2 meses" },
];

const STATUS_VARIANTS: Record<PaymentRecord["status"], "success" | "warning" | "primary" | "neutral"> = {
  Pago: "success",
  Pendente: "warning",
  Concluído: "primary",
  Reembolsado: "neutral",
};

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200",
        checked ? "bg-brand-600" : "bg-surface-300 dark:bg-surface-700"
      )}
    >
      <span
        className={cn(
          "inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200",
          checked ? "translate-x-[22px]" : "translate-x-0.5"
        )}
      />
    </button>
  );
}

function SettingRow({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-surface-800 dark:text-surface-200">{title}</p>
        <p className="mt-0.5 text-xs text-surface-500 dark:text-surface-400">{description}</p>
      </div>
      {children}
    </div>
  );
}

function ThemePreview({ mode }: { mode: ThemeOption }) {
  const isDark = mode === "escuro";
  const surface = mode === "claro" ? "bg-white border-surface-200" : mode === "escuro" ? "bg-surface-900 border-surface-700" : "border-surface-300 bg-gradient-to-r from-white from-50% to-surface-900 to-50%";
  const bar = mode === "claro" ? "bg-surface-200" : mode === "escuro" ? "bg-surface-700" : "bg-surface-400/60";
  const accent = mode === "claro" ? "bg-brand-500" : mode === "escuro" ? "bg-brand-400" : "bg-brand-500";

  return (
    <div className={cn("h-20 w-full overflow-hidden rounded-lg border p-2", surface)}>
      <div className={cn("h-2.5 w-full rounded-full", bar)} />
      <div className="mt-2 flex gap-1.5">
        <div className={cn("h-6 w-8 rounded-md", accent)} />
        <div className="flex-1 space-y-1.5">
          <div className={cn("h-1.5 w-full rounded-full", bar)} />
          <div className={cn("h-1.5 w-2/3 rounded-full", bar)} />
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [section, setSection] = useState<SettingsSection>("perfil");

  const [profile, setProfile] = useState({
    name: "Mariana Costa",
    title: "Designer de Produto Sênior",
    bio: "Designer de produto com 8 anos de experiência em fintechs e startups. Foco em design systems, pesquisa com usuários e produtos acessíveis.",
    location: "São Paulo, SP",
    website: "marianacosta.com.br",
    rate: "180",
  });
  const [avatarFileName, setAvatarFileName] = useState<string | null>(null);

  const [phone, setPhone] = useState("(11) 99876-5432");
  const [googleConnected, setGoogleConnected] = useState(true);
  const [appleConnected, setAppleConnected] = useState(false);

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [sessions, setSessions] = useState<SessionItem[]>(INITIAL_SESSIONS);

  const [notifications, setNotifications] = useState<Record<string, boolean>>({
    messages: true,
    proposals: true,
    connections: true,
    likes: true,
    comments: true,
    mentions: true,
    events: true,
    newsletter: false,
  });

  const [theme, setTheme] = useState<ThemeOption>("sistema");

  const [visibility, setVisibility] = useState<VisibilityOption>("todos");
  const [privacy, setPrivacy] = useState({ email: true, phone: false, rate: true, searchable: true });
  const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>(INITIAL_BLOCKED);

  function updateProfile(key: keyof typeof profile, value: string) {
    setProfile((prev) => ({ ...prev, [key]: value }));
  }

  function handleAvatarUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error("A imagem deve ter no máximo 2MB.");
      return;
    }
    setAvatarFileName(file.name);
    toast.success("Foto atualizada com sucesso!");
  }

  function handlePasswordChange() {
    if (!passwords.current || !passwords.next || !passwords.confirm) {
      toast.error("Preencha todos os campos de senha.");
      return;
    }
    if (passwords.next.length < 8) {
      toast.error("A nova senha deve ter pelo menos 8 caracteres.");
      return;
    }
    if (passwords.next !== passwords.confirm) {
      toast.error("As senhas não coincidem.");
      return;
    }
    setPasswords({ current: "", next: "", confirm: "" });
    toast.success("Senha atualizada com sucesso!");
  }

  function revokeSession(session: SessionItem) {
    setSessions((prev) => prev.filter((item) => item.id !== session.id));
    toast.success(`Sessão encerrada em ${session.device}.`);
  }

  function toggleNotification(key: string, value: boolean) {
    setNotifications((prev) => ({ ...prev, [key]: value }));
  }

  function unblockUser(user: BlockedUser) {
    setBlockedUsers((prev) => prev.filter((item) => item.id !== user.id));
    toast.success(`${user.name} foi desbloqueado(a).`);
  }

  const sectionTitles: Record<SettingsSection, { title: string; description: string }> = {
    perfil: { title: "Perfil", description: "Como os outros profissionais te veem na plataforma." },
    conta: { title: "Conta", description: "Dados de acesso e contas conectadas." },
    seguranca: { title: "Segurança", description: "Proteja sua conta com camadas extras de segurança." },
    faturamento: { title: "Faturamento", description: "Plano, pagamentos e carteira." },
    notificacoes: { title: "Notificações", description: "Escolha o que você quer receber e por onde." },
    aparencia: { title: "Aparência", description: "Personalize o visual da plataforma do seu jeito." },
    privacidade: { title: "Privacidade", description: "Controle quem vê suas informações." },
  };

  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">
            Configurações
          </h1>
          <p className="mt-1 text-sm text-surface-500">
            Gerencie seu perfil, preferências, segurança e cobrança em um só lugar.
          </p>
        </motion.div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <Card padding="none" className="hidden overflow-hidden p-2 lg:block">
              {SECTIONS.map((item) => {
                const IconComponent = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSection(item.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                        : "text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800"
                    )}
                  >
                    <IconComponent className={cn("h-4 w-4 shrink-0", active && "text-brand-600 dark:text-brand-400")} />
                    {item.label}
                  </button>
                );
              })}
            </Card>

            <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] lg:hidden">
              {SECTIONS.map((item) => {
                const IconComponent = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSection(item.id)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-all",
                      active
                        ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                        : "border-surface-200 text-surface-600 hover:border-brand-300 dark:border-surface-700 dark:text-surface-400"
                    )}
                  >
                    <IconComponent className="h-3.5 w-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </aside>

          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="min-w-0 space-y-4"
            >
              <div>
                <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                  {sectionTitles[section].title}
                </h2>
                <p className="text-sm text-surface-500">{sectionTitles[section].description}</p>
              </div>

              {section === "perfil" && (
                <>
                  <Card>
                    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
                      <div className="relative">
                        <Avatar name={profile.name} size="2xl" />
                        <label
                          htmlFor="avatar-upload"
                          className="absolute -bottom-1 -right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-brand-600 text-white shadow-md transition hover:bg-brand-700"
                        >
                          <Camera className="h-4 w-4" />
                        </label>
                        <input
                          id="avatar-upload"
                          type="file"
                          accept="image/png,image/jpeg"
                          className="hidden"
                          onChange={handleAvatarUpload}
                        />
                      </div>
                      <div className="text-center sm:text-left">
                        <p className="text-sm font-bold text-surface-900 dark:text-surface-100">Foto do perfil</p>
                        <p className="mt-0.5 text-xs text-surface-500">
                          {avatarFileName ? avatarFileName : "JPG ou PNG, no máximo 2MB."}
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input
                        label="Nome completo"
                        value={profile.name}
                        onChange={(event) => updateProfile("name", event.target.value)}
                      />
                      <Input
                        label="Título profissional"
                        value={profile.title}
                        onChange={(event) => updateProfile("title", event.target.value)}
                        icon={<Briefcase className="h-4 w-4" />}
                      />
                      <Input
                        label="Localização"
                        value={profile.location}
                        onChange={(event) => updateProfile("location", event.target.value)}
                        icon={<MapPin className="h-4 w-4" />}
                      />
                      <Input
                        label="Website"
                        value={profile.website}
                        onChange={(event) => updateProfile("website", event.target.value)}
                        icon={<Search className="h-4 w-4" />}
                      />
                      <Input
                        label="Valor por hora (R$)"
                        type="number"
                        min={0}
                        value={profile.rate}
                        onChange={(event) => updateProfile("rate", event.target.value)}
                        icon={<DollarSign className="h-4 w-4" />}
                        helperText="Exibido apenas se ativado em Privacidade."
                      />
                      <div className="sm:col-span-2">
                        <label className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">
                          Bio
                        </label>
                        <textarea
                          value={profile.bio}
                          maxLength={500}
                          rows={4}
                          onChange={(event) => updateProfile("bio", event.target.value)}
                          className="w-full resize-none rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-900 placeholder:text-surface-400 transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-100"
                        />
                        <p className="mt-1 text-right text-xs text-surface-400">{profile.bio.length}/500</p>
                      </div>
                    </div>
                    <Button
                      className="mt-2"
                      icon={<Check className="h-4 w-4" />}
                      onClick={() => toast.success("Perfil atualizado com sucesso!")}
                    >
                      Salvar alterações
                    </Button>
                  </Card>
                </>
              )}

              {section === "conta" && (
                <>
                  <Card>
                    <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">Dados de acesso</h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <Input
                        label="E-mail"
                        value="mariana.costa@email.com.br"
                        readOnly
                        disabled
                        icon={<Mail className="h-4 w-4" />}
                        helperText="O e-mail de acesso não pode ser alterado."
                      />
                      <Input
                        label="Telefone"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        icon={<Phone className="h-4 w-4" />}
                      />
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="success" dot>
                        E-mail verificado
                      </Badge>
                    </div>
                    <Button
                      className="mt-4"
                      onClick={() => toast.success("Informações de contato atualizadas!")}
                    >
                      Salvar alterações
                    </Button>
                  </Card>

                  <Card>
                    <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">Contas conectadas</h3>
                    <p className="mt-0.5 text-xs text-surface-500">
                      Conecte contas para login rápido e importação de dados.
                    </p>
                    <div className="mt-4 divide-y divide-surface-100 dark:divide-surface-800">
                      <div className="flex items-center justify-between gap-4 pb-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-surface-200 bg-white dark:border-surface-700 dark:bg-surface-800">
                            <Chrome className="h-5 w-5 text-[#4285F4]" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-surface-800 dark:text-surface-200">Google</p>
                            <p className="text-xs text-surface-400">
                              {googleConnected ? "mariana.costa@email.com.br" : "Não conectado"}
                            </p>
                          </div>
                        </div>
                        {googleConnected ? (
                          <Button variant="outline" size="sm" onClick={() => { setGoogleConnected(false); toast.success("Google desconectado."); }}>
                            Desconectar
                          </Button>
                        ) : (
                          <Button size="sm" onClick={() => { setGoogleConnected(true); toast.success("Google conectado!"); }}>
                            Conectar
                          </Button>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-4 pt-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-900 dark:bg-surface-700">
                            <Apple className="h-5 w-5 text-white" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-surface-800 dark:text-surface-200">Apple</p>
                            <p className="text-xs text-surface-400">
                              {appleConnected ? "Conectado via iCloud" : "Não conectado"}
                            </p>
                          </div>
                        </div>
                        {appleConnected ? (
                          <Button variant="outline" size="sm" onClick={() => { setAppleConnected(false); toast.success("Apple desconectado."); }}>
                            Desconectar
                          </Button>
                        ) : (
                          <Button size="sm" onClick={() => { setAppleConnected(true); toast.success("Apple conectado!"); }}>
                            Conectar
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </>
              )}

              {section === "seguranca" && (
                <>
                  <Card>
                    <div className="flex items-start gap-3">
                      <span className="rounded-xl bg-brand-100 p-2.5 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                        <KeyRound className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">Alterar senha</h3>
                        <p className="text-xs text-surface-500">Use no mínimo 8 caracteres com letras e números.</p>
                      </div>
                    </div>
                    <div className="mt-4 grid gap-4 sm:grid-cols-3">
                      <Input
                        label="Senha atual"
                        type="password"
                        value={passwords.current}
                        onChange={(event) => setPasswords((prev) => ({ ...prev, current: event.target.value }))}
                      />
                      <Input
                        label="Nova senha"
                        type="password"
                        value={passwords.next}
                        onChange={(event) => setPasswords((prev) => ({ ...prev, next: event.target.value }))}
                      />
                      <Input
                        label="Confirmar nova senha"
                        type="password"
                        value={passwords.confirm}
                        onChange={(event) => setPasswords((prev) => ({ ...prev, confirm: event.target.value }))}
                      />
                    </div>
                    <Button className="mt-4" onClick={handlePasswordChange}>
                      Atualizar senha
                    </Button>
                  </Card>

                  <Card>
                    <SettingRow
                      title="Autenticação em dois fatores (2FA)"
                      description="Adicione uma camada extra de segurança exigindo um código no login."
                    >
                      <Switch checked={twoFactorEnabled} onChange={(value) => { setTwoFactorEnabled(value); toast.success(value ? "2FA ativado!" : "2FA desativado."); }} label="Autenticação em dois fatores" />
                    </SettingRow>
                  </Card>

                  <Card>
                    <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">Sessões ativas</h3>
                    <div className="mt-4 divide-y divide-surface-100 dark:divide-surface-800">
                      {sessions.map((session) => {
                        const IconComponent = session.icon;
                        return (
                          <div key={session.id} className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                            <div className="flex min-w-0 items-center gap-3">
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-100 text-surface-500 dark:bg-surface-800 dark:text-surface-400">
                                <IconComponent className="h-5 w-5" />
                              </span>
                              <div className="min-w-0">
                                <p className="flex items-center gap-2 truncate text-sm font-semibold text-surface-800 dark:text-surface-200">
                                  {session.device}
                                  {session.current && <Badge variant="success">Atual</Badge>}
                                </p>
                                <p className="truncate text-xs text-surface-400">
                                  {session.location} · {session.lastActive}
                                </p>
                              </div>
                            </div>
                            {!session.current && (
                              <Button variant="ghost" size="sm" icon={<LogOut className="h-4 w-4" />} onClick={() => revokeSession(session)}>
                                Encerrar
                              </Button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </Card>

                  <Card>
                    <div className="flex items-center gap-2">
                      <History className="h-4 w-4 text-surface-400" />
                      <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">
                        Histórico de login
                      </h3>
                    </div>
                    <div className="mt-4 space-y-3">
                      {LOGIN_HISTORY.map((record) => (
                        <div key={record.id} className="flex items-start gap-3">
                          <span
                            className={cn(
                              "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                              record.success
                                ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-300"
                                : "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-300"
                            )}
                          >
                            {record.success ? <Check className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-surface-800 dark:text-surface-200">
                              {record.device}
                              {!record.success && (
                                <Badge variant="danger" className="ml-2">
                                  Falha
                                </Badge>
                              )}
                            </p>
                            <p className="text-xs text-surface-400">
                              {record.date} · {record.location}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </>
              )}

              {section === "faturamento" && (
                <>
                  <Card padding="none" className="overflow-hidden">
                    <div className="bg-gradient-to-br from-brand-600 to-accent-600 p-6 text-white">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-white/80">
                            <Crown className="h-4 w-4" />
                            Seu plano atual
                          </p>
                          <h3 className="mt-1 text-2xl font-extrabold">Plano Gratuito</h3>
                          <ul className="mt-3 space-y-1.5 text-sm text-white/90">
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4" /> Até 5 propostas por semana
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4" /> Taxa de 5% por projeto concluído
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4" /> Suporte padrão
                            </li>
                          </ul>
                        </div>
                        <Button
                          variant="secondary"
                          className="shrink-0 border-0 bg-white text-brand-700 hover:bg-white/90 dark:bg-white dark:text-brand-700"
                          icon={<Crown className="h-4 w-4" />}
                          onClick={() => toast.success("Plano Pro ativado para teste grátis de 14 dias!")}
                        >
                          Assinar Pro · R$ 29/mês
                        </Button>
                      </div>
                    </div>
                  </Card>

                  <Card>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="rounded-xl bg-emerald-100 p-2.5 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300">
                          <Wallet className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-xs font-medium text-surface-400">Saldo disponível</p>
                          <p className="text-2xl font-extrabold text-surface-900 dark:text-surface-50">
                            {formatCurrency(2450)}
                          </p>
                          <p className="text-xs text-surface-400">{formatCurrency(320)} a receber (pendente)</p>
                        </div>
                      </div>
                      <Button
                        icon={<Wallet className="h-4 w-4" />}
                        onClick={() => toast.success("Saque solicitado! O valor cai na sua conta em até 1 dia útil.")}
                      >
                        Sacar
                      </Button>
                    </div>
                  </Card>

                  <Card padding="none" className="overflow-hidden">
                    <div className="border-b border-surface-100 p-4 dark:border-surface-800">
                      <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">
                        Histórico de pagamentos
                      </h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[520px] text-left text-sm">
                        <thead>
                          <tr className="border-b border-surface-100 text-xs uppercase tracking-wide text-surface-400 dark:border-surface-800">
                            <th className="px-4 py-3 font-semibold">Data</th>
                            <th className="px-4 py-3 font-semibold">Descrição</th>
                            <th className="px-4 py-3 text-right font-semibold">Valor</th>
                            <th className="px-4 py-3 text-right font-semibold">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                          {PAYMENTS.map((payment) => (
                            <tr key={payment.id} className="transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/50">
                              <td className="whitespace-nowrap px-4 py-3 text-surface-500 dark:text-surface-400">
                                {payment.date}
                              </td>
                              <td className="px-4 py-3 font-medium text-surface-800 dark:text-surface-200">
                                {payment.description}
                              </td>
                              <td
                                className={cn(
                                  "whitespace-nowrap px-4 py-3 text-right font-bold",
                                  payment.amount >= 0
                                    ? "text-emerald-600 dark:text-emerald-400"
                                    : "text-surface-600 dark:text-surface-300"
                                )}
                              >
                                {payment.amount >= 0 ? "+" : "-"}
                                {formatCurrency(Math.abs(payment.amount))}
                              </td>
                              <td className="px-4 py-3 text-right">
                                <Badge variant={STATUS_VARIANTS[payment.status]}>{payment.status}</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Card>
                </>
              )}

              {section === "notificacoes" && (
                <Card>
                  <div className="divide-y divide-surface-100 dark:divide-surface-800">
                    {NOTIFICATION_OPTIONS.map((option) => {
                      const IconComponent = option.icon;
                      return (
                        <div key={option.key} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                          <div className="flex min-w-0 items-start gap-3">
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-100 text-surface-500 dark:bg-surface-800 dark:text-surface-400">
                              <IconComponent className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-surface-800 dark:text-surface-200">
                                {option.label}
                              </p>
                              <p className="mt-0.5 text-xs text-surface-500 dark:text-surface-400">
                                {option.description}
                              </p>
                            </div>
                          </div>
                          <Switch
                            checked={notifications[option.key]}
                            onChange={(value) => toggleNotification(option.key, value)}
                            label={option.label}
                          />
                        </div>
                      );
                    })}
                  </div>
                  <Button
                    className="mt-4"
                    icon={<Check className="h-4 w-4" />}
                    onClick={() => toast.success("Preferências de notificação salvas!")}
                  >
                    Salvar preferências
                  </Button>
                </Card>
              )}

              {section === "aparencia" && (
                <Card>
                  <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">Tema</h3>
                  <p className="mt-0.5 text-xs text-surface-500">
                    Escolha como a plataforma deve ser exibida para você.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {([
                      { id: "claro", label: "Claro", icon: Sun },
                      { id: "escuro", label: "Escuro", icon: Moon },
                      { id: "sistema", label: "Sistema", icon: Monitor },
                    ] as { id: ThemeOption; label: string; icon: LucideIcon }[]).map((option) => {
                      const IconComponent = option.icon;
                      const active = theme === option.id;
                      return (
                        <button
                          key={option.id}
                          onClick={() => {
                            setTheme(option.id);
                            toast.success(`Tema ${option.label.toLowerCase()} selecionado.`);
                          }}
                          className={cn(
                            "rounded-2xl border-2 p-3 text-left transition-all",
                            active
                              ? "border-brand-500 ring-2 ring-brand-500/30"
                              : "border-surface-200 hover:border-brand-300 dark:border-surface-700"
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={cn(
                                "inline-flex items-center gap-1.5 text-sm font-bold",
                                active ? "text-brand-600 dark:text-brand-400" : "text-surface-700 dark:text-surface-300"
                              )}
                            >
                              <IconComponent className="h-4 w-4" />
                              {option.label}
                            </span>
                            <span
                              className={cn(
                                "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                                active ? "border-brand-500 bg-brand-500 text-white" : "border-surface-300 dark:border-surface-600"
                              )}
                            >
                              {active && <Check className="h-3 w-3" />}
                            </span>
                          </div>
                          <div className="mt-3">
                            <ThemePreview mode={option.id} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </Card>
              )}

              {section === "privacidade" && (
                <>
                  <Card>
                    <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">
                      Visibilidade do perfil
                    </h3>
                    <p className="mt-0.5 text-xs text-surface-500">Defina quem pode encontrar e ver seu perfil.</p>
                    <div className="mt-4 inline-flex rounded-xl bg-surface-100 p-1 dark:bg-surface-800">
                      {([
                        { id: "todos", label: "Todos" },
                        { id: "membros", label: "Apenas membros" },
                        { id: "privado", label: "Privado" },
                      ] as { id: VisibilityOption; label: string }[]).map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setVisibility(option.id)}
                          className={cn(
                            "rounded-lg px-4 py-2 text-xs font-semibold transition-all",
                            visibility === option.id
                              ? "bg-white text-brand-700 shadow-sm dark:bg-surface-900 dark:text-brand-300"
                              : "text-surface-500 hover:text-surface-800 dark:text-surface-400"
                          )}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </Card>

                  <Card>
                    <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">
                      Informações visíveis
                    </h3>
                    <div className="mt-2 divide-y divide-surface-100 dark:divide-surface-800">
                      <SettingRow
                        title="Mostrar e-mail"
                        description="Exibe seu e-mail para perfis que você aprovar."
                      >
                        <Switch checked={privacy.email} onChange={(value) => setPrivacy((prev) => ({ ...prev, email: value }))} label="Mostrar e-mail" />
                      </SettingRow>
                      <SettingRow
                        title="Mostrar telefone"
                        description="Exibe seu número para clientes em conversas ativas."
                      >
                        <Switch checked={privacy.phone} onChange={(value) => setPrivacy((prev) => ({ ...prev, phone: value }))} label="Mostrar telefone" />
                      </SettingRow>
                      <SettingRow
                        title="Mostrar valor por hora"
                        description="Exibe sua faixa de preço no perfil público."
                      >
                        <Switch checked={privacy.rate} onChange={(value) => setPrivacy((prev) => ({ ...prev, rate: value }))} label="Mostrar valor por hora" />
                      </SettingRow>
                      <SettingRow
                        title="Aparecer nas buscas"
                        description="Permite que recrutadores encontrem você nos resultados."
                      >
                        <Switch checked={privacy.searchable} onChange={(value) => setPrivacy((prev) => ({ ...prev, searchable: value }))} label="Aparecer nas buscas" />
                      </SettingRow>
                    </div>
                  </Card>

                  <Card>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-surface-400" />
                      <h3 className="text-sm font-bold text-surface-900 dark:text-surface-100">
                        Usuários bloqueados
                      </h3>
                      <Badge variant="neutral">{blockedUsers.length}</Badge>
                    </div>
                    {blockedUsers.length === 0 ? (
                      <p className="mt-4 rounded-xl border border-dashed border-surface-200 p-6 text-center text-sm text-surface-400 dark:border-surface-700">
                        Você não bloqueou ninguém até agora.
                      </p>
                    ) : (
                      <div className="mt-4 divide-y divide-surface-100 dark:divide-surface-800">
                        {blockedUsers.map((user) => (
                          <div key={user.id} className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                            <div className="flex min-w-0 items-center gap-3">
                              <Avatar name={user.name} size="md" />
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-surface-800 dark:text-surface-200">
                                  {user.name}
                                </p>
                                <p className="truncate text-xs text-surface-400">
                                  {user.reason} · {user.blockedAt}
                                </p>
                              </div>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => unblockUser(user)}>
                              Desbloquear
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </Card>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  );
}
