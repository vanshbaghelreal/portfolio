"use client";

import type { ReactNode, RefObject } from "react";
import { useHeroMotion } from "@/hooks/use-hero-motion";

type HeroMotionProviderProps = {
  heroRef: RefObject<HTMLElement | null>;
  children: ReactNode;
};

export function HeroMotionProvider({
  heroRef,
  children,
}: HeroMotionProviderProps) {
  useHeroMotion(heroRef);
  return <>{children}</>;
}
