"use client";

import { Moon, Sun } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences";
import { cn } from "@/lib/utils";

type ThemeSwitcherProps = {
  variant?: "icon" | "full";
  className?: string;
};

export function ThemeSwitcher({
  variant = "full",
  className,
}: ThemeSwitcherProps) {
  const { theme, toggleTheme } = usePreferences();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className={cn(
        "theme-toggle",
        variant === "icon" && "theme-toggle--icon",
        className,
      )}
      onClick={(event) => toggleTheme(event.currentTarget)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      data-theme={theme}
      data-cursor="default"
    >
      <span className="theme-toggle__icons" aria-hidden="true">
        <Sun
          className="theme-toggle__sun"
          size={16}
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <Moon
          className="theme-toggle__moon"
          size={16}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </span>
      {variant === "full" ? (
        <span className="theme-toggle__label">Theme / {theme}</span>
      ) : null}
    </button>
  );
}
