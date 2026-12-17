"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { cn } from "@/lib/utils";

type AnimatedNavLinkProps = {
  id: string;
  label: string;
  href: string;
  active: boolean;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
  linkRef?: (element: HTMLAnchorElement | null) => void;
};

export function AnimatedNavLink({
  id,
  label,
  href,
  active,
  onNavigate,
  linkRef,
}: AnimatedNavLinkProps) {
  return (
    <Link
      ref={linkRef}
      href={href}
      className={cn("site-nav__link", active && "is-active")}
      onClick={(event) => onNavigate(event, id)}
      aria-current={active ? "location" : undefined}
      aria-label={label}
      data-cursor="default"
      data-nav-reveal="link"
    >
      <span className="site-nav__roll" aria-hidden="true">
        <span className="site-nav__track">
          <span className="site-nav__line">{label}</span>
          <span className="site-nav__line">{label}</span>
        </span>
      </span>
    </Link>
  );
}
