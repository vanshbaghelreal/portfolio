"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePreferences } from "@/components/providers/preferences";

export type ExperiencePhase = "loading" | "revealing" | "ready";

type ExperienceValue = {
  phase: ExperiencePhase;
  reducedMotion: boolean;
};

const ExperienceContext = createContext<ExperienceValue | null>(null);

/**
 * Shared phase state for the first visit. It listens to the same
 * preloader-complete event as the hero and navbar, so every intro timeline
 * has one handoff point and no duplicate controller.
 */
export function ExperienceProvider({ children }: { children: ReactNode }) {
  const { reducedMotion } = usePreferences();
  const [phase, setPhase] = useState<ExperiencePhase>("loading");

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("preloader-seen")) {
      const frame = window.requestAnimationFrame(() => setPhase("ready"));
      return () => window.cancelAnimationFrame(frame);
    }

    let revealTimer = 0;

    const onComplete = () => {
      setPhase("revealing");
      window.clearTimeout(revealTimer);
      revealTimer = window.setTimeout(
        () => setPhase("ready"),
        reducedMotion ? 140 : 400,
      );
    };

    window.addEventListener("portfolio:preloader-complete", onComplete, {
      once: true,
    });

    return () => {
      window.clearTimeout(revealTimer);
      window.removeEventListener("portfolio:preloader-complete", onComplete);
    };
  }, [reducedMotion]);

  const value = useMemo<ExperienceValue>(
    () => ({ phase, reducedMotion }),
    [phase, reducedMotion],
  );

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceValue {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error("useExperience must be used inside ExperienceProvider");
  }
  return context;
}
