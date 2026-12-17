"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/utils";

export type RevealState = "idle" | "pending" | "in";

/**
 * Progressive reveal state. Content renders visible by default and stays
 * visible when JavaScript is unavailable. Once hydrated, off-screen elements
 * are hidden just before paint and revealed by IntersectionObserver.
 */
export function useRevealState<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.16,
): { ref: React.RefObject<T | null>; state: RevealState } {
  const ref = useRef<T | null>(null);
  const [state, setState] = useState<RevealState>("idle");

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (prefersReducedMotion()) {
      const frame = window.requestAnimationFrame(() => setState("in"));
      return () => window.cancelAnimationFrame(frame);
    }

    const rect = element.getBoundingClientRect();
    const viewport = window.innerHeight || 800;

    if (rect.top < viewport * 0.94 && rect.bottom > 0) {
      setState("in");
      return;
    }

    if (rect.bottom <= 0) {
      setState("in");
      return;
    }

    setState("pending");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("in");
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -7% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, state };
}
