"use client";

import type { CSSProperties, ReactNode } from "react";
import { useRevealState } from "@/hooks/use-reveal-state";
import { cn } from "@/lib/utils";

type RevealImageProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function RevealImage({
  children,
  className,
  delay = 0,
}: RevealImageProps) {
  const { ref, state } = useRevealState<HTMLDivElement>(0.12);

  return (
    <div
      ref={ref}
      className={cn(
        "reveal-media",
        state === "pending" && "is-pending",
        state === "in" && "is-in",
        className,
      )}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
