"use client";

import { useEffect } from "react";
import { useExperience } from "@/components/motion/experience-provider";

/**
 * Reflects the shared experience phase on the document. It does not mutate
 * server-rendered content attributes during hydration.
 */
export function MotionCoordinator() {
  const { phase } = useExperience();

  useEffect(() => {
    document.documentElement.dataset.experience = phase;
  }, [phase]);

  return null;
}
