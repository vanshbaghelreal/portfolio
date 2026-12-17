import Link from "next/link";
import type { MouseEvent } from "react";

type NavbarBrandProps = {
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export function NavbarBrand({ onClick }: NavbarBrandProps) {
  return (
    <Link
      href="/"
      className="site-nav__brand"
      aria-label="Vansh Baghel — home"
      onClick={onClick}
      data-cursor="default"
    >
      <span className="site-nav__logo-mask" aria-hidden="true">
        <span className="site-nav__logo" data-nav-reveal="logo">
          VB
          <span className="site-nav__logo-dot" />
        </span>
      </span>

      <span className="site-nav__separator" aria-hidden="true" />

      <span className="site-nav__identity">
        <span className="site-nav__name">Vansh Baghel</span>
        <span className="site-nav__role">
          Developer &amp; Creative Technologist
        </span>
      </span>
    </Link>
  );
}
