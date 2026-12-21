import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  as?: ElementType;
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
};

const paddingClasses: Record<NonNullable<CardProps["padding"]>, string> = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export function Card({
  as: Component = "div",
  interactive = false,
  padding = "md",
  className,
  children,
}: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-xl border border-border-subtle bg-surface shadow-[var(--shadow-card)]",
        interactive &&
          "transition-[border-color,box-shadow,transform] duration-200 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)]",
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </Component>
  );
}
