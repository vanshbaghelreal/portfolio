"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { journey } from "@/content/journey";
import { SectionLabel } from "@/components/ui/section-label";
import { MaskedHeading } from "@/components/motion/masked-heading";
import { usePreferences } from "@/components/providers/preferences";
import { cn, prefersReducedMotion } from "@/lib/utils";

export function Journey() {
  const { reducedMotion } = usePreferences();
  const [active, setActive] = useState(journey.length - 1);
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion || prefersReducedMotion()) return;
    const section = sectionRef.current;
    const list = listRef.current;
    const fill = fillRef.current;
    if (!section || !list || !fill) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    (async () => {
      try {
        const { gsap, ScrollTrigger } = await import("@/lib/gsap");
        if (cancelled) return;

        const ctx = gsap.context(() => {
          gsap.fromTo(
            fill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: list,
                start: "top 62%",
                end: "bottom 72%",
                scrub: 0.5,
              },
            },
          );

          const items = gsap.utils.toArray<HTMLElement>(".journey-item");
          items.forEach((item, index) => {
            gsap.fromTo(
              item,
              { opacity: 0, y: 30 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: item,
                  start: "top 86%",
                  once: true,
                },
              },
            );
            ScrollTrigger.create({
              trigger: item,
              start: "top 62%",
              end: "bottom 62%",
              onEnter: () => setActive(index),
              onEnterBack: () => setActive(index),
            });
          });
        }, section);
        cleanup = () => ctx.revert();
      } catch {
        // The timeline remains fully readable without scroll animation.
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
      id="journey"
      className="section section--dark journey"
      aria-labelledby="journey-title"
    >
      <div className="shell">
        <SectionLabel index="04" label="Journey" />
        <div className="journey__head">
          <MaskedHeading
            as="h2"
            id="journey-title"
            className="journey__heading"
            lines={[
              "Still building",
              <span key="story">
                my <em>story.</em>
              </span>,
            ]}
          />
          <div className="journey__intro">
            <p>
              A sequence of chapters, not a list of job titles. No invented
              dates or roles — just the work that has shaped how I build.
            </p>
            <p className="mono">07 CHAPTERS / CURRENTLY WRITING CHAPTER 07</p>
          </div>
        </div>

        <div className="journey__layout">
          <div className="journey__rail" aria-hidden="true">
            <span className="journey__rail-track">
              <span ref={fillRef} className="journey__rail-fill" />
            </span>
          </div>

          <ol ref={listRef} className="journey__list">
            {journey.map((milestone, index) => {
              const isActive = active === index;
              const detailId = `journey-detail-${milestone.id}`;
              return (
                <li
                  key={milestone.id}
                  className={cn(
                    "journey-item",
                    isActive && "is-active",
                    milestone.current && "is-current",
                  )}
                >
                  <button
                    type="button"
                    className="journey-item__trigger"
                    onClick={() => setActive(isActive ? -1 : index)}
                    aria-expanded={isActive}
                    aria-controls={detailId}
                    data-cursor="default"
                  >
                    <span className="journey-item__index mono">
                      {milestone.index}
                    </span>
                    <span className="journey-item__main">
                      <span className="journey-item__chapter mono">
                        {milestone.chapter}
                        {milestone.current && (
                          <i className="journey-item__current">
                            <b aria-hidden="true" /> Current chapter
                          </i>
                        )}
                      </span>
                      <span className="journey-item__title">
                        {milestone.title}
                      </span>
                      <span className="journey-item__desc">
                        {milestone.description}
                      </span>
                    </span>
                    <span className="journey-item__toggle" aria-hidden="true">
                      <Plus size={18} strokeWidth={1.5} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={detailId}
                        className="journey-item__detail"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p>{milestone.detail}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
