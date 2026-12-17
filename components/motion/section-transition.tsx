import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTransitionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
  ariaLabel?: string;
};

export function SectionTransition({
  id,
  className,
  children,
  labelledBy,
  ariaLabel,
}: SectionTransitionProps) {
  return (
    <section
      id={id}
      className={cn("section", className)}
      aria-labelledby={labelledBy}
      aria-label={ariaLabel}
    >
      {children}
    </section>
  );
}
