"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type IntroMode = "full" | "short";

type LoadingContextValue = {
  mode: IntroMode;
  markSeen: () => void;
};

const LoadingContext = createContext<LoadingContextValue | null>(null);
const STORAGE_KEY = "vb-intro-seen";
const INTRO_VERSION = "4";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): IntroMode {
  return document.documentElement.dataset.intro === "short" ? "short" : "full";
}

function getServerSnapshot(): IntroMode {
  return "full";
}

/**
 * Owns the first-visit vs returning-visit decision. The inline script in the
 * root layout sets `data-intro` before paint; this provider observes that
 * value through useSyncExternalStore and records the completed introduction
 * for the next visit.
 */
export function LoadingProvider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const markSeen = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, INTRO_VERSION);
    } catch {
      // Storage can be unavailable in privacy modes. The visit still works.
    }
    document.documentElement.dataset.intro = "short";
    listeners.forEach((listener) => listener());
  }, []);

  const value = useMemo<LoadingContextValue>(
    () => ({ mode, markSeen }),
    [mode, markSeen],
  );

  return (
    <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>
  );
}

export function useLoadingState(): LoadingContextValue {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoadingState must be used inside LoadingProvider");
  }
  return context;
}
