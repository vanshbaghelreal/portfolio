"use client";

import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { MagneticLink } from "@/components/motion/magnetic-link";
import { scrollToId } from "@/lib/scroll";

export function ContactButton() {
  const pathname = usePathname();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault();
      scrollToId("contact");
    }
  };

  return (
    <MagneticLink
      href="/#contact"
      className="site-nav__contact"
      innerClassName="site-nav__contact-inner"
      strength={7}
      onClick={handleClick}
      aria-label="Let's talk — go to the contact section"
      data-cursor="default"
      data-nav-reveal="contact"
    >
      <span className="site-nav__contact-text" aria-hidden="true">
        <span className="site-nav__contact-track">
          <span>Let&apos;s talk</span>
          <span>Let&apos;s talk</span>
        </span>
      </span>
      <span className="site-nav__contact-arrow" aria-hidden="true">
        <ArrowUpRight size={15} strokeWidth={1.8} />
      </span>
    </MagneticLink>
  );
}
