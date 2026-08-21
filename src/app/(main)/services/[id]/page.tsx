"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  HelpCircle,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Package,
  RefreshCw,
  Share2,
  ShieldCheck,
  Star,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  MOCK_SERVICES,
  getCategoryName,
  type MockService,
  type MockServicePackage,
  type PackageTier,
} from "@/lib/mock-services";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

function Stars({ value, size = "sm" }: { value: number; size?: "sm" | "md" | "lg" }) {
  const dimension = size === "lg" ? "h-5 w-5" : size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            dimension,
            i < Math.round(value)
              ? "fill-amber-400 text-amber-400"
              : "fill-surface-200 text-surface-200 dark:fill-surface-700 dark:text-surface-700"
          )}
        />
      ))}
    </span>
  );
}

function RatingBreakdown({ service }: { service: MockService }) {
  const total = service.freelancer.totalReviews;
  const baseWeights =
    service.rating >= 4.9
      ? [0.88, 0.08, 0.03, 0.007, 0.003]
      : service.rating >= 4.8
        ? [0.8, 0.13, 0.05, 0.012, 0.008]
        : [0.72, 0.18, 0.07, 0.02, 0.01];

  const counts = baseWeights.map((weight) => Math.max(1, Math.round(total * weight)));
  const difference = total - counts.reduce((sum, count) => sum + count, 0);
  counts[0] += difference;

  return (
    <div className="space-y-1.5">
      {[5, 4, 3, 2, 1].map((stars, index) => {
        const percentage = Math.round((counts[index] / total) * 100);
        return (
          <div key={stars} className="flex items-center gap-2 text-xs">
            <span className="inline-flex w-8 items-center gap-0.5 font-semibold text-surface-600 dark:text-surface-400">
              {stars}
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-100 dark:bg-surface-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="h-full rounded-full bg-amber-400"
              />
            </div>
            <span className="w-9 text-right text-surface-400">{percentage}%</span>
          </div>
        );
      })}
    </div>
  );
}

interface PackageSelectorProps {
  packages: MockServicePackage[];
}

function PackageSelector({ packages }: PackageSelectorProps) {
  const [activeTier, setActiveTier] = useState<PackageTier>("padrao");
  const activePackage = packages.find((pkg) => pkg.tier === activeTier) ?? packages[0];

  function handleOrder() {
    toast.success(`Pedido do ${activePackage.name} enviado! Você será direcionado ao pagamento.`);
  }

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="grid grid-cols-3 gap-1 border-b border-surface-100 p-1.5 dark:border-surface-800">
        {packages.map((pkg) => (
          <button
            key={pkg.tier}
            onClick={() => setActiveTier(pkg.tier)}
            className={cn(
              "relative rounded-xl px-2 py-2.5 text-sm font-bold transition-colors",
              activeTier === pkg.tier
                ? "text-white"
                : "text-surface-500 hover:text-surface-800 dark:text-surface-400 dark:hover:text-surface-200"
            )}
          >
            {activeTier === pkg.tier && (
              <motion.span
                layoutId="package-tab-pill"
                className="absolute inset-0 rounded-xl bg-brand-600 shadow-sm"
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              />
            )}
            <span className="relative z-10">{pkg.name}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activePackage.tier}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="p-5"
        >
          <p className="text-xs font-medium text-surface-400">{activePackage.description}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tracking-tight text-surface-900 dark:text-surface-50">
              {formatCurrency(activePackage.price)}
            </span>
          </div>

          <div className="mt-3 space-y-1.5 text-sm text-surface-600 dark:text-surface-300">
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand-500" />
              Entrega em {activePackage.deliveryDays} dias
            </p>
            <p className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4 text-brand-500" />
              {activePackage.revisions} revisões incluídas
            </p>
          </div>

          <ul className="mt-4 space-y-2 border-t border-surface-100 pt-4 dark:border-surface-800">
            {activePackage.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-surface-700 dark:text-surface-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                {feature}
              </li>
            ))}
          </ul>

          <Button onClick={handleOrder} size="lg" className="mt-5 w-full">
            Encomendar
          </Button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-surface-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            Pagamento protegido até você aprovar a entrega
          </p>
        </motion.div>
      </AnimatePresence>
    </Card>
  );
}

