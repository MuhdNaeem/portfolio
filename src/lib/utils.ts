/**
 * Joins truthy class names into a single space-separated string.
 * Kept intentionally lightweight to avoid extra utility dependencies.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
