export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function prefersReducedMotion(): boolean {
  if (typeof document === "undefined") return false;
  const attr = document.documentElement.dataset.reducedMotion;
  if (attr === "true") return true;
  if (attr === "false") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function padNumber(value: number, length = 2): string {
  return String(value).padStart(length, "0");
}
