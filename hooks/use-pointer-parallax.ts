"use client";

import { useEffect, type RefObject } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { isFinePointer } from "@/lib/utils";

export function usePointerParallax(
  targetRef: RefObject<HTMLElement | null>,
  strength = 1,
) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const target = targetRef.current;
    if (!target || reducedMotion || !isFinePointer()) return;

    const section = target.closest<HTMLElement>(".portfolio-hero");
    if (!section) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const render = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      target.style.setProperty("--hero-px", (currentX * strength).toFixed(4));
      target.style.setProperty("--hero-py", (currentY * strength).toFixed(4));
      if (
        Math.abs(targetX - currentX) > 0.001 ||
        Math.abs(targetY - currentY) > 0.001
      ) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      targetX = (event.clientX - rect.left) / rect.width - 0.5;
      targetY = (event.clientY - rect.top) / rect.height - 0.5;
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);

    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
      target.style.removeProperty("--hero-px");
      target.style.removeProperty("--hero-py");
    };
  }, [reducedMotion, strength, targetRef]);
}
