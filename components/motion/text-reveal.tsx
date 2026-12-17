"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useRevealState } from "@/hooks/use-reveal-state";
import { cn } from "@/lib/utils";

type TextRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "p" | "section" | "article" | "li" | "figure" | "span";
};

export function TextReveal({
  children,
  className,
  delay = 0,
  as = "div",
}: TextRevealProps) {
  const { ref, state } = useRevealState<HTMLDivElement>();
  const Tag = as as ElementType;

  return (
    <Tag
      ref={ref as never}
      className={cn(
        "reveal",
        state === "pending" && "is-pending",
        state === "in" && "is-in",
        className,
      )}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
