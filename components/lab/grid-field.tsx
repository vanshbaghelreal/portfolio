"use client";

import { useEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";

const COLS = 12;
const ROWS = 8;
const COUNT = COLS * ROWS;

export function GridField() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cells = Array.from(
      grid.querySelectorAll<HTMLElement>("[data-cell]"),
    );
    const glows = new Float32Array(COUNT);
    let targetIndex = -1;
    let raf = 0;
    let lastTime = 0;

    const render = (now: number) => {
      const delta = Math.min(32, lastTime ? now - lastTime : 16.67) / 16.67;
      lastTime = now;
      let any = false;

      for (let index = 0; index < cells.length; index += 1) {
        let target = 0;
        if (targetIndex >= 0) {
          const dx = (index % COLS) - (targetIndex % COLS);
          const dy = Math.floor(index / COLS) - Math.floor(targetIndex / COLS);
          const distance = Math.hypot(dx, dy);
          if (distance < 3) target = Math.max(0, 1 - distance / 3);
        }

        const speed = target > glows[index] ? 0.18 : 0.038;
        glows[index] += (target - glows[index]) * Math.min(1, speed * delta);
        if (glows[index] < 0.004) glows[index] = 0;
        if (glows[index] > 0) any = true;
        cells[index].style.setProperty("--glow", glows[index].toFixed(3));
      }

      if (any) {
        raf = window.requestAnimationFrame(render);
      } else {
        raf = 0;
        lastTime = 0;
      }
    };

    const wake = () => {
      if (!raf) {
        lastTime = 0;
        raf = window.requestAnimationFrame(render);
      }
    };

    const onMove = (event: PointerEvent) => {
      const rect = grid.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        return;
      }
      const col = Math.min(
        COLS - 1,
        Math.max(0, Math.floor(((event.clientX - rect.left) / rect.width) * COLS)),
      );
      const row = Math.min(
        ROWS - 1,
        Math.max(0, Math.floor(((event.clientY - rect.top) / rect.height) * ROWS)),
      );
      const next = row * COLS + col;
      if (next !== targetIndex) {
        targetIndex = next;
        wake();
      }
    };

    const onLeave = () => {
      targetIndex = -1;
      wake();
    };

    const resetButton = grid.parentElement?.querySelector<HTMLButtonElement>(
      "[data-grid-reset]",
    );
    const onReset = () => {
      targetIndex = -1;
      wake();
    };

    grid.addEventListener("pointermove", onMove, { passive: true });
    grid.addEventListener("pointerdown", onMove, { passive: true });
    grid.addEventListener("pointerleave", onLeave);
    grid.addEventListener("pointercancel", onLeave);
    resetButton?.addEventListener("click", onReset);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      grid.removeEventListener("pointermove", onMove);
      grid.removeEventListener("pointerdown", onMove);
      grid.removeEventListener("pointerleave", onLeave);
      grid.removeEventListener("pointercancel", onLeave);
      resetButton?.removeEventListener("click", onReset);
    };
  }, []);

  return (
    <div className="lab-grid-wrap">
      <div
        ref={gridRef}
        className="lab-grid"
        role="img"
        aria-label="Interactive grid field: move or drag across the grid to wake cells near the pointer. The field settles on its own."
      >
        {Array.from({ length: COUNT }).map((_, index) => (
          <span key={index} data-cell={index} className="lab-grid__cell" />
        ))}
      </div>
      <div className="lab-grid__foot mono">
        <span>MOVE OR DRAG TO WAKE THE FIELD / IT SETTLES ON ITS OWN</span>
        <button type="button" className="lab-reset mono" data-grid-reset>
          <RotateCcw size={13} strokeWidth={1.6} aria-hidden="true" />
          Settle field
        </button>
      </div>
    </div>
  );
}
