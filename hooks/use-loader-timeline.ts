"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

type LoaderTimelineOptions = {
  rootRef: RefObject<HTMLDivElement | null>;
  mode: "full" | "short" | null;
  reduced: boolean;
  ready: boolean;
  onReveal: () => void;
  onComplete: () => void;
};

const FALLBACK_EXIT_MS = 1600;
const REDUCED_EXIT_MS = 240;

/**
 * Builds the loader's GSAP choreography.
 *
 * Intro: VB monogram -> kinetic words -> final name. The short mode skips
 * the intermediate words for returning visitors. The exit covers the loader
 * with two blue panels, reveals the hero underneath, then opens vertically.
 *
 * All timelines are created inside a gsap.context scoped to the loader so
 * they are reverted on unmount. Every path has a bounded timeout.
 */
export function useLoaderTimeline({
  rootRef,
  mode,
  reduced,
  ready,
  onReveal,
  onComplete,
}: LoaderTimelineOptions) {
  const [introDone, setIntroDone] = useState(false);
  const [exiting, setExiting] = useState(false);

  const introDoneRef = useRef(false);
  const exitingRef = useRef(false);
  const revealRef = useRef(onReveal);
  const completeRef = useRef(onComplete);

  useEffect(() => {
    revealRef.current = onReveal;
    completeRef.current = onComplete;
  }, [onReveal, onComplete]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || mode === null || reduced) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    const finishIntro = () => {
      if (cancelled || introDoneRef.current) return;
      introDoneRef.current = true;
      setIntroDone(true);
    };

    const run = async () => {
      try {
        const { gsap } = await import("@/lib/gsap");
        if (cancelled) return;

        const ctx = gsap.context(() => {
          const monogram = root.querySelector<HTMLElement>(".loader-monogram");
          const v = root.querySelector<SVGGElement>("[data-loader-v]");
          const b = root.querySelector<SVGGElement>("[data-loader-b]");
          const dot = root.querySelector<SVGCircleElement>("[data-loader-dot]");
          const orbitLine = root.querySelector<SVGPathElement>(
            "[data-loader-orbit-line]",
          );
          const track = root.querySelector<HTMLElement>("[data-kinetic-track]");
          const wordInners = gsap.utils.toArray<HTMLElement>(
            "[data-kinetic-word]",
          );
          const nameInners = gsap.utils.toArray<HTMLElement>(
            "[data-kinetic-name]",
          );
          const [build, create, explore] = wordInners;

          gsap.set(monogram, { x: 0, y: 0, yPercent: 0, opacity: 1, scale: 1 });
          gsap.set(v, { x: 0, y: 0, yPercent: 118 });
          gsap.set(b, { x: 0, y: 0, xPercent: -122 });
          gsap.set(dot, {
            x: 0,
            y: 0,
            scale: 0,
            opacity: 0,
            svgOrigin: "284 44",
          });
          gsap.set(orbitLine, { strokeDashoffset: 1 });
          gsap.set(wordInners, { letterSpacing: "0.02em" });
          gsap.set(nameInners, { x: 0, y: 0, yPercent: 112 });

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            onComplete: finishIntro,
          });

          if (mode === "short") {
            gsap.set(track, { x: 0, y: 0, yPercent: -75, opacity: 0 });
            gsap.set(nameInners, { letterSpacing: "-0.065em" });

            tl.to(
              v,
              {
                x: 0,
                y: 0,
                yPercent: 0,
                duration: 0.32,
                ease: "power4.out",
              },
              0,
            )
              .to(
                b,
                {
                  x: 0,
                  y: 0,
                  xPercent: 0,
                  duration: 0.32,
                  ease: "power4.out",
                },
                0.04,
              )
              .to(
                dot,
                {
                  scale: 1,
                  opacity: 1,
                  duration: 0.3,
                  ease: "back.out(2.2)",
                },
                0.14,
              )
              .to(
                orbitLine,
                { strokeDashoffset: 0, duration: 0.42, ease: "power2.inOut" },
                0.08,
              )
              .to(
                monogram,
                {
                  yPercent: -28,
                  opacity: 0,
                  duration: 0.22,
                  ease: "power2.in",
                },
                0.3,
              )
              .to(track, { opacity: 1, duration: 0.18, ease: "power1.out" }, 0.38)
              .to(
                nameInners,
                {
                  x: 0,
                  y: 0,
                  yPercent: 0,
                  duration: 0.36,
                  ease: "power4.out",
                  stagger: 0.05,
                },
                0.4,
              );
            return;
          }

          gsap.set(track, { x: 0, y: 0, yPercent: 25, opacity: 1 });

          tl.to(
            v,
            {
              x: 0,
              y: 0,
              yPercent: 0,
              duration: 0.5,
              ease: "power4.out",
            },
            0,
          )
            .to(
              b,
              {
                x: 0,
                y: 0,
                xPercent: 0,
                duration: 0.5,
                ease: "power4.out",
              },
              0.1,
            )
            .to(
              dot,
              {
                scale: 1,
                opacity: 1,
                duration: 0.44,
                ease: "back.out(2.2)",
              },
              0.28,
            )
            .to(
              orbitLine,
              { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" },
              0.16,
            )
            .to(
              monogram,
              {
                yPercent: -26,
                opacity: 0,
                scale: 0.96,
                duration: 0.24,
                ease: "power2.in",
              },
              0.5,
            )
            .to(
              track,
              { yPercent: 0, duration: 0.32, ease: "power4.out" },
              0.74,
            )
            .to(
              build,
              { letterSpacing: "-0.055em", duration: 0.36 },
              0.74,
            )
            .to(
              track,
              { yPercent: -25, duration: 0.32, ease: "power4.inOut" },
              1.14,
            )
            .to(
              create,
              { letterSpacing: "-0.055em", duration: 0.36 },
              1.14,
            )
            .to(
              track,
              { yPercent: -50, duration: 0.32, ease: "power4.inOut" },
              1.54,
            )
            .to(
              explore,
              { letterSpacing: "-0.055em", duration: 0.36 },
              1.54,
            )
            .to(
              track,
              { yPercent: -75, duration: 0.34, ease: "power4.inOut" },
              1.94,
            )
            .to(
              nameInners,
              {
                x: 0,
                y: 0,
                yPercent: 0,
                duration: 0.34,
                ease: "power4.out",
                stagger: 0.06,
              },
              2.04,
            )
            .to(
              nameInners,
              { letterSpacing: "-0.067em", duration: 0.38 },
              2.04,
            );
        }, root);

        cleanup = () => ctx.revert();
      } catch {
        finishIntro();
      }
    };

    void run();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [mode, reduced, rootRef]);

  const introReady = reduced || introDone;

  useEffect(() => {
    if (!ready || !introReady || exitingRef.current) return;
    const root = rootRef.current;
    if (!root) return;

    exitingRef.current = true;
    setExiting(true);

    let cancelled = false;
    let completed = false;
    let fallbackTimer = 0;
    let reducedTimer = 0;
    let cleanup: (() => void) | null = null;

    const finish = () => {
      if (cancelled || completed) return;
      completed = true;
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(reducedTimer);
      completeRef.current();
    };

    if (reduced) {
      revealRef.current();
      reducedTimer = window.setTimeout(finish, REDUCED_EXIT_MS);
      return () => {
        cancelled = true;
        window.clearTimeout(reducedTimer);
      };
    }

    fallbackTimer = window.setTimeout(() => {
      if (cancelled || completed) return;
      revealRef.current();
      finish();
    }, FALLBACK_EXIT_MS);

    const runExit = async () => {
      try {
        const { gsap } = await import("@/lib/gsap");
        if (cancelled) return;

        const ctx = gsap.context(() => {
          const backdrop = root.querySelector<HTMLElement>(
            "[data-loader-backdrop]",
          );
          const top = root.querySelector<HTMLElement>(
            "[data-curtain-panel='top']",
          );
          const bottom = root.querySelector<HTMLElement>(
            "[data-curtain-panel='bottom']",
          );
          if (!top || !bottom) return;

          gsap.set(top, { x: 0, y: 0, yPercent: -102 });
          gsap.set(bottom, { x: 0, y: 0, yPercent: 102 });

          const tl = gsap.timeline({ onComplete: finish });

          // Close: both electric-blue panels sweep toward the center.
          tl.to(
            top,
            { yPercent: 0, duration: 0.26, ease: "power4.inOut" },
            0,
          )
            .to(
              bottom,
              { yPercent: 0, duration: 0.26, ease: "power4.inOut" },
              0,
            )
            .set(backdrop, { opacity: 0 }, 0.27)
            .add(() => {
              if (!cancelled) revealRef.current();
            }, 0.3)
            // Open: the panels separate vertically to uncover the hero.
            .to(
              top,
              { yPercent: -102, duration: 0.44, ease: "power4.inOut" },
              0.3,
            )
            .to(
              bottom,
              { yPercent: 102, duration: 0.44, ease: "power4.inOut" },
              0.3,
            );
        }, root);

        cleanup = () => ctx.revert();
      } catch {
        if (cancelled) return;
        revealRef.current();
        reducedTimer = window.setTimeout(finish, REDUCED_EXIT_MS);
      }
    };

    void runExit();

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(reducedTimer);
      cleanup?.();
    };
  }, [introReady, ready, reduced, rootRef]);

  return { introDone: introReady, exiting };
}
