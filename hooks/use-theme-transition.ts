"use client";

import { useCallback } from "react";
import {
  usePreferences,
  type ThemeOrigin,
} from "@/components/providers/preferences";

/**
 * Exposes the shared, transition-aware theme toggle. The origin is the
 * clicked control, so the circular reveal starts from its real center.
 */
export function useThemeTransition() {
  const { toggleTheme, isThemeTransitioning } = usePreferences();

  const toggleThemeFrom = useCallback(
    (origin?: ThemeOrigin) => {
      toggleTheme(origin);
    },
    [toggleTheme],
  );

  return {
    toggleTheme: toggleThemeFrom,
    isTransitioning: isThemeTransitioning,
  };
}
