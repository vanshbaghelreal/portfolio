"use client";

import { useEffect, useId, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const MARQUEE_BLOCK =
  "DEVELOPER • CREATIVE TECHNOLOGIST • BUILDER • SOFTWARE ENGINEERING • CYBERSECURITY ENTHUSIAST • ";

const MARQUEE_TEXT = MARQUEE_BLOCK.repeat(7);
const MARQUEE_PATH =
  "M -180 210 C 140 50 410 40 680 170 C 900 276 1120 290 1400 142 C 1570 52 1700 58 1840 120";

/**
 * Curved editorial ribbon behind the kinetic words. It echoes the hero ribbon
 * and moves slowly with a measured GSAP textPath loop.
 */
export function LoadingMarquee() {
  const reducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pathId = `loader-marquee-path-${uid}`;
  const pathRef = useRef<SVGTextPathElement>(null);
  const measureRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const textPath = pathRef.current;
    const measure = measureRef.current;
    if (!textPath || !measure) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    const start = async () => {
      if (cancelled) return;
      try {
        const { gsap } = await import("@/lib/gsap");
        if (cancelled) return;

        const blockLength = measure.getComputedTextLength();
        if (!blockLength) return;

        const ctx = gsap.context(() => {
          gsap.set(textPath, { attr: { startOffset: 0 } });
          gsap.to(textPath, {
            attr: { startOffset: -blockLength },
            duration: 38,
            ease: "none",
            repeat: -1,
          });
        });

        cleanup = () => ctx.revert();
      } catch {
        // The marquee stays static if GSAP cannot load.
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(start).catch(start);
    } else {
      void start();
    }

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [reducedMotion]);

  return (
    <div className="cinematic-loader__marquee" aria-hidden="true">
      <svg
        className="cinematic-loader__marquee-svg"
        viewBox="0 0 1440 360"
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
      >
        <defs>
          <path id={pathId} d={MARQUEE_PATH} />
        </defs>

        <path
          d={MARQUEE_PATH}
          fill="none"
          stroke="var(--loader-band)"
          strokeWidth="44"
        />
        <path
          d={MARQUEE_PATH}
          fill="none"
          stroke="var(--loader-line)"
          strokeWidth="1"
          transform="translate(0 -22)"
        />
        <path
          d={MARQUEE_PATH}
          fill="none"
          stroke="var(--loader-line)"
          strokeWidth="1"
          transform="translate(0 22)"
        />

        <text
          ref={measureRef}
          className="cinematic-loader__marquee-measure"
          aria-hidden="true"
        >
          {MARQUEE_BLOCK}
        </text>

        <text className="cinematic-loader__marquee-text" dy="5">
          <textPath
            ref={pathRef}
            href={`#${pathId}`}
            startOffset="0"
            data-loader-marquee-textpath
          >
            {MARQUEE_TEXT}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
