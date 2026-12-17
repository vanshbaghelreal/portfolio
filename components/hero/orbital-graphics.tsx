"use client";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function OrbitalGraphics() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="hero-orbitals" aria-hidden="true">
      <svg viewBox="0 0 900 700" fill="none" role="presentation">
        <defs>
          <path
            id="hero-orbit-path-one"
            d="M 450 350 m -360 0 a 360 120 0 1 0 720 0 a 360 120 0 1 0 -720 0"
          />
          <path
            id="hero-orbit-path-two"
            d="M 450 350 m -292 0 a 292 88 0 1 0 584 0 a 292 88 0 1 0 -584 0"
          />
        </defs>

        <g transform="rotate(-18 450 350)">
          <use
            href="#hero-orbit-path-one"
            className="hero-orbitals__path"
            strokeWidth="1"
          />
          <circle className="hero-orbitals__marker" r="3.6">
            {!reducedMotion && (
              <animateMotion dur="18s" repeatCount="indefinite">
                <mpath href="#hero-orbit-path-one" />
              </animateMotion>
            )}
          </circle>
        </g>

        <g transform="rotate(24 450 350)">
          <use
            href="#hero-orbit-path-two"
            className="hero-orbitals__path hero-orbitals__path--accent"
            strokeWidth="1"
          />
        </g>
      </svg>
    </div>
  );
}
