import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectArtwork } from "@/components/projects/project-artwork";

type NextProjectProps = {
  project: Project;
};

export function NextProject({ project }: NextProjectProps) {
  return (
    <section className="next-project" aria-labelledby="next-project-title">
      <div className="shell">
        <Link
          href={`/work/${project.slug}`}
          className="next-project__link"
          data-cursor="open"
          data-cursor-label="Next case study"
        >
          <div className="next-project__top mono">
            <span>Next project</span>
            <span>{project.number} / 04</span>
          </div>
          <div className="next-project__row">
            <h2 id="next-project-title" className="next-project__title">
              {project.title}
              <span aria-hidden="true">.</span>
            </h2>
            <span className="next-project__arrow" aria-hidden="true">
              <ArrowUpRight size={44} strokeWidth={1.1} />
            </span>
          </div>
          <p className="next-project__category mono">{project.category}</p>
          <div className="next-project__art" aria-hidden="true">
            <ProjectArtwork
              variant={project.artwork}
              imageSrc={
                project.preview.kind === "image" ? project.preview.src : undefined
              }
              imageAlt={project.preview.alt}
            />
          </div>
        </Link>
      </div>
    </section>
  );
}
