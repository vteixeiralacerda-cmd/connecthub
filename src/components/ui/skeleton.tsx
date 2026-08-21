import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circle" | "card" | "avatar" | "rect";
  count?: number;
}

export function Skeleton({ className, variant = "text", count = 1 }: SkeletonProps) {
  const base = "animate-shimmer bg-gradient-to-r from-surface-200 via-surface-100 to-surface-200 dark:from-surface-800 dark:via-surface-700 dark:to-surface-800 bg-[length:200%_100%] rounded-lg";

  const variants: Record<string, string> = {
    text: "h-4 w-full rounded",
    circle: "h-10 w-10 rounded-full",
    avatar: "h-12 w-12 rounded-full",
    card: "h-40 w-full rounded-2xl",
    rect: "h-24 w-full rounded-xl",
  };

  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={cn(base, variants[variant], className)} />
      ))}
    </div>
  );
}
