"use client";

import { useEffect, useRef } from "react";
import { SectionLabel } from "@/components/ui/section-label";
import { usePreferences } from "@/components/providers/preferences";
import { prefersReducedMotion } from "@/lib/utils";

type Word = string | { text: string; highlight?: boolean; italic?: boolean };

const LINES: Word[][] = [
  ["I", "don't", "just", "write", { text: "code.", highlight: true }],
  ["I", "explore", "how", "technology", "works,"],
  ["how", "systems", "can", "be", "improved,"],
  [
    "and",
    "how",
    "ideas",
    "become",
    { text: "real", highlight: true },
    { text: "products.", highlight: true },
  ],
];

export function Manifesto() {
  const { reducedMotion } = usePreferences();
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (reducedMotion || prefersReducedMotion()) return;
    const section = sectionRef.current;
    const text = textRef.current;
    if (!section || !text) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    (async () => {
      try {
        const { gsap } = await import("@/lib/gsap");
        if (cancelled) return;
        const ctx = gsap.context(() => {
          const words = gsap.utils.toArray<HTMLElement>(".manifesto__word");
          if (words.length === 0) return;
          gsap.fromTo(
            words,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.08,
              scrollTrigger: {
                trigger: text,
                start: "top 80%",
                end: "bottom 58%",
                scrub: 0.6,
              },
            },
          );
        }, section);
        cleanup = () => ctx.revert();
      } catch {
        // All words stay visible if the scroll animation cannot start.
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="section section--paper manifesto"
      aria-labelledby="manifesto-title"
    >
      <div className="manifesto__lines grid-lines" aria-hidden="true" />
      <div className="shell manifesto__inner">
        <div className="manifesto__top">
          <SectionLabel index="NOTE" label="Manifesto" />
          <span className="mono manifesto__note-top">A NOTE ON HOW I WORK</span>
        </div>

        <h2
          ref={textRef}
          id="manifesto-title"
          className="manifesto__text"
          aria-label="I don't just write code. I explore how technology works, how systems can be improved, and how ideas become real products."
        >
          {LINES.map((line, lineIndex) => (
            <span
              className="manifesto__line"
              key={lineIndex}
              aria-hidden="true"
            >
              {line.map((word, wordIndex) => {
                const isObject = typeof word !== "string";
                const text = isObject ? word.text : word;
                return (
                  <span
                    key={`${text}-${wordIndex}`}
                    className={
                      isObject && word.highlight
                        ? "manifesto__word manifesto__em"
                        : "manifesto__word"
                    }
                  >
                    {text}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>

        <div className="manifesto__foot">
          <p className="manifesto__philosophy">
            Stay curious.
            <br />
            <em>Build with purpose.</em>
          </p>
          <div className="manifesto__marginalia mono">
            <span>01 — Question the default</span>
            <span>02 — Make it useful</span>
            <span>03 — Leave it clearer</span>
          </div>
        </div>
      </div>
    </section>
  );
}
