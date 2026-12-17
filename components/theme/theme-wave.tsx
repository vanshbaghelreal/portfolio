"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type WaveState = {
  id: number;
  x: number;
  y: number;
  radius: number;
  duration: number;
};

type WaveDetail = {
  x: number;
  y: number;
  radius: number;
  duration?: number;
};

/**
 * Decorative blue boundary ring for the CSS fallback theme reveal.
 * It is skipped when the native View Transition API handles the reveal,
 * because those snapshots live in the browser top layer.
 */
export function ThemeWave() {
  const [wave, setWave] = useState<WaveState | null>(null);
  const timerRef = useRef(0);

  useEffect(() => {
    const onWave = (event: Event) => {
      const detail = (event as CustomEvent<WaveDetail>).detail;
      if (!detail) return;
      window.clearTimeout(timerRef.current);
      setWave({
        id: Date.now(),
        x: detail.x,
        y: detail.y,
        radius: detail.radius,
        duration: detail.duration ?? 760,
      });
      timerRef.current = window.setTimeout(
        () => setWave(null),
        (detail.duration ?? 760) + 80,
      );
    };

    window.addEventListener("portfolio:theme-wave", onWave);
    return () => {
      window.removeEventListener("portfolio:theme-wave", onWave);
      window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!wave) return null;

  const style = {
    "--wave-x": `${wave.x}px`,
    "--wave-y": `${wave.y}px`,
    "--wave-radius": `${wave.radius}px`,
    "--wave-duration": `${wave.duration}ms`,
  } as CSSProperties;

  return (
    <span
      key={wave.id}
      className="theme-wave"
      style={style}
      aria-hidden="true"
    />
  );
}
