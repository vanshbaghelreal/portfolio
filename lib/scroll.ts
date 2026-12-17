import { prefersReducedMotion } from "@/lib/utils";

type LenisLike = {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: {
      offset?: number;
      immediate?: boolean;
      duration?: number;
      force?: boolean;
    },
  ) => void;
  stop: () => void;
  start: () => void;
  destroy?: () => void;
};

declare global {
  interface Window {
    __lenis?: LenisLike;
  }
}

let lockCount = 0;

function getNavOffset(): number {
  if (typeof window === "undefined") return -80;
  const value = Number.parseFloat(
    window
      .getComputedStyle(document.documentElement)
      .getPropertyValue("--nav-h"),
  );
  return -(Number.isFinite(value) ? value + 12 : 92);
}

export function scrollToTop(immediate = false) {
  const reduce = prefersReducedMotion();
  const lenis = window.__lenis;
  if (lenis && !reduce) {
    lenis.scrollTo(0, { immediate: immediate || undefined, force: true });
  } else {
    window.scrollTo({
      top: 0,
      behavior: reduce || immediate ? "auto" : "smooth",
    });
  }
  if (window.location.hash) {
    window.history.replaceState(null, "", window.location.pathname);
  }
}

export function scrollToId(id: string, options?: { immediate?: boolean }) {
  if (id === "top") {
    scrollToTop(options?.immediate);
    return;
  }

  const target = document.getElementById(id);
  if (!target) return;

  const reduce = prefersReducedMotion();
  const lenis = window.__lenis;
  if (lenis && !reduce) {
    lenis.scrollTo(target, {
      immediate: options?.immediate || undefined,
      force: true,
    });
  } else {
    const top =
      target.getBoundingClientRect().top + window.scrollY + getNavOffset();
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduce || options?.immediate ? "auto" : "smooth",
    });
  }

  if (window.location.pathname === "/") {
    window.history.replaceState(null, "", `#${id}`);
  }
}

export function scrollToHash(hash: string, immediate = false) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return;
  window.requestAnimationFrame(() => {
    scrollToId(id, { immediate });
  });
}

export function lockScroll() {
  if (typeof document === "undefined") return;
  if (lockCount === 0) {
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }
  lockCount += 1;
}

export function unlockScroll() {
  if (typeof document === "undefined") return;
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    window.__lenis?.start();
  }
}

export function openCommandPalette() {
  window.dispatchEvent(new CustomEvent("portfolio:open-palette"));
}
