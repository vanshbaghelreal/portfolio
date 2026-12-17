"use client";

import {
  useRef,
  type AnchorHTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { cn, isFinePointer, prefersReducedMotion } from "@/lib/utils";

type MagneticLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  strength?: number;
  innerClassName?: string;
};

export function MagneticLink({
  children,
  className,
  innerClassName,
  strength = 10,
  onPointerMove,
  onPointerLeave,
  ...rest
}: MagneticLinkProps) {
  const innerRef = useRef<HTMLSpanElement>(null);

  const handleMove = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    onPointerMove?.(event);
    if (!isFinePointer() || prefersReducedMotion()) return;
    const inner = innerRef.current;
    if (!inner) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * strength * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * strength;
    inner.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  };

  const handleLeave = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    onPointerLeave?.(event);
    if (innerRef.current) innerRef.current.style.transform = "";
  };

  return (
    <a
      className={cn("magnetic", className)}
      {...rest}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span ref={innerRef} className={cn("magnetic__inner", innerClassName)}>
        {children}
      </span>
    </a>
  );
}
