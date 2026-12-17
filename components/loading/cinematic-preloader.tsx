"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatedMonogram } from "@/components/loading/animated-monogram";
import { KineticTypography } from "@/components/loading/kinetic-typography";
import { LoadingCurtain } from "@/components/loading/loading-curtain";
import { LoadingMarquee } from "@/components/loading/loading-marquee";
import { LoadingOrbit } from "@/components/loading/loading-orbit";
import { RollingCounter } from "@/components/loading/rolling-counter";
import { useLoadingState } from "@/components/loading/loading-provider";
import { useInitialReadiness } from "@/hooks/use-initial-readiness";
import { useLoaderTimeline } from "@/hooks/use-loader-timeline";
import { useLoadingProgress } from "@/hooks/use-loading-progress";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { lockScroll, unlockScroll } from "@/lib/scroll";

const HARD_FAILSAFE_MS = 6400;

const MARKS = ["tl", "tr", "bl", "br"] as const;

/**
 * "Curiosity into Creation" — the signature first-visit loading experience.
 *
 * One GSAP master flow moves from the VB monogram through kinetic typography
 * to the final name, then closes an electric-blue curtain and opens it around
 * the portrait hero. Real readiness gates the exit; nothing can trap a visit.
 */
export function CinematicPreloader() {
  const { mode, markSeen } = useLoadingState();
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const announcedRef = useRef(false);

  const reducedMotion = useReducedMotion();
  const readiness = useInitialReadiness(visible);
  const progress = useLoadingProgress(readiness.progress);

  const handleReveal = useCallback(() => {
    if (announcedRef.current) return;
    announcedRef.current = true;
    const root = document.documentElement;
    root.classList.add("preloader-done");
    window.dispatchEvent(new Event("portfolio:preloader-complete"));
  }, []);

  const handleComplete = useCallback(() => {
    document.documentElement.classList.add("preloader-seen");
    markSeen();
    setVisible(false);
  }, [markSeen]);

  const { introDone, exiting } = useLoaderTimeline({
    rootRef,
    mode,
    reduced: reducedMotion,
    ready: readiness.ready,
    onReveal: handleReveal,
    onComplete: handleComplete,
  });

  useEffect(() => {
    if (!visible) return;
    lockScroll();
    return () => unlockScroll();
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      if (!announcedRef.current) handleReveal();
      handleComplete();
    }, HARD_FAILSAFE_MS);

    return () => window.clearTimeout(timer);
  }, [handleComplete, handleReveal, visible]);

  if (!visible) return null;

  const awaitingIntro = readiness.ready && !introDone;
  const displayProgress =
    readiness.ready && introDone
      ? 100
      : awaitingIntro
        ? Math.min(96, progress)
        : progress;
  const label = awaitingIntro
    ? "Preparing experience"
    : readiness.ready || displayProgress >= 100
      ? "Ready to explore"
      : readiness.label;
  const barScale = Math.max(0, Math.min(100, displayProgress)) / 100;

  return (
    <div
      ref={rootRef}
      className="cinematic-loader"
      data-mode={mode ?? "full"}
      data-exit={exiting ? "true" : "false"}
      data-reduced={reducedMotion ? "true" : "false"}
      aria-busy={!exiting}
      aria-label="Loading Vansh Baghel portfolio"
    >
      <LoadingCurtain />

      <div className="cinematic-loader__backdrop" data-loader-backdrop>
        <div className="cinematic-loader__grid" aria-hidden="true" />
        <div className="cinematic-loader__grain" aria-hidden="true" />
        <LoadingOrbit />

        {MARKS.map((position) => (
          <span
            key={position}
            className={`cinematic-loader__mark cinematic-loader__mark--${position}`}
            aria-hidden="true"
          />
        ))}

        <div className="cinematic-loader__content" data-loader-content>
          <header className="cinematic-loader__top">
            <div className="cinematic-loader__brand">
              <span className="cinematic-loader__vb" aria-hidden="true">
                VB
                <i>.</i>
              </span>
              <span className="cinematic-loader__brand-copy mono">
                Vansh Baghel / Digital Experience
              </span>
            </div>
            <span className="cinematic-loader__top-right mono">
              Portfolio / 2026
            </span>
          </header>

          <div className="cinematic-loader__stage">
            <LoadingMarquee />
            <div className="cinematic-loader__center">
              <AnimatedMonogram />
              <KineticTypography />
            </div>
          </div>

          <footer className="cinematic-loader__bottom">
            <div className="cinematic-loader__status" aria-hidden="true">
              <span className="cinematic-loader__pulse" />
              <span className="cinematic-loader__status-label mono">
                {label}
              </span>
            </div>

            <div className="cinematic-loader__tagline mono" aria-hidden="true">
              <i />
              <span>Curiosity into Creation</span>
              <i />
            </div>

            <div className="cinematic-loader__meter" aria-hidden="true">
              <span className="cinematic-loader__meter-label mono">
                Initialization progress
              </span>
              <RollingCounter value={displayProgress} />
            </div>
          </footer>

          <div className="cinematic-loader__bar" aria-hidden="true">
            <span style={{ transform: `scaleX(${barScale})` }} />
          </div>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {label}
      </p>
    </div>
  );
}
