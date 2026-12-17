"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/providers/preferences";
import { prefersReducedMotion } from "@/lib/utils";

export function SmoothScroll() {
  const { reducedMotion } = usePreferences();
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    let cancelled = false;
    cleanupRef.current?.();
    cleanupRef.current = null;

    if (reducedMotion || prefersReducedMotion()) {
      if (window.__lenis) {
        window.__lenis.destroy?.();
        window.__lenis = undefined;
      }
      return;
    }

    (async () => {
      try {
        const [{ default: Lenis }, gsapModule] = await Promise.all([
          import("lenis"),
          import("@/lib/gsap"),
        ]);
        if (cancelled) return;

        const { gsap, ScrollTrigger } = gsapModule;
        const lenis = new Lenis({
          duration: 1.05,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.4,
        });

        window.__lenis = lenis as unknown as Window["__lenis"];
        const onScroll = () => ScrollTrigger.update();
        lenis.on("scroll", onScroll);

        const onTick = (time: number) => {
          lenis.raf(time * 1000);
        };
        gsap.ticker.add(onTick);
        gsap.ticker.lagSmoothing(0);

        const onRefresh = () => {
          window.requestAnimationFrame(() => ScrollTrigger.refresh());
        };
        document.fonts?.ready.then(onRefresh).catch(() => undefined);
        window.addEventListener("load", onRefresh, { once: true });
        window.addEventListener("orientationchange", onRefresh);
        window.dispatchEvent(new Event("portfolio:lenis-ready"));

        cleanupRef.current = () => {
          window.removeEventListener("orientationchange", onRefresh);
          lenis.off("scroll", onScroll);
          gsap.ticker.remove(onTick);
          lenis.destroy();
          if (window.__lenis === (lenis as unknown as Window["__lenis"])) {
            window.__lenis = undefined;
          }
        };
      } catch {
        // Smooth scrolling is optional. Native scrolling remains the fallback.
      }
    })();

    return () => {
      cancelled = true;
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, [reducedMotion]);

  return null;
}
