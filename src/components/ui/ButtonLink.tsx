import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md";

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 whitespace-nowrap select-none";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-foreground border border-transparent hover:bg-accent-hover shadow-xs",
  secondary:
    "bg-surface text-ink-primary border border-border-subtle hover:border-border-strong hover:bg-subtle",
  ghost:
    "bg-transparent text-ink-secondary border border-transparent hover:bg-subtle hover:text-ink-primary",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
};

export function getButtonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
): string {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
}

type ActionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
};

export function ActionLink({
  variant = "primary",
  size = "md",
  external = false,
  className,
  rel,
  target,
  ...props
}: ActionLinkProps) {
  return (
    <a
      target={external ? (target ?? "_blank") : target}
      rel={external ? (rel ?? "noopener noreferrer") : rel}
      className={getButtonClasses(variant, size, className)}
      {...props}
    />
  );
}

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ActionButton({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={cn(getButtonClasses(variant, size, className), "cursor-pointer")}
      {...props}
    />
  );
}
