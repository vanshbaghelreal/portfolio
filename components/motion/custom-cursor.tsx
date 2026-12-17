"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/providers/preferences";
import { isFinePointer, prefersReducedMotion } from "@/lib/utils";

const LABELS: Record<string, string> = {
  open: "Open",
  view: "View",
  drag: "Drag",
  external: "Visit",
  copy: "Copy",
};

export function CustomCursor() {
  const { reducedMotion } = usePreferences();
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion || prefersReducedMotion() || !isFinePointer()) return;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label) return;

    let frame = 0;
    let visible = false;
    let currentState = "default";

    const show = () => {
      if (!visible) {
        visible = true;
        ring.dataset.visible = "true";
      }
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const x = event.clientX;
      const y = event.clientY;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        ring.style.transform = `translate3d(${x - 19}px, ${y - 19}px, 0)`;
        show();
      });
    };

    const setState = (next: string, text?: string) => {
      if (next === currentState) return;
      currentState = next;
      ring.dataset.cursor = next;
      label.textContent = text || LABELS[next] || "";
    };

    const over = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const holder = target.closest<HTMLElement>("[data-cursor]");
      if (!holder) {
        setState("default");
        return;
      }
      setState(
        holder.dataset.cursor || "default",
        holder.dataset.cursorLabel || undefined,
      );
    };

    const leave = () => {
      visible = false;
      ring.dataset.visible = "false";
    };

    const down = () => ring.setAttribute("data-pressed", "true");
    const up = () => ring.removeAttribute("data-pressed");

    document.body.classList.add("has-custom-cursor");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={ringRef}
      className="cursor"
      data-cursor="default"
      data-visible="false"
      aria-hidden="true"
    >
      <span ref={labelRef} className="cursor__label" />
    </div>
  );
}
