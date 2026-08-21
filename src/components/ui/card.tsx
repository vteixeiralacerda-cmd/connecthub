import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingMap: Record<string, string> = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({ children, hover, padding = "md", className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 rounded-2xl shadow-soft",
        hover && "hover:shadow-medium hover:border-brand-200 dark:hover:border-brand-800 transition-all duration-300 cursor-pointer",
        paddingMap[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
