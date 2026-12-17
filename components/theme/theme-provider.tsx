"use client";

/**
 * Single shared theme provider. The implementation lives in the existing
 * preferences provider so every route and every control observes the same
 * theme state.
 */
export {
  PreferencesProvider as ThemeProvider,
  usePreferences,
} from "@/components/providers/preferences";
export type { Theme, ThemeOrigin } from "@/components/providers/preferences";
