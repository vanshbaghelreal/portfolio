"use client";

import { cn } from "@/lib/utils";

type ButtonLoaderProps = {
  label?: string;
  className?: string;
};

/**
 * Compact indeterminate indicator for a real pending action. It does not
 * represent completed work and disappears when the request settles.
 */
export function ButtonLoader({
  label = "Working",
  className,
}: ButtonLoaderProps) {
  return (
    <span className={cn("button-loader", className)} role="status">
      <span className="button-loader__label">{label}</span>
      <span className="button-loader__bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </span>
  );
}