export default function ServiceDetailPage() {
  const params = useParams<{ id: string }>();
  const service = MOCK_SERVICES.find((item) => item.id === params.id);

  const [selectedImage, setSelectedImage] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const relatedServices = useMemo(() => {
    if (!service) return [];
    return MOCK_SERVICES.filter((item) => item.id !== service.id)
      .sort(
        (a, b) =>
          Number(b.categorySlug === service.categorySlug) -
          Number(a.categorySlug === service.categorySlug)
      )
      .slice(0, 3);
  }, [service]);

  if (!service) {
    return (
      <AppLayout>
        <div className="mx-auto max-w-2xl px-4 py-20 text-center">
          <Package className="mx-auto h-14 w-14 text-surface-300 dark:text-surface-700" />
          <h1 className="mt-4 text-2xl font-extrabold text-surface-900 dark:text-surface-100">
            Serviço não encontrado
          </h1>
          <p className="mt-2 text-sm text-surface-500">
            O serviço que você procura não existe ou foi removido do ar.
          </p>
          <Link href="/services" className="mt-6 inline-block">
            <Button icon={<ArrowLeft className="h-4 w-4" />}>Voltar para Serviços</Button>
          </Link>
        </div>
      </AppLayout>
    );
  }

  const cover = service.images[selectedImage] ?? service.images[0];

  function handleContact() {
    toast.success(`Mensagem enviada para ${service!.freelancer.name}!`);
  }

  function handleShare() {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/services/${service!.id}`).catch(() => {});
    }
    toast.success("Link do serviço copiado!");
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-surface-400">
          <Link href="/feed" className="transition-colors hover:text-brand-600">
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/services" className="transition-colors hover:text-brand-600">
            Serviços
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{getCategoryName(service.categorySlug)}</span>
          <ChevronRight className="hidden h-3.5 w-3.5 sm:inline" />
          <span className="max-w-[180px] truncate font-medium text-surface-600 dark:text-surface-300 sm:max-w-[260px]">
            {service.title}
          </span>
        </nav>

        <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 space-y-6">
            <Card padding="none" className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className={cn(
                    "relative flex aspect-video w-full items-center justify-center overflow-hidden bg-gradient-to-br",
                    cover.gradient
                  )}
                >
                  <div className="flex flex-col items-center gap-3 px-8 text-white/95">
                    <ImageIcon className="h-14 w-14 opacity-90" />
                    <span className="text-center text-base font-semibold">{cover.label}</span>
                  </div>
                  <button
                    onClick={handleShare}
                    className="absolute right-4 top-4 rounded-full bg-black/30 p-2.5 backdrop-blur transition-colors hover:bg-black/50"
                    aria-label="Compartilhar serviço"
                  >
                    <Share2 className="h-4 w-4 text-white" />
                  </button>
                  <span className="absolute bottom-4 right-4 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {selectedImage + 1}/{service.images.length}
                  </span>
                </motion.div>
              </AnimatePresence>

              <div className="flex gap-3 p-4">
                {service.images.map((image, index) => (
                  <button
                    key={image.label}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      "relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br transition-all sm:h-20 sm:w-32",
                      image.gradient,
                      selectedImage === index
                        ? "ring-2 ring-brand-500 ring-offset-2 ring-offset-white dark:ring-offset-surface-900"
                        : "opacity-60 hover:opacity-100"
                    )}
                    aria-label={`Ver imagem ${index + 1}`}
                  >
                    <span className="flex h-full w-full items-center justify-center px-2 text-center text-[10px] font-semibold leading-tight text-white/95">
                      {image.label.split("—")[0]}
                    </span>
                  </button>
                ))}
              </div>
            </Card>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary" size="md">
                  {getCategoryName(service.categorySlug)}
                </Badge>
                <Badge variant="success" dot>
                  Disponível para novos projetos
                </Badge>
              </div>
              <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-surface-900 dark:text-surface-50 sm:text-3xl">
                {service.title}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-surface-500 dark:text-surface-400">
                <span className="inline-flex items-center gap-1.5">
                  <Stars value={service.rating} />
                  <strong className="text-surface-900 dark:text-surface-100">
                    {service.rating.toFixed(1)}
                  </strong>
                  ({service.freelancer.totalReviews} avaliações)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  {service.totalOrders} pedidos entregues
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {service.freelancer.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  Entrega a partir de {service.deliveryTime} dias
                </span>
              </div>
            </div>

            <Card padding="md">
              <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                Sobre este serviço
              </h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-surface-600 dark:text-surface-300">
                {service.description.split("\n\n").map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Card>

            <Card padding="md">
              <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                O que está incluso
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-surface-700 dark:text-surface-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/40">
                      <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Card>

            <Card padding="md">
              <div className="flex flex-col gap-6 md:flex-row md:items-start">
                <div className="shrink-0 rounded-2xl bg-surface-50 p-5 text-center dark:bg-surface-800/60 md:w-52">
                  <p className="text-4xl font-extrabold text-surface-900 dark:text-surface-50">
                    {service.rating.toFixed(1)}
                  </p>
                  <div className="mt-1.5 flex justify-center">
                    <Stars value={service.rating} size="md" />
                  </div>
                  <p className="mt-1 text-xs text-surface-400">
                    {service.freelancer.totalReviews} avaliações verificadas
                  </p>
                  <div className="mt-4 border-t border-surface-200 pt-4 dark:border-surface-700">
                    <RatingBreakdown service={service} />
                  </div>
                </div>

                <div className="min-w-0 flex-1 space-y-4">
                  {service.reviews.map((review, index) => (
                    <motion.div
                      key={review.id}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.06 }}
                      className="rounded-2xl border border-surface-100 p-4 dark:border-surface-800"
                    >
                      <div className="flex items-start gap-3">
                        <Avatar name={review.author} size="md" />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2">
                            <p className="text-sm font-bold text-surface-900 dark:text-surface-100">
                              {review.author}
                            </p>
                            <BadgeCheck className="h-4 w-4 text-brand-500" />
                            <span className="ml-auto text-xs text-surface-400">{review.date}</span>
                          </div>
                          <p className="truncate text-xs text-surface-400">
                            {review.authorTitle} • {review.location}
                          </p>
                          <div className="mt-1.5 flex items-center gap-2">
                            <Stars value={review.rating} />
                            <Badge variant="neutral">{review.packageName}</Badge>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-surface-600 dark:text-surface-300">
                            {review.comment}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>

            <Card padding="md">
              <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                Perguntas frequentes
              </h2>
              <div className="mt-4 divide-y divide-surface-100 dark:divide-surface-800">
                {service.faq.map((item, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div key={item.question}>
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left"
                      >
                        <span className="flex items-start gap-2.5 text-sm font-semibold text-surface-800 dark:text-surface-200">
                          <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                          {item.question}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-surface-400 transition-transform duration-300",
                            isOpen && "rotate-180"
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="pb-4 pl-7 pr-8 text-sm leading-relaxed text-surface-500 dark:text-surface-400">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          <aside className="min-w-0">
            <div className="sticky top-20 space-y-5">
              <Card padding="md">
                <div className="flex items-start gap-4">
                  <Avatar name={service.freelancer.name} size="xl" showOnline isOnline />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 truncate text-base font-bold text-surface-900 dark:text-surface-100">
                      {service.freelancer.name}
                      <BadgeCheck className="h-4 w-4 shrink-0 text-brand-500" />
                    </p>
                    <p className="line-clamp-2 text-xs text-surface-500 dark:text-surface-400">
                      {service.freelancer.title}
                    </p>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <Stars value={service.freelancer.rating} />
                      <span className="text-xs font-bold text-surface-700 dark:text-surface-300">
                        {service.freelancer.rating.toFixed(1)}
                      </span>
                      <span className="text-xs text-surface-400">
                        ({service.freelancer.totalReviews})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-surface-50 p-3 text-center dark:bg-surface-800/60">
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-surface-400">Localização</p>
                    <p className="mt-0.5 text-xs font-semibold text-surface-700 dark:text-surface-300">
                      {service.freelancer.location}
                    </p>
                  </div>
                  <div className="border-l border-surface-200 dark:border-surface-700">
                    <p className="text-[11px] uppercase tracking-wide text-surface-400">Membro</p>
                    <p className="mt-0.5 text-xs font-semibold text-surface-700 dark:text-surface-300">
                      {service.freelancer.memberSince.replace("Membro desde ", "")}
                    </p>
                  </div>
                </div>

                <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  {service.freelancer.responseTime}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Link href="/network">
                    <Button variant="outline" className="w-full">
                      Ver perfil
                    </Button>
                  </Link>
                  <Button icon={<MessageCircle className="h-4 w-4" />} onClick={handleContact}>
                    Contatar
                  </Button>
                </div>
                <p className="mt-3 text-center text-[11px] text-surface-400">
                  {service.freelancer.memberSince}
                </p>
              </Card>

              <PackageSelector packages={service.packages} />
            </div>
          </aside>
        </div>

        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-surface-900 dark:text-surface-100">
              Serviços relacionados
            </h2>
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400"
            >
              Ver todos
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((related, index) => (
              <motion.div
                key={related.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Link href={`/services/${related.id}`} className="block h-full">
                  <Card padding="none" hover className="group h-full overflow-hidden !cursor-pointer">
                    <div
                      className={cn(
                        "flex h-28 w-full items-center justify-center overflow-hidden bg-gradient-to-br transition-transform duration-500 group-hover:scale-[1.03]",
                        related.images[0].gradient
                      )}
                    >
                      <span className="px-6 text-center text-xs font-semibold text-white/95">
                        {related.images[0].label}
                      </span>
                    </div>
                    <div className="p-4">
                      <Badge variant="neutral">{getCategoryName(related.categorySlug)}</Badge>
                      <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-snug text-surface-900 transition-colors group-hover:text-brand-600 dark:text-surface-100">
                        {related.title}
                      </h3>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-base font-extrabold text-surface-900 dark:text-surface-100">
                          {formatCurrency(related.price)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-surface-500 dark:text-surface-400">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {related.rating.toFixed(1)}
                          <span className="text-surface-400">({related.totalOrders})</span>
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
