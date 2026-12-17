"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Monotonic display progress. It only follows the measured readiness target;
 * it never advances on a decorative timer.
 */
export function useLoadingProgress(target: number): number {
  const [value, setValue] = useState(0);
  const valueRef = useRef(0);

  useEffect(() => {
    let frame = 0;
    const clampedTarget = Math.max(0, Math.min(100, target));

    const tick = () => {
      const current = valueRef.current;
      if (clampedTarget <= current) return;

      const difference = clampedTarget - current;
      const next =
        clampedTarget >= 100 || difference < 0.3
          ? clampedTarget
          : current + difference * 0.16;

      valueRef.current = next;
      setValue(Math.round(next * 10) / 10);

      if (next < clampedTarget) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [target]);

  return Math.max(0, Math.min(100, Math.round(value)));
}
