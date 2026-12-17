"use client";

import { Search } from "lucide-react";
import { openCommandPalette } from "@/lib/scroll";

export function SearchTrigger() {
  return (
    <button
      type="button"
      className="site-nav__search"
      onClick={openCommandPalette}
      aria-label="Search portfolio"
      data-tooltip="Search portfolio"
      data-cursor="default"
      data-nav-reveal="search"
    >
      <Search size={17} strokeWidth={1.7} aria-hidden="true" />
    </button>
  );
}
