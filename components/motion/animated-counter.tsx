"use client";

import { useEffect, useRef, useState } from "react";
import { padNumber, prefersReducedMotion } from "@/lib/utils";

type AnimatedCounterProps = {
  value: number;
  minDigits?: number;
  duration?: number;
  className?: string;
};

export function AnimatedCounter({
  value,
  minDigits = 2,
  duration = 380,
  className,
}: AnimatedCounterProps) {
  const [display, setDisplay] = useState(value);
  const previousRef = useRef(value);

  useEffect(() => {
    const from = previousRef.current;
    previousRef.current = value;

    if (prefersReducedMotion() || from === value) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [value, duration]);

  return (
    <span className={className} suppressHydrationWarning>
      {padNumber(display, minDigits)}
    </span>
  );
}
