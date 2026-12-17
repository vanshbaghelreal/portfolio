"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { getRouteMeta, type RouteMeta } from "@/lib/route-meta";

type OverlayState = {
  meta: RouteMeta;
  phase: "enter" | "exit";
  key: number;
};

type PendingRoute = {
  targetPath: string;
  startedAt: number;
};

const MIN_VISIBLE_MS = 0;
const EXIT_CLEAR_MS = 360;
const NAVIGATION_FALLBACK_MS = 3200;
const HISTORY_COVER_MS = 60;

function pathnameOf(url: URL) {
  return url.pathname.replace(/\/+$/, "") || "/";
}

/**
 * Lightweight internal route transition. It begins on a normal internal link
 * click, waits for Next.js to commit the destination route, then wipes away.
 * Hash-only links, external links, slow fallbacks and browser history stay
 * functional without router.events.
 */
export function RouteTransition() {
  const pathname = usePathname();
  const [overlay, setOverlay] = useState<OverlayState | null>(null);
  const pathnameRef = useRef(pathname);
  const pendingRef = useRef<PendingRoute | null>(null);
  const exitTimerRef = useRef(0);
  const clearTimerRef = useRef(0);
  const fallbackTimerRef = useRef(0);

  const finish = useCallback((meta: RouteMeta) => {
    window.clearTimeout(exitTimerRef.current);
    window.clearTimeout(fallbackTimerRef.current);
    pendingRef.current = null;
    setOverlay((previous) => {
      if (!previous) return previous;
      return {
        meta,
        phase: "exit",
        key: previous.key,
      };
    });
    window.clearTimeout(clearTimerRef.current);
    clearTimerRef.current = window.setTimeout(() => {
      setOverlay(null);
    }, EXIT_CLEAR_MS);
  }, []);

  useEffect(() => {
    const begin = (targetPath: string) => {
      window.clearTimeout(exitTimerRef.current);
      window.clearTimeout(clearTimerRef.current);
      window.clearTimeout(fallbackTimerRef.current);
      const meta = getRouteMeta(targetPath);
      const startedAt = performance.now();
      pendingRef.current = { targetPath, startedAt };
      setOverlay({ meta, phase: "enter", key: startedAt });

      fallbackTimerRef.current = window.setTimeout(() => {
        finish(getRouteMeta(targetPath));
      }, NAVIGATION_FALLBACK_MS);
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      const nextPath = pathnameOf(url);
      const currentPath = pathnameOf(new URL(window.location.href));
      if (nextPath === currentPath) return;

      begin(nextPath);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.clearTimeout(exitTimerRef.current);
      window.clearTimeout(clearTimerRef.current);
      window.clearTimeout(fallbackTimerRef.current);
    };
  }, [finish]);

  useEffect(() => {
    const previous = pathnameRef.current;
    pathnameRef.current = pathname;
    if (previous === pathname) return;

    const pending = pendingRef.current;
    if (pending) {
      const elapsed = performance.now() - pending.startedAt;
      const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = window.setTimeout(
        () => finish(getRouteMeta(pathname)),
        wait,
      );
    } else {
      // Browser back/forward or programmatic navigation. Keep the history
      // behavior intact and cover the committed swap with a short wipe.
      window.clearTimeout(exitTimerRef.current);
      window.clearTimeout(clearTimerRef.current);
      const meta = getRouteMeta(pathname);
      const startedAt = performance.now();
      pendingRef.current = { targetPath: pathname, startedAt };
      setOverlay({ meta, phase: "enter", key: startedAt });
      exitTimerRef.current = window.setTimeout(() => {
        finish(meta);
      }, HISTORY_COVER_MS);
    }
  }, [finish, pathname]);

  if (!overlay) return null;

  return (
    <div
      key={overlay.key}
      className="route-transition"
      data-phase={overlay.phase}
      role="status"
      aria-live="polite"
      aria-label={`Opening ${overlay.meta.title}`}
    >
      <div className="route-transition__grid" aria-hidden="true" />
      <div className="route-transition__top mono" aria-hidden="true">
        <span className="route-transition__brand">
          VB<i />
        </span>
        <span>Vansh Baghel / Portfolio</span>
      </div>

      <div className="route-transition__center" aria-hidden="true">
        <p className="mono route-transition__eyebrow">{overlay.meta.eyebrow}</p>
        <p className="route-transition__title">
          {overlay.meta.title}
          <span>.</span>
        </p>
        <p className="mono route-transition__caption">{overlay.meta.caption}</p>
      </div>

      <div className="route-transition__progress" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
