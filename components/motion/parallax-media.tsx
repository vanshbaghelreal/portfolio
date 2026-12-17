"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePreferences } from "@/components/providers/preferences";
import { prefersReducedMotion } from "@/lib/utils";

type ParallaxMediaProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function ParallaxMedia({
  children,
  className,
  strength = 7,
}: ParallaxMediaProps) {
  const { reducedMotion } = usePreferences();
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || prefersReducedMotion()) return;
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    (async () => {
      try {
        const { gsap } = await import("@/lib/gsap");
        if (cancelled) return;
        ctx = gsap.context(() => {
          gsap.fromTo(
            inner,
            { yPercent: -strength },
            {
              yPercent: strength,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }, wrap);
      } catch {
        // Static media remains visible if the animation fails.
      }
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reducedMotion, strength]);

  return (
    <div ref={wrapRef} className={className ? `parallax-media ${className}` : "parallax-media"}>
      <div ref={innerRef} className="parallax-media__inner">
        {children}
      </div>
    </div>
  );
}
