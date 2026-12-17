"use client";

import Image from "next/image";
import { useRef } from "react";
import { profile } from "@/content/profile";
import { usePointerParallax } from "@/hooks/use-pointer-parallax";

export function HeroPortrait() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  usePointerParallax(parallaxRef);

  const portrait = profile.portrait;
  const isPlaceholder = !portrait;
  const src = portrait?.src ?? "/images/hero-portrait.png";
  const alt =
    portrait?.alt ??
    "Portrait placeholder for Vansh Baghel. Replace with the original transparent portrait.";
  const width = portrait?.width ?? 900;
  const height = portrait?.height ?? 1350;

  return (
    <div className="hero-portrait" data-hero-reveal="portrait">
      <div className="hero-portrait__scroll">
        <div ref={parallaxRef} className="hero-portrait__parallax">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority
            sizes="(min-width: 1024px) 42vw, 86vw"
            className="hero-portrait__image"
          />
          {isPlaceholder ? (
            <span className="hero-portrait__placeholder-label mono">
              PORTRAIT PLACEHOLDER / AWAITING ORIGINAL
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
