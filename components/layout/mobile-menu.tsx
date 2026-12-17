"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { navigation, profile } from "@/content/profile";
import { lockScroll, scrollToId, unlockScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  active: string;
  onClose: () => void;
};

export function MobileMenu({ open, active, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const previous = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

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
    );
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
      window.setTimeout(() => scrollToId(id), 140);
    } else {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onKeyDown={handleTrap}
        >
          <div className="mobile-menu__grid grid-lines" aria-hidden="true" />
          <div className="mobile-menu__top">
            <span className="mono">MENU / 2026</span>
            <button
              ref={closeRef}
              type="button"
              className="mobile-menu__close"
              onClick={onClose}
              aria-label="Close menu"
            >
              <span className="mono">Close</span>
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-menu__nav" aria-label="Mobile primary">
            {navigation.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.08 + index * 0.055,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "mobile-menu__link",
                    active === item.id && "is-active",
                  )}
                  onClick={(event) => handleNav(event, item.id)}
                  aria-current={active === item.id ? "location" : undefined}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    size={22}
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="mobile-menu__foot">
            <Link
              href="/#contact"
              className="mobile-menu__cta"
              onClick={(event) => handleNav(event, "contact")}
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <div className="mobile-menu__meta mono">
              <span>{profile.location}</span>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href={profile.socials.sanrakx}
                target="_blank"
                rel="noopener noreferrer"
              >
                SanrakX ↗
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
