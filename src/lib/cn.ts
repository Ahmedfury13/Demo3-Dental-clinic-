/** Tiny className joiner – keeps components readable without extra dependencies. */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}
