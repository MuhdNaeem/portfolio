import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TagVariant = "default" | "accent" | "outline";

type TagProps = {
  variant?: TagVariant;
  className?: string;
  children: ReactNode;
};

const variantClasses: Record<TagVariant, string> = {
  default:
    "border-border-subtle bg-subtle text-ink-secondary",
  accent:
    "border-accent-border bg-accent-soft text-accent",
  outline:
    "border-border-subtle bg-transparent text-ink-secondary",
};

export function Tag({
  variant = "default",
  className,
  children,
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs font-medium leading-none tracking-tight",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
