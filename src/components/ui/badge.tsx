import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "success" | "warning" | "danger" | "neutral";
  size?: "sm" | "md";
  dot?: boolean;
  className?: string;
}

const variantStyles: Record<string, string> = {
  primary: "bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300",
  success: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300",
  warning: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300",
  danger: "bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300",
  neutral: "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400",
};

const dotStyles: Record<string, string> = {
  primary: "bg-brand-500",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500",
  neutral: "bg-surface-500",
};

export function Badge({ children, variant = "primary", size = "sm", dot, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm",
        variantStyles[variant],
        className
      )}
    >
      {dot && <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5", dotStyles[variant])} />}
      {children}
    </span>
  );
}
