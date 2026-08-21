"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "accent" | "danger" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  asChild?: boolean;
  href?: string;
}

const variantStyles: Record<string, string> = {
  primary: "bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white shadow-sm hover:shadow-md",
  secondary: "bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-200 border border-surface-200 dark:border-surface-700",
  ghost: "hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-400",
  accent: "bg-accent-500 hover:bg-accent-600 text-white shadow-sm hover:shadow-md",
  danger: "bg-danger-500 hover:bg-danger-600 text-white shadow-sm",
  outline: "border-2 border-surface-200 dark:border-surface-700 hover:border-brand-500 dark:hover:border-brand-500 text-surface-700 dark:text-surface-300 hover:text-brand-600 dark:hover:text-brand-400",
};

const sizeStyles: Record<string, string> = {
  sm: "px-3 py-1.5 text-sm gap-1.5 rounded-lg",
  md: "px-5 py-2.5 text-sm gap-2 rounded-xl",
  lg: "px-6 py-3 text-base gap-2.5 rounded-xl",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, icon, iconRight, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : icon}
        {children}
        {iconRight}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
export type { ButtonProps };
