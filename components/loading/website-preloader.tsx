"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LoadingCurtain } from "@/components/loading/loading-curtain";
import { LoadingMonogram } from "@/components/loading/loading-monogram";
import { LoadingProgress } from "@/components/loading/loading-progress";
import { useInitialReadiness } from "@/hooks/use-initial-readiness";
import { useLoadingProgress } from "@/hooks/use-loading-progress";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { lockScroll, unlockScroll } from "@/lib/scroll";

const EXIT_DURATION = 920;
const REDUCED_EXIT_DURATION = 260;
const HARD_FAILSAFE = 6200;

export function WebsitePreloader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const reducedMotion = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const finishingRef = useRef(false);
  const announcedRef = useRef(false);
  const hardFailTimerRef = useRef(0);
  const exitTimerRef = useRef(0);

  const readiness = useInitialReadiness(visible);
  const progress = useLoadingProgress(readiness.progress);
  const awaitingIntro = readiness.ready && !introDone;
  const displayProgress = awaitingIntro ? Math.min(95, progress) : progress;
  const label = awaitingIntro
    ? "Preparing experience"
    : readiness.ready || progress >= 100
      ? "Ready to explore"
      : readiness.label;

  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  useEffect(() => {
    const root = document.documentElement;

    hardFailTimerRef.current = window.setTimeout(() => {
      if (announcedRef.current) return;
      announcedRef.current = true;
      finishingRef.current = true;
      root.classList.add("preloader-done", "preloader-seen");
      window.dispatchEvent(new Event("portfolio:preloader-complete"));
      setExiting(true);
      setVisible(false);
    }, HARD_FAILSAFE);

    return () => {
      window.clearTimeout(hardFailTimerRef.current);
      window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    lockScroll();
    return () => unlockScroll();
  }, [visible]);

  useEffect(() => {
    if (
      !visible ||
      finishingRef.current ||
      !readiness.ready ||
      !introDone ||
      progress < 100
    ) {
      return;
    }

    finishingRef.current = true;
    window.clearTimeout(hardFailTimerRef.current);
    const root = document.documentElement;
    let cancelled = false;
    let cleanup: (() => void) | null = null;

    const announceReveal = () => {
      if (cancelled || announcedRef.current) return;
      announcedRef.current = true;
      root.classList.add("preloader-done");
      window.dispatchEvent(new Event("portfolio:preloader-complete"));
    };

    const complete = () => {
      if (cancelled) return;
      root.classList.add("preloader-seen");
      setVisible(false);
    };

    setExiting(true);

    if (reducedMotion) {
      announceReveal();
      exitTimerRef.current = window.setTimeout(
        complete,
        REDUCED_EXIT_DURATION,
      );
      return () => {
        cancelled = true;
        window.clearTimeout(exitTimerRef.current);
      };
    }

    (async () => {
      try {
        const { gsap } = await import("@/lib/gsap");
        if (cancelled) return;

        const ctx = gsap.context(() => {
          const timeline = gsap.timeline({
            onComplete: complete,
          });

          timeline
            .to(
              "[data-preloader-content]",
              {
                opacity: 0,
                scale: 0.94,
                duration: 0.34,
                ease: "power2.inOut",
              },
              0,
            )
            .call(announceReveal, undefined, 0.12)
            .to(
              "[data-curtain-panel='top']",
              { yPercent: -102, duration: 0.78, ease: "power4.inOut" },
              0.18,
            )
            .to(
              "[data-curtain-panel='bottom']",
              { yPercent: 102, duration: 0.78, ease: "power4.inOut" },
              0.18,
            );
        }, rootRef.current ?? undefined);

        cleanup = () => ctx.revert();
      } catch {
        announceReveal();
        exitTimerRef.current = window.setTimeout(
          complete,
          REDUCED_EXIT_DURATION,
        );
      }
    })();

    exitTimerRef.current = window.setTimeout(complete, EXIT_DURATION + 420);

    return () => {
      cancelled = true;
      window.clearTimeout(exitTimerRef.current);
      cleanup?.();
    };
  }, [introDone, progress, readiness.ready, reducedMotion, visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="website-preloader"
      data-exit={exiting ? "true" : "false"}
      data-reduced={reducedMotion ? "true" : "false"}
      aria-busy={!exiting}
      aria-label="Loading Vansh Baghel portfolio"
    >
      <LoadingCurtain />

      <div className="website-preloader__grid" aria-hidden="true" />
      <div className="website-preloader__grain" aria-hidden="true" />
      <span
        className="website-preloader__mark website-preloader__mark--tl"
        aria-hidden="true"
      />
      <span
        className="website-preloader__mark website-preloader__mark--tr"
        aria-hidden="true"
      />
      <span
        className="website-preloader__mark website-preloader__mark--bl"
        aria-hidden="true"
      />
      <span
        className="website-preloader__mark website-preloader__mark--br"
        aria-hidden="true"
      />

      <div className="website-preloader__content" data-preloader-content>
        <div className="website-preloader__top mono">
          <span className="website-preloader__top-brand">
            <i aria-hidden="true" />
            Vansh Baghel / Portfolio
          </span>
          <span>2026 ©</span>
        </div>

        <div className="website-preloader__center">
          <div className="website-preloader__stack">
            <LoadingMonogram
              reduced={reducedMotion}
              onIntroComplete={handleIntroComplete}
            />
            <LoadingProgress progress={displayProgress} label={label} />
          </div>
        </div>
      </div>
    </div>
  );
}
