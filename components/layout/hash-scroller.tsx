"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { scrollToHash } from "@/lib/scroll";

export function HashScroller() {
  const pathname = usePathname();

  useEffect(() => {
    let timer = 0;

    const attempt = () => {
      if (!window.location.hash) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        scrollToHash(window.location.hash, true);
      }, 140);
    };

    attempt();
    window.addEventListener("portfolio:lenis-ready", attempt);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("portfolio:lenis-ready", attempt);
    };
  }, [pathname]);

  return null;
}
