"use client";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * Thin elliptical orbit and electric-blue orbital marker behind the loader
 * composition. The marker travels with SVG motion only when motion is allowed.
 */
export function LoadingOrbit() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="loading-orbit" aria-hidden="true">
      <svg viewBox="0 0 900 760" fill="none" role="presentation">
        <defs>
          <path
            id="loader-orbit-path"
            d="M 450 380 m -386 0 a 386 138 0 1 0 772 0 a 386 138 0 1 0 -772 0"
          />
        </defs>

        <g transform="rotate(-18 450 380)">
          <path
            data-loader-orbit-line
            className="loading-orbit__line"
            d="M 450 380 m -386 0 a 386 138 0 1 0 772 0 a 386 138 0 1 0 -772 0"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="0"
          />
          <circle className="loading-orbit__marker" r="4.2">
            {!reducedMotion ? (
              <animateMotion dur="16s" repeatCount="indefinite">
                <mpath href="#loader-orbit-path" />
              </animateMotion>
            ) : null}
          </circle>
        </g>

        <g transform="rotate(22 450 380)">
          <ellipse
            className="loading-orbit__line loading-orbit__line--soft"
            cx="450"
            cy="380"
            rx="292"
            ry="92"
          />
        </g>
      </svg>
    </div>
  );
}
