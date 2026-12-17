"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { SectionLabel } from "@/components/ui/section-label";
import { MaskedHeading } from "@/components/motion/masked-heading";
import { ProjectCounter } from "@/components/projects/project-counter";
import { ProjectPreview } from "@/components/projects/project-preview";
import { ProjectTransition } from "@/components/motion/project-transition";
import { usePreferences } from "@/components/providers/preferences";
import { cn, prefersReducedMotion } from "@/lib/utils";

function ProjectSummary({
  project,
  onFocus,
}: {
  project: Project;
  onFocus?: () => void;
}) {
  return (
    <div className="work-copy__inner" onFocus={onFocus}>
      <div className="work-copy__meta mono">
        <span className="work-copy__number">{project.number}</span>
        <span className="work-copy__category">{project.category}</span>
      </div>

      <h3 className="work-copy__title">
        {project.title}
        <span>.</span>
      </h3>

      <p className="work-copy__desc">{project.description}</p>

      {project.technologies.length > 0 ? (
        <ul className="work-copy__tech mono" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      ) : (
        <ul className="work-copy__tech work-copy__tech--focus mono" aria-label="Focus areas">
          {project.focus.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      <div className="work-copy__links">
        <Link
          href={`/work/${project.slug}`}
          className="btn btn--primary btn--small"
          data-cursor="open"
          data-cursor-label="Case study"
        >
          Read case study
          <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
        </Link>
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost btn--small"
            data-cursor="external"
          >
            Live site
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

export function SelectedWork() {
  const { reducedMotion } = usePreferences();
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const copiesRef = useRef<Array<HTMLElement | null>>([]);
  const activeProject = projects[active] ?? projects[0];

  useEffect(() => {
    if (reducedMotion || prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    (async () => {
      try {
        const { gsap, ScrollTrigger } = await import("@/lib/gsap");
        if (cancelled) return;

        const mm = gsap.matchMedia();
        mm.add("(min-width: 1024px)", () => {
          const copies = copiesRef.current.filter(
            (copy): copy is HTMLElement => Boolean(copy),
          );
          copies.forEach((copy, index) => {
            ScrollTrigger.create({
              trigger: copy,
              start: "top 58%",
              end: "bottom 58%",
              onEnter: () => setActive(index),
              onEnterBack: () => setActive(index),
            });
          });
        });
        cleanup = () => mm.revert();
      } catch {
        // Manual project links remain usable if ScrollTrigger is unavailable.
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
      id="work"
      className="section section--dark work"
      aria-labelledby="work-heading"
    >
      <div className="work__glow" aria-hidden="true" />
      <div className="shell">
        <header className="work__head">
          <SectionLabel index="01" label="Selected work" />
          <div className="work__head-row">
            <MaskedHeading
              as="h2"
              id="work-heading"
              className="work__heading"
              lines={[
                <span key="work">
                  Selected <em>work.</em>
                </span>,
              ]}
            />
            <div className="work__intro">
              <p className="mono">A COLLECTION OF THINGS I&apos;VE BUILT</p>
              <p>
                Products, studios and experiments — each one a different study
                in how ideas become working systems.
              </p>
            </div>
          </div>
        </header>
      </div>

      <div className="shell work__desktop">
        <div className="work__list">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              ref={(element) => {
                copiesRef.current[index] = element;
              }}
              className={cn("work-copy", active === index && "is-active")}
              onMouseEnter={() => setActive(index)}
              aria-label={`${project.number} ${project.title}`}
            >
              <ProjectSummary
                project={project}
                onFocus={() => setActive(index)}
              />
            </article>
          ))}
        </div>

        <div className="work__stage-wrap">
          <div className="work__stage">
            <div className="work__stage-top">
              <ProjectCounter current={active} total={projects.length} />
              <span className="mono work__stage-status">
                <i aria-hidden="true" />
                {activeProject.status}
              </span>
            </div>

            <Link
              href={`/work/${activeProject.slug}`}
              className="work__stage-link"
              aria-label={`Open ${activeProject.title} case study`}
              data-cursor="view"
              data-cursor-label="Case study"
            >
              <ProjectTransition activeKey={activeProject.slug}>
                <ProjectPreview project={activeProject} compact />
              </ProjectTransition>
            </Link>

            <div className="work__stage-bottom">
              <span className="mono work__stage-hint">
                Scroll to move through the work
              </span>
              <div className="work__progress" aria-hidden="true">
                <span
                  style={{
                    transform: `scaleX(${(active + 1) / projects.length})`,
                  }}
                />
              </div>
              <div className="work__ticks mono" aria-hidden="true">
                {projects.map((project, index) => (
                  <span
                    key={project.slug}
                    className={active === index ? "is-active" : undefined}
                  >
                    {project.number}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shell work__mobile">
        {projects.map((project) => (
          <article className="work-card" key={project.slug}>
            <Link
              href={`/work/${project.slug}`}
              className="work-card__preview"
              aria-label={`Open ${project.title} case study`}
              data-cursor="view"
              data-cursor-label="Case study"
            >
              <ProjectPreview project={project} />
            </Link>
            <ProjectSummary project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}
