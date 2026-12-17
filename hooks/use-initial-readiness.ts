"use client";

import { useEffect, useRef, useState } from "react";

export type InitialReadiness = {
  progress: number;
  ready: boolean;
  label: string;
};

const MILESTONES = {
  app: 12,
  fonts: 28,
  portrait: 28,
  animation: 14,
  window: 18,
} as const;

type MilestoneKey = keyof typeof MILESTONES;

const FAIL_SAFE_MS = 4200;
const FONT_TIMEOUT_MS = 2000;
const PORTRAIT_TIMEOUT_MS = 2600;
const ANIMATION_TIMEOUT_MS = 1800;
const WINDOW_TIMEOUT_MS = 1800;

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function stageLabel(progress: number, ready: boolean) {
  if (ready || progress >= 100) return "Ready to explore";
  if (progress < 25) return "Initializing interface";
  if (progress < 50) return "Preparing typography";
  if (progress < 75) return "Preparing visual assets";
  return "Preparing experience";
}

function waitForPortrait() {
  if (typeof document === "undefined") return Promise.resolve();

  return new Promise<void>((resolve) => {
    const image = document.querySelector<HTMLImageElement>(
      ".hero-portrait__image",
    );
    if (!image) {
      resolve();
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    const decode = () => {
      if (typeof image.decode === "function") {
        image
          .decode()
          .catch(() => undefined)
          .finally(finish);
      } else {
        finish();
      }
    };

    if (image.complete) {
      if (image.naturalWidth > 0) {
        decode();
      } else {
        finish();
      }
      return;
    }

    image.addEventListener(
      "load",
      () => {
        decode();
      },
      { once: true },
    );
    image.addEventListener("error", finish, { once: true });
  });
}

function waitForWindowLoad() {
  if (typeof window === "undefined") return Promise.resolve();
  if (document.readyState === "complete") return Promise.resolve();

  return new Promise<void>((resolve) => {
    window.addEventListener("load", () => resolve(), { once: true });
  });
}

function waitForAnimationRuntime() {
  return import("@/lib/gsap").then(() => undefined);
}

/**
 * Tracks real initialization milestones: application readiness, critical
 * typography, the hero portrait and the animation runtime. Progress is
 * monotonic and bounded by a fail-safe. It is initialization progress, not
 * byte-level download progress.
 */
export function useInitialReadiness(enabled = true): InitialReadiness {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const reachedRef = useRef<Record<MilestoneKey, boolean>>({
    app: false,
    fonts: false,
    portrait: false,
    animation: false,
    window: false,
  });

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    let failSafeTimer = 0;

    const completeAll = () => {
      if (cancelled) return;
      const reached = reachedRef.current;
      (Object.keys(reached) as MilestoneKey[]).forEach((key) => {
        reached[key] = true;
      });
      setProgress(100);
      setReady(true);
    };

    const mark = (key: MilestoneKey) => {
      if (cancelled || reachedRef.current[key]) return;
      reachedRef.current[key] = true;
      const total = (Object.keys(MILESTONES) as MilestoneKey[]).reduce(
        (sum, milestone) =>
          sum + (reachedRef.current[milestone] ? MILESTONES[milestone] : 0),
        0,
      );
      const allDone = (Object.keys(MILESTONES) as MilestoneKey[]).every(
        (milestone) => reachedRef.current[milestone],
      );
      setProgress((previous) => {
        const next = allDone ? 100 : Math.max(previous, total);
        return Math.min(100, next);
      });
      if (allDone) setReady(true);
    };

    failSafeTimer = window.setTimeout(completeAll, FAIL_SAFE_MS);

    mark("app");

    const fontsPromise =
      typeof document !== "undefined" && document.fonts
        ? document.fonts.ready
        : Promise.resolve();
    Promise.race([fontsPromise, wait(FONT_TIMEOUT_MS)])
      .catch(() => undefined)
      .then(() => mark("fonts"));

    Promise.race([waitForPortrait(), wait(PORTRAIT_TIMEOUT_MS)]).then(() =>
      mark("portrait"),
    );

    Promise.race([
      waitForAnimationRuntime().catch(() => undefined),
      wait(ANIMATION_TIMEOUT_MS),
    ]).then(() => mark("animation"));

    Promise.race([waitForWindowLoad(), wait(WINDOW_TIMEOUT_MS)]).then(() =>
      mark("window"),
    );

    return () => {
      cancelled = true;
      window.clearTimeout(failSafeTimer);
    };
  }, [enabled]);

  if (!enabled) {
    return { progress: 100, ready: true, label: "Ready to explore" };
  }

  return {
    progress,
    ready,
    label: stageLabel(progress, ready),
  };
}
