"use client";

import * as React from "react";
import { cn, getInitials } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  alt?: string;
  name: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  showOnline?: boolean;
  isOnline?: boolean;
  className?: string;
}

const sizeMap: Record<string, string> = {
  xs: "w-6 h-6 text-[10px]",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
  "2xl": "w-24 h-24 text-2xl",
};

const dotSizeMap: Record<string, string> = {
  xs: "w-1.5 h-1.5",
  sm: "w-2 h-2",
  md: "w-2.5 h-2.5",
  lg: "w-3 h-3",
  xl: "w-3.5 h-3.5",
  "2xl": "w-4 h-4",
};

const colors = [
  "bg-brand-500",
  "bg-accent-500",
  "bg-emerald-500",
  "bg-violet-500",
  "bg-rose-500",
  "bg-cyan-500",
  "bg-amber-500",
  "bg-indigo-500",
];

function getColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt, name, size = "md", showOnline, isOnline, className, ...props }, ref) => {
    const initials = getInitials(name);
    const bgColor = getColorFromName(name);

    return (
      <div ref={ref} className={cn("relative inline-flex shrink-0", className)} {...props}>
        {src ? (
          <img
            src={src}
            alt={alt || name}
            className={cn("rounded-full object-cover border-2 border-white dark:border-surface-800 shadow-sm", sizeMap[size])}
          />
        ) : (
          <div
            className={cn(
              "rounded-full flex items-center justify-center font-bold text-white border-2 border-white dark:border-surface-800 shadow-sm",
              sizeMap[size],
              bgColor
            )}
          >
            {initials}
          </div>
        )}
        {showOnline && (
          <span
            className={cn(
              "absolute bottom-0 right-0 rounded-full border-2 border-white dark:border-surface-900",
              dotSizeMap[size],
              isOnline ? "bg-emerald-500" : "bg-surface-300 dark:bg-surface-600"
            )}
          />
        )}
      </div>
    );
  }
);
Avatar.displayName = "Avatar";

export { Avatar };
