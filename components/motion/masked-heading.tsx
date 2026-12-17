"use client";

import type { CSSProperties, ReactNode } from "react";
import { useRevealState } from "@/hooks/use-reveal-state";
import { cn } from "@/lib/utils";

type MaskedHeadingProps = {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
};

export function MaskedHeading({
  lines,
  as = "h2",
  className,
  id,
}: MaskedHeadingProps) {
  const { ref, state } = useRevealState<HTMLHeadingElement>();
  const Tag = as;

  return (
    <Tag
      ref={ref}
      id={id}
      className={cn(
        "masked-heading",
        state === "pending" && "is-pending",
        state === "in" && "is-in",
        className,
      )}
    >
      {lines.map((line, index) => (
        <span className="masked-heading__line" key={index}>
          <span
            className="masked-heading__inner"
            style={{ "--line-delay": `${index * 85}ms` } as CSSProperties}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
