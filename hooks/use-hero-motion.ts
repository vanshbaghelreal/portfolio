"use client";

import { useEffect, type RefObject } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function useHeroMotion(heroRef: RefObject<HTMLElement | null>) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    if (reducedMotion) {
      hero.classList.add("is-ready");
      return;
    }

    let cancelled = false;
    let started = false;
    let cleanup: (() => void) | null = null;
    let startTimer = 0;

    const start = async () => {
      if (started || cancelled) return;
      started = true;

      try {
        const { gsap } = await import("@/lib/gsap");
        if (cancelled) return;

        let cleanupMatchMedia: (() => void) | null = null;

        const ctx = gsap.context(() => {
          gsap.set(".hero-orbitals", { opacity: 0 });
          gsap.set("[data-hero-reveal='meta-top']", { opacity: 0, y: 10 });
          gsap.set("[data-hero-reveal='statement']", { opacity: 0, y: 24 });
          gsap.set(".split-name__inner", {
            x: (index: number) => (index === 0 ? "-110%" : "110%"),
          });
          gsap.set("[data-hero-reveal='portrait']", { opacity: 0, y: 80 });
          gsap.set("[data-hero-reveal='ribbon']", { opacity: 0, y: 28 });
          gsap.set("[data-hero-reveal='intro']", { opacity: 0, y: 26 });
          gsap.set("[data-hero-reveal='stamp']", { opacity: 0, scale: 0.85 });
          gsap.set("[data-hero-reveal='meta-bottom']", { opacity: 0, y: 12 });
          gsap.set(".hero-underline__path", { strokeDashoffset: 1 });

          hero.classList.add("is-ready");

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
          });

          tl.to(
            ".hero-orbitals",
            { opacity: 0.75, duration: 1.2, ease: "power2.out" },
            0.3,
          )
            .to(
              "[data-hero-reveal='meta-top']",
              { opacity: 1, y: 0, duration: 0.7 },
              0.1,
            )
            .to(
              "[data-hero-reveal='statement']",
              { opacity: 1, y: 0, duration: 0.9 },
              0.25,
            )
            .to(
              ".hero-underline__path",
              {
                strokeDashoffset: 0,
                duration: 0.9,
                ease: "power2.inOut",
              },
              0.55,
            )
            .to(
              ".split-name__inner",
              {
                x: "0%",
                duration: 1.05,
                ease: "power4.out",
                stagger: 0.06,
              },
              0.4,
            )
            .to(
              "[data-hero-reveal='portrait']",
              { opacity: 1, y: 0, duration: 1.05, ease: "power3.out" },
              0.55,
            )
            .to(
              "[data-hero-reveal='ribbon']",
              { opacity: 1, y: 0, duration: 0.95, ease: "power3.out" },
              0.75,
            )
            .to(
              "[data-hero-reveal='intro']",
              { opacity: 1, y: 0, duration: 0.9 },
              0.9,
            )
            .to(
              "[data-hero-reveal='stamp']",
              {
                opacity: 1,
                scale: 1,
                duration: 0.8,
                ease: "back.out(1.4)",
              },
              1.1,
            )
            .to(
              "[data-hero-reveal='meta-bottom']",
              { opacity: 1, y: 0, duration: 0.7 },
              1.1,
            );

          const measure = hero.querySelector<SVGTextElement>(
            "[data-ribbon-measure]",
          );
          const textPath = hero.querySelector<SVGTextPathElement>(
            "[data-ribbon-textpath]",
          );

          const startRibbon = () => {
            if (cancelled || !measure || !textPath) return;
            const blockLength = measure.getComputedTextLength();
            if (!blockLength) return;
            gsap.set(textPath, { attr: { startOffset: 0 } });
            gsap.to(textPath, {
              attr: { startOffset: -blockLength },
              duration: 32,
              ease: "none",
              repeat: -1,
            });
          };

          if (document.fonts?.ready) {
            document.fonts.ready
              .then(() => startRibbon())
              .catch(() => startRibbon());
          } else {
            startRibbon();
          }

          const mm = gsap.matchMedia();

          mm.add("(min-width: 1024px)", () => {
            const scrollTl = gsap.timeline({
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            });

            scrollTl
              .to(
                ".split-name__word--first",
                { x: -70, opacity: 0.55, ease: "none" },
                0,
              )
              .to(
                ".split-name__word--last",
                { x: 70, opacity: 0.55, ease: "none" },
                0,
              )
              .to(".hero-portrait__scroll", { y: -70, ease: "none" }, 0)
              .to(".hero-ribbon__scroll", { y: -24, ease: "none" }, 0)
              .to(".hero-intro", { opacity: 0, y: 24, ease: "none" }, 0)
              .to(".hero-background__grid", { opacity: 0.35, ease: "none" }, 0);
          });

          mm.add("(max-width: 1023px)", () => {
            const scrollTl = gsap.timeline({
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            });

            scrollTl
              .to(".hero-portrait__scroll", { y: -36, ease: "none" }, 0)
              .to(".hero-ribbon__scroll", { y: -14, ease: "none" }, 0)
              .to(".hero-intro", { opacity: 0.35, ease: "none" }, 0);
          });

          cleanupMatchMedia = () => mm.revert();
        }, hero);

        cleanup = () => {
          cleanupMatchMedia?.();
          ctx.revert();
        };
      } catch {
        hero.classList.add("is-ready");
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
      startTimer = window.setTimeout(() => start(), 5600);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      window.removeEventListener(
        "portfolio:preloader-complete",
        onPreloaderComplete,
      );
      cleanup?.();
    };
  }, [heroRef, reducedMotion]);
}
