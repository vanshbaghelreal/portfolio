"use client";

import { scrollToId } from "@/lib/scroll";

export function RotatingTextStamp() {
  return (
    <a
      href="#expertise"
      className="hero-stamp"
      data-hero-reveal="stamp"
      aria-label="Explore technical expertise"
      onClick={(event) => {
        event.preventDefault();
        scrollToId("expertise");
      }}
      data-cursor="open"
      data-cursor-label="Skills"
    >
      <svg
        className="hero-stamp__svg"
        viewBox="0 0 160 160"
        aria-hidden="true"
      >
        <defs>
          <path
            id="hero-stamp-path"
            d="M 80 80 m -58 0 a 58 58 0 1 1 116 0 a 58 58 0 1 1 -116 0"
          />
        </defs>
        <g className="hero-stamp__ring">
          <text>
            <textPath href="#hero-stamp-path" startOffset="0">
              SOFTWARE • SECURITY • DESIGN • SYSTEMS • SOFTWARE • SECURITY •
              DESIGN • SYSTEMS •{" "}
            </textPath>
          </text>
        </g>
      </svg>

      <span className="hero-stamp__center" aria-hidden="true">
        <span className="hero-stamp__plus">+</span>
        <span className="hero-stamp__arrow">↗</span>
      </span>
    </a>
  );
}
