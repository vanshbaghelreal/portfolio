"use client";

import { Moon, Sun } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences";
import { useThemeTransition } from "@/hooks/use-theme-transition";

/**
 * Navbar theme switch. The click passes its own element as the origin so
 * the circular reveal starts from the center of this control.
 */
export function AnimatedThemeToggle() {
  const { theme } = usePreferences();
  const { toggleTheme, isTransitioning } = useThemeTransition();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="site-theme"
      onClick={(event) => toggleTheme(event.currentTarget)}
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
      data-theme={theme}
      data-switching={isTransitioning ? "true" : undefined}
      data-cursor="default"
      data-nav-reveal="theme"
    >
      <span
        className="site-theme__icon site-theme__icon--sun"
        aria-hidden="true"
      >
        <Sun size={15} strokeWidth={1.7} />
      </span>
      <span
        className="site-theme__icon site-theme__icon--moon"
        aria-hidden="true"
      >
        <Moon size={14} strokeWidth={1.7} />
      </span>
      <span className="site-theme__thumb" aria-hidden="true" />
    </button>
  );
}
