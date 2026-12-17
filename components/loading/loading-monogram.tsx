"use client";

import { useEffect, useId, useRef } from "react";

type LoadingMonogramProps = {
  reduced?: boolean;
  onIntroComplete?: () => void;
};

/**
 * Staged VB monogram built from the same geometric language as the brand.
 * V rises through a vertical mask, B enters through a horizontal mask, then
 * the dot, orbital line and supporting typography resolve.
 */
export function LoadingMonogram({
  reduced = false,
  onIntroComplete,
}: LoadingMonogramProps) {
  const uidSource = useId();
  const uid = uidSource.replace(/[^a-zA-Z0-9]/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const vGroupRef = useRef<SVGGElement>(null);
  const bGroupRef = useRef<SVGGElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const orbitRef = useRef<SVGPathElement>(null);
  const supportRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (reduced) {
      onIntroComplete?.();
      return;
    }

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    (async () => {
      try {
        const { gsap } = await import("@/lib/gsap");
        if (cancelled) return;

        const ctx = gsap.context(() => {
          gsap.set(vGroupRef.current, { x: 0, y: 0, yPercent: 118 });
          gsap.set(bGroupRef.current, { x: 0, y: 0, xPercent: -122 });
          gsap.set(dotRef.current, {
            x: 0,
            y: 0,
            scale: 0,
            opacity: 0,
            svgOrigin: "284 44",
          });
          gsap.set(orbitRef.current, { strokeDashoffset: 1 });
          gsap.set(supportRef.current, { x: 0, opacity: 0, y: 14 });

          gsap
            .timeline({
              defaults: { ease: "power3.out" },
              onComplete: () => onIntroComplete?.(),
            })
            .to(
              vGroupRef.current,
              { x: 0, y: 0, yPercent: 0, duration: 0.5, ease: "power4.out" },
              0,
            )
            .to(
              bGroupRef.current,
              { x: 0, y: 0, xPercent: 0, duration: 0.5, ease: "power4.out" },
              0.12,
            )
            .to(
              dotRef.current,
              {
                scale: 1,
                opacity: 1,
                duration: 0.48,
                ease: "back.out(2.2)",
              },
              0.36,
            )
            .to(
              orbitRef.current,
              { strokeDashoffset: 0, duration: 0.72, ease: "power2.inOut" },
              0.26,
            )
            .to(supportRef.current, { opacity: 1, y: 0, duration: 0.46 }, 0.52);
        }, rootRef.current ?? undefined);

        cleanup = () => ctx.revert();
      } catch {
        onIntroComplete?.();
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [onIntroComplete, reduced]);

  return (
    <div ref={rootRef} className="loading-monogram">
      <div className="loading-monogram__mark">
        <svg
          className="loading-monogram__svg"
          viewBox="0 0 320 232"
          role="img"
          aria-label="VB monogram"
        >
          <defs>
            <clipPath id={`vb-mask-v-${uid}`}>
              <rect x="0" y="0" width="134" height="232" />
            </clipPath>
            <clipPath id={`vb-mask-b-${uid}`}>
              <rect x="112" y="0" width="174" height="232" />
            </clipPath>
          </defs>

          <path
            ref={orbitRef}
            className="loading-monogram__orbit"
            d="M 30 116 A 130 98 0 1 1 290 116 A 130 98 0 1 1 30 116"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="0"
          />

          <g clipPath={`url(#vb-mask-v-${uid})`}>
            <g
              ref={vGroupRef}
              className="loading-monogram__letter-group loading-monogram__letter-group--v"
            >
              <text className="loading-monogram__letter" x="20" y="184">
                V
              </text>
            </g>
          </g>

          <g clipPath={`url(#vb-mask-b-${uid})`}>
            <g
              ref={bGroupRef}
              className="loading-monogram__letter-group loading-monogram__letter-group--b"
            >
              <text className="loading-monogram__letter" x="122" y="184">
                B
              </text>
            </g>
          </g>

          <circle
            ref={dotRef}
            className="loading-monogram__dot"
            cx="284"
            cy="44"
            r="9"
          />
        </svg>
      </div>

      <p ref={supportRef} className="loading-monogram__support mono">
        <span>Built with curiosity.</span>
        <span>Designed with purpose.</span>
      </p>
    </div>
  );
}
