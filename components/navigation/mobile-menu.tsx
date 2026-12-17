"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { navigation, profile } from "@/content/profile";
import { lockScroll, scrollToId, unlockScroll } from "@/lib/scroll";
import { cn, prefersReducedMotion } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  active: string;
  onClose: () => void;
};

const menuItems = [
  ...navigation,
  { id: "contact", index: "06", label: "Contact", href: "/#contact" },
];

export function MobileMenu({ open, active, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;

    lockScroll();
    const previous = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(
      () => firstLinkRef.current?.focus(),
      280,
    );

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      unlockScroll();
      previous?.focus?.();
    };
  }, [open, onClose]);

  const handleTrap = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const container = dialogRef.current;
    if (!container) return;

    const focusable = Array.from(
      container.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.offsetParent !== null);

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    if (pathname === "/") {
      event.preventDefault();
      onClose();
      const delay = prefersReducedMotion() ? 80 : 680;
      window.setTimeout(() => scrollToId(id), delay);
    } else {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          id="mobile-navigation"
          className="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          onKeyDown={handleTrap}
        >
          <div className="mobile-nav__grid" aria-hidden="true" />
          <div className="mobile-nav__glow" aria-hidden="true" />

          <div className="mobile-nav__top mono">
            <span>MENU / 2026</span>
            <span>VANSH BAGHEL</span>
          </div>

          <nav className="mobile-nav__list" aria-label="Mobile primary">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 54 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{
                  delay: 0.16 + index * 0.06,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  className={cn(
                    "mobile-nav__link",
                    active === item.id && "is-active",
                  )}
                  onClick={(event) => handleNav(event, item.id)}
                  aria-current={active === item.id ? "location" : undefined}
                  data-cursor="default"
                >
                  <span className="mono mobile-nav__index">{item.index}</span>
                  <span className="mobile-nav__label">{item.label}</span>
                  <ArrowUpRight
                    size={24}
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="mobile-nav__foot">
            <div className="mobile-nav__socials">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-nav__social mono"
              >
                GitHub
                <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-nav__social mono"
              >
                LinkedIn
                <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
              </a>
              {profile.email ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="mobile-nav__social mono"
                >
                  {profile.email}
                </a>
              ) : (
                <span className="mobile-nav__pending mono">
                  EMAIL / PENDING VERIFICATION
                </span>
              )}
            </div>

            <div className="mobile-nav__stamp" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path
                    id="mobile-menu-stamp-path"
                    d="M 60 60 m -46 0 a 46 46 0 1 1 92 0 a 46 46 0 1 1 -92 0"
                  />
                </defs>
                <g className="mobile-nav__stamp-ring">
                  <text>
                    <textPath href="#mobile-menu-stamp-path" startOffset="0">
                      STAY CURIOUS • BUILD WITH PURPOSE •
                    </textPath>
                  </text>
                </g>
              </svg>
              <span>VB</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
