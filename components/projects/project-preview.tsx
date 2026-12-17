import type { Project } from "@/content/projects";
import { ProjectArtwork } from "@/components/projects/project-artwork";

type ProjectPreviewProps = {
  project: Project;
  priority?: boolean;
  compact?: boolean;
};

export function ProjectPreview({
  project,
  priority = false,
  compact = false,
}: ProjectPreviewProps) {
  return (
    <figure className="project-preview">
      <div className="project-preview__frame">
        <ProjectArtwork
          variant={project.artwork}
          imageSrc={project.preview.kind === "image" ? project.preview.src : undefined}
          imageAlt={project.preview.alt}
          priority={priority}
        />
      </div>
      {!compact && (
        <figcaption className="project-preview__caption">
          <span className="mono project-preview__label">
            {project.preview.label}
          </span>
          <span className="project-preview__note">
            {project.preview.caption}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
