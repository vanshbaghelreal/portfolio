"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";

export type Theme = "dark" | "light";
export type ThemeOrigin =
  | HTMLElement
  | { x: number; y: number }
  | null
  | undefined;

type PreferencesValue = {
  theme: Theme;
  reducedMotion: boolean;
  isThemeTransitioning: boolean;
  toggleTheme: (origin?: ThemeOrigin) => void;
  toggleReducedMotion: () => void;
  setTheme: (theme: Theme) => void;
};

const PreferencesContext = createContext<PreferencesValue | null>(null);
const STORAGE_THEME = "vb-theme";
const STORAGE_MOTION = "vb-motion";
const THEME_DURATION = 760;

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  try {
    window.localStorage.setItem(STORAGE_THEME, theme);
  } catch {
    // Storage can be unavailable in privacy modes. The theme still applies.
  }
}

function applyMotion(reduced: boolean) {
  document.documentElement.dataset.reducedMotion = String(reduced);
  try {
    window.localStorage.setItem(STORAGE_MOTION, String(reduced));
  } catch {
    // Storage can be unavailable in privacy modes. The preference still applies.
  }
}

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function pointFromOrigin(origin?: ThemeOrigin): { x: number; y: number } {
  if (origin && "getBoundingClientRect" in origin) {
    const rect = origin.getBoundingClientRect();
    return {
      x: Math.round(rect.left + rect.width / 2),
      y: Math.round(rect.top + rect.height / 2),
    };
  }
  if (origin && "x" in origin && "y" in origin) {
    return { x: Math.round(origin.x), y: Math.round(origin.y) };
  }
  return {
    x: Math.round(window.innerWidth / 2),
    y: Math.round(window.innerHeight / 2),
  };
}

function radiusFromPoint(x: number, y: number): number {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const corners = [
    [0, 0],
    [width, 0],
    [0, height],
    [width, height],
  ];
  const farthest = corners.reduce(
    (max, [cx, cy]) => Math.max(max, Math.hypot(x - cx, y - cy)),
    0,
  );
  return Math.ceil(farthest) + 24;
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [reducedMotion, setReducedMotionState] = useState(false);
  const [isThemeTransitioning, setIsThemeTransitioning] = useState(false);

  const transitioningRef = useRef(false);
  const activeTargetRef = useRef<Theme | null>(null);
  const transitionRef = useRef<ViewTransition | null>(null);
  const fallbackTimerRef = useRef(0);
  const queuedRef = useRef<{ theme: Theme; origin: { x: number; y: number } } | null>(
    null,
  );
  const lastOriginRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const frame = window.requestAnimationFrame(() => {
      setThemeState(root.dataset.theme === "dark" ? "dark" : "light");
      setReducedMotionState(root.dataset.reducedMotion === "true");
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    return () => {
      transitioningRef.current = false;
      queuedRef.current = null;
      transitionRef.current = null;
      window.clearTimeout(fallbackTimerRef.current);
      const root = document.documentElement;
      root.classList.remove("theme-transitioning", "theme-fallback");
      delete root.dataset.themeSwitching;
    };
  }, []);

  const runTransition = useCallback(
    async function run(target: Theme, origin: { x: number; y: number }) {
      const root = document.documentElement;
      transitioningRef.current = true;
      activeTargetRef.current = target;
      setIsThemeTransitioning(true);

      const { x, y } = origin;
      const radius = radiusFromPoint(x, y);
      const reduced =
        root.dataset.reducedMotion === "true" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const supportsViewTransition =
        typeof document.startViewTransition === "function" && !reduced;

      const commit = () => {
        const apply = () => {
          setThemeState(target);
          applyTheme(target);
        };
        try {
          flushSync(apply);
        } catch {
          apply();
        }
      };

      try {
        if (supportsViewTransition) {
          root.style.setProperty("--theme-x", `${x}px`);
          root.style.setProperty("--theme-y", `${y}px`);
          root.style.setProperty("--theme-radius", `${radius}px`);
          root.classList.add("theme-transitioning");

          const transition = document.startViewTransition(() => {
            commit();
          });
          transitionRef.current = transition;

          try {
            await transition.ready;
            root.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${radius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: THEME_DURATION,
                easing: "cubic-bezier(0.65, 0, 0.2, 1)",
                fill: "both",
                pseudoElement: "::view-transition-new(root)",
              },
            );
            await transition.finished;
          } catch {
            if (currentTheme() !== target) {
              commit();
            }
          }
        } else {
          if (!reduced) {
            root.classList.add("theme-fallback");
          }
          commit();
          if (!reduced) {
            window.dispatchEvent(
              new CustomEvent("portfolio:theme-wave", {
                detail: { x, y, radius, duration: THEME_DURATION },
              }),
            );
            await new Promise<void>((resolve) => {
              fallbackTimerRef.current = window.setTimeout(
                resolve,
                Math.min(520, THEME_DURATION),
              );
            });
          }
        }
      } catch {
        if (currentTheme() !== target) {
          commit();
        }
      } finally {
        root.classList.remove("theme-transitioning", "theme-fallback");
        transitionRef.current = null;
        transitioningRef.current = false;
        activeTargetRef.current = null;
        setIsThemeTransitioning(false);

        const queued = queuedRef.current;
        queuedRef.current = null;
        if (queued && queued.theme !== currentTheme()) {
          void run(queued.theme, queued.origin);
        }
      }
    },
    [],
  );

  const toggleTheme = useCallback(
    (origin?: ThemeOrigin) => {
      const baseTheme: Theme = queuedRef.current
        ? queuedRef.current.theme
        : transitioningRef.current && activeTargetRef.current
          ? activeTargetRef.current
          : currentTheme();
      const next: Theme = baseTheme === "dark" ? "light" : "dark";
      let point = pointFromOrigin(origin);
      if (origin) {
        lastOriginRef.current = point;
      } else if (lastOriginRef.current) {
        point = lastOriginRef.current;
      }

      if (transitioningRef.current) {
        queuedRef.current = { theme: next, origin: point };
        return;
      }
      void runTransition(next, point);
    },
    [runTransition],
  );

  const setTheme = useCallback(
    (next: Theme) => {
      if (next === currentTheme()) return;
      const point = lastOriginRef.current ?? pointFromOrigin(null);
      if (transitioningRef.current) {
        queuedRef.current = { theme: next, origin: point };
        return;
      }
      void runTransition(next, point);
    },
    [runTransition],
  );

  const toggleReducedMotion = useCallback(() => {
    setReducedMotionState((previous) => {
      const next = !previous;
      applyMotion(next);
      return next;
    });
  }, []);

  const value = useMemo<PreferencesValue>(
    () => ({
      theme,
      reducedMotion,
      isThemeTransitioning,
      toggleTheme,
      toggleReducedMotion,
      setTheme,
    }),
    [
      theme,
      reducedMotion,
      isThemeTransitioning,
      toggleTheme,
      toggleReducedMotion,
      setTheme,
    ],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesValue {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error("usePreferences must be used inside PreferencesProvider");
  }
  return context;
}
