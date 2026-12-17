"use client";

import { useRef } from "react";
import { HeroBackground } from "@/components/hero/hero-background";
import { OrbitalGraphics } from "@/components/hero/orbital-graphics";
import { SplitName } from "@/components/hero/split-name";
import { CurvedTextRibbon } from "@/components/hero/curved-text-ribbon";
import { HeroPortrait } from "@/components/hero/hero-portrait";
import { HeroIntroduction } from "@/components/hero/hero-introduction";
import { RotatingTextStamp } from "@/components/hero/rotating-text-stamp";
import { HeroMetadata } from "@/components/hero/hero-metadata";
import { HeroMotionProvider } from "@/components/hero/hero-motion-provider";

export function PortfolioHero() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <HeroMotionProvider heroRef={heroRef}>
      <section
        ref={heroRef}
        id="top"
        className="portfolio-hero"
        aria-labelledby="hero-name"
      >
        <HeroBackground />
        <OrbitalGraphics />

        <div className="hero-decor" aria-hidden="true">
          <span className="hero-decor__crosshair hero-decor__crosshair--tl" />
          <span className="hero-decor__crosshair hero-decor__crosshair--tr" />
          <span className="hero-decor__crosshair hero-decor__crosshair--bl" />
          <span className="hero-decor__crosshair hero-decor__crosshair--br" />
          <span className="hero-decor__matrix" />
          <span className="hero-decor__ring" />
          <span className="hero-decor__index mono">
            <strong>00</strong>
            <span>INTRODUCTION</span>
            <i />
          </span>
        </div>

        <div className="hero-content">
          <HeroMetadata variant="top" />

          <p className="hero-statement" data-hero-reveal="statement">
            Building software
            <br />
            that{" "}
            <span className="hero-statement__accent">
              matters.
              <svg
                className="hero-underline"
                viewBox="0 0 220 14"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  className="hero-underline__path"
                  d="M 3 8 C 38 2, 76 12, 116 6 C 152 1, 188 4, 217 8"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset="0"
                />
              </svg>
            </span>
          </p>

          <div className="hero-stage">
            <SplitName />
            <CurvedTextRibbon />
            <HeroPortrait />
          </div>

          <HeroIntroduction />
          <RotatingTextStamp />
          <HeroMetadata variant="bottom" />
        </div>
      </section>
    </HeroMotionProvider>
  );
}
