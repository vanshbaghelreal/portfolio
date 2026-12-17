"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { navigation } from "@/content/profile";
import { AnimatedNavLink } from "@/components/navigation/animated-nav-link";
import { ContactButton } from "@/components/navigation/contact-button";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { NavbarBrand } from "@/components/navigation/navbar-brand";
import { ScrollProgress } from "@/components/navigation/scroll-progress";
import { SearchTrigger } from "@/components/navigation/search-trigger";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { scrollToId, scrollToTop } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const SECTION_IDS = ["work", "expertise", "about", "journey", "lab", "contact"];

export function Navbar() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [navReady, setNavReady] = useState(false);
  const frameRef = useRef(0);
  const linksRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = 0;
        setScrolled(window.scrollY > 24);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );
    if (sections.length === 0) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        }
        if (visible.size === 0) return;
        let bestId = "";
        let bestRatio = -1;
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        setActive(bestId);
      },
      {
        rootMargin: "-36% 0px -46% 0px",
        threshold: [0, 0.15, 0.3, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const activeSection = pathname === "/" ? active : "";

  useEffect(() => {
    const container = linksRef.current;
    if (!container) return;

    const update = () => {
      const activeLink = activeSection
        ? linkRefs.current[activeSection]
        : undefined;
      if (!activeLink) {
        container.style.setProperty("--active-ready", "0");
        return;
      }
      const containerRect = container.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      container.style.setProperty(
        "--active-x",
        `${linkRect.left - containerRect.left + linkRect.width / 2}px`,
      );
      container.style.setProperty("--active-ready", "1");
    };

    update();
    window.addEventListener("resize", update);
    const timer = window.setTimeout(update, 140);

    return () => {
      window.removeEventListener("resize", update);
      window.clearTimeout(timer);
    };
  }, [activeSection, pathname]);

  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".site-nav");
    if (!nav) return;

    if (reducedMotion) {
      const frame = window.requestAnimationFrame(() => setNavReady(true));
      return () => window.cancelAnimationFrame(frame);
    }

    let cancelled = false;
    let started = false;
    let startedTimer = 0;
    let cleanup: (() => void) | null = null;

    const start = async () => {
      if (started || cancelled) return;
      started = true;

      try {
        const { gsap } = await import("@/lib/gsap");
        if (cancelled) return;

        const ctx = gsap.context(() => {
          const inner = nav.querySelector<HTMLElement>(".site-nav__inner");
          if (inner) {
            gsap.set(inner, { clipPath: "inset(0% 0% 100% 0%)" });
          }
          gsap.set("[data-nav-reveal='logo']", { y: 0, yPercent: 115 });
          gsap.set(
            "[data-nav-reveal='link'], [data-nav-reveal='search'], [data-nav-reveal='theme'], [data-nav-reveal='menu']",
            { opacity: 0, y: 10 },
          );
          gsap.set("[data-nav-reveal='contact']", {
            opacity: 0,
            y: 10,
            scale: 0.96,
          });

          setNavReady(true);

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
          });

          if (inner) {
            tl.to(
              inner,
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.72,
                ease: "power4.out",
              },
              0,
            );
          }

          tl.to(
            "[data-nav-reveal='logo']",
            { y: 0, yPercent: 0, duration: 0.5, ease: "power4.out" },
            0.06,
          )
            .to(
              "[data-nav-reveal='link']",
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.055,
              },
              0.14,
            )
            .to(
              "[data-nav-reveal='search']",
              { opacity: 1, y: 0, duration: 0.45 },
              0.24,
            )
            .to(
              "[data-nav-reveal='theme'], [data-nav-reveal='menu']",
              { opacity: 1, y: 0, duration: 0.45 },
              0.28,
            )
            .to(
              "[data-nav-reveal='contact']",
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.5,
              },
              0.4,
            );

          cleanup = () => ctx.revert();
        }, nav);
      } catch {
        setNavReady(true);
      }
    };

    const root = document.documentElement;
    const preloaderDone =
      root.classList.contains("preloader-seen") ||
      root.classList.contains("preloader-done");

    const onPreloaderComplete = () => start();

    if (preloaderDone) {
      start();
    } else {
      window.addEventListener(
        "portfolio:preloader-complete",
        onPreloaderComplete,
        { once: true },
      );
      startedTimer = window.setTimeout(() => start(), 5600);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(startedTimer);
      window.removeEventListener(
        "portfolio:preloader-complete",
        onPreloaderComplete,
      );
      cleanup?.();
    };
  }, [reducedMotion]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const handleBrand = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (menuOpen) closeMenu();
    if (pathname === "/") {
      event.preventDefault();
      scrollToTop();
    }
  };

  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    if (pathname === "/") {
      event.preventDefault();
      scrollToId(id);
    }
  };

  return (
    <>
      <header
        className={cn(
          "site-nav",
          navReady && "is-ready",
          scrolled && "is-scrolled",
          menuOpen && "is-menu-open",
        )}
      >
        <div className="site-nav__inner">
          <NavbarBrand onClick={handleBrand} />

          <nav className="site-nav__links" ref={linksRef} aria-label="Primary">
            {navigation.map((item) => (
              <AnimatedNavLink
                key={item.id}
                id={item.id}
                label={item.label}
                href={item.href}
                active={activeSection === item.id}
                onNavigate={handleNav}
                linkRef={(element) => {
                  linkRefs.current[item.id] = element;
                }}
              />
            ))}
            <span className="site-nav__active-dot" aria-hidden="true" />
          </nav>

          <div className="site-nav__actions">
            <SearchTrigger />
            <ThemeToggle />
            <ContactButton />
            <button
              type="button"
              className={cn("site-nav__menu", menuOpen && "is-open")}
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              data-cursor="default"
              data-nav-reveal="menu"
            >
              <span className="site-nav__menu-line" aria-hidden="true" />
              <span className="site-nav__menu-line" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ScrollProgress />
      </header>

      <MobileMenu open={menuOpen} active={activeSection} onClose={closeMenu} />
    </>
  );
}
