import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  color?: "brand" | "success" | "warning" | "danger" | "accent";
  showLabel?: boolean;
  className?: string;
}

const colorMap: Record<string, string> = {
  brand: "bg-brand-500",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500",
  accent: "bg-accent-500",
};

const sizeMap: Record<string, string> = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

export function Progress({ value, max = 100, size = "md", color = "brand", showLabel, className }: ProgressProps) {
  const percent = Math.min(Math.round((value / max) * 100), 100);
  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-medium text-surface-500">{percent}%</span>
        </div>
      )}
      <div className={cn("w-full rounded-full bg-surface-200 dark:bg-surface-800 overflow-hidden", sizeMap[size])}>
        <div
          className={cn("h-full rounded-full transition-all duration-500 ease-out", colorMap[color])}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
