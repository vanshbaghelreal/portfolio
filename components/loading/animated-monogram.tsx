"use client";

import { useId } from "react";

/**
 * Signature VB mark. The animation is driven by the shared loader timeline:
 * V rises through a vertical mask, B enters through a horizontal mask, the
 * blue dot scales in and the orbit draws around the mark.
 */
export function AnimatedMonogram() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <div className="loader-monogram" data-loader-monogram aria-hidden="true">
      <svg
        className="loader-monogram__svg"
        viewBox="0 0 320 232"
        role="presentation"
      >
        <defs>
          <clipPath id={`loader-v-mask-${uid}`}>
            <rect x="0" y="0" width="134" height="232" />
          </clipPath>
          <clipPath id={`loader-b-mask-${uid}`}>
            <rect x="112" y="0" width="174" height="232" />
          </clipPath>
        </defs>

        <path
          data-loader-orbit-line
          className="loader-monogram__orbit"
          d="M 30 116 A 130 98 0 1 1 290 116 A 130 98 0 1 1 30 116"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="0"
        />

        <g clipPath={`url(#loader-v-mask-${uid})`}>
          <g
            data-loader-v
            className="loader-monogram__group loader-monogram__group--v"
          >
            <text className="loader-monogram__letter" x="20" y="184">
              V
            </text>
          </g>
        </g>

        <g clipPath={`url(#loader-b-mask-${uid})`}>
          <g
            data-loader-b
            className="loader-monogram__group loader-monogram__group--b"
          >
            <text className="loader-monogram__letter" x="122" y="184">
              B
            </text>
          </g>
        </g>

        <circle
          data-loader-dot
          className="loader-monogram__dot"
          cx="284"
          cy="44"
          r="9"
        />
      </svg>
    </div>
  );
}
