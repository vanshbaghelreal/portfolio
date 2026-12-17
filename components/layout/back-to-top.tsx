"use client";

import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/lib/scroll";

export function BackToTop() {
  return (
    <button
      type="button"
      className="back-to-top mono"
      onClick={() => scrollToTop()}
      data-cursor="default"
    >
      <span>Back to top</span>
      <ArrowUp size={15} strokeWidth={1.6} aria-hidden="true" />
    </button>
  );
}
