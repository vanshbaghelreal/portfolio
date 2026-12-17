export function ProjectSkeleton({
  label = "Loading project preview",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`project-skeleton ${className ?? ""}`.trim()}
      role="status"
      aria-label={label}
    >
      <div className="project-skeleton__frame skeleton" aria-hidden="true">
        <span className="project-skeleton__window" />
      </div>
      <div className="project-skeleton__meta" aria-hidden="true">
        <span className="skeleton skeleton--line" />
        <span className="skeleton skeleton--line skeleton--short" />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function CaseStudySkeleton() {
  return (
    <div className="case-skeleton" role="status" aria-label="Loading case study">
      <header className="case-skeleton__hero">
        <div className="case-skeleton__grid" aria-hidden="true" />
        <div className="shell case-skeleton__inner" aria-hidden="true">
          <div className="case-skeleton__top">
            <span className="skeleton skeleton--line skeleton--short" />
            <span className="skeleton skeleton--line skeleton--short" />
          </div>
          <div className="case-skeleton__hero-grid">
            <div className="case-skeleton__copy">
              <span className="skeleton skeleton--line skeleton--short" />
              <span className="skeleton skeleton--title" />
              <span className="skeleton skeleton--title skeleton--title-short" />
              <span className="skeleton skeleton--line" />
              <span className="skeleton skeleton--line skeleton--short" />
            </div>
            <div className="case-skeleton__media skeleton" />
          </div>
          <div className="case-skeleton__facts">
            {Array.from({ length: 4 }).map((_, index) => (
              <span key={index} className="skeleton skeleton--line" />
            ))}
          </div>
        </div>
      </header>
      <div className="case-skeleton__body shell" aria-hidden="true">
        <span className="skeleton skeleton--line skeleton--short" />
        <span className="skeleton skeleton--title skeleton--title-short" />
        <span className="skeleton skeleton--line" />
        <span className="skeleton skeleton--line" />
        <span className="skeleton skeleton--line skeleton--short" />
      </div>
      <span className="sr-only">Loading case study</span>
    </div>
  );
}

export function ExperimentSkeleton({ label }: { label: string }) {
  return (
    <div
      className="experiment-skeleton"
      role="status"
      aria-label={`Loading ${label}`}
    >
      <div className="experiment-skeleton__bar skeleton" aria-hidden="true" />
      <div className="experiment-skeleton__grid" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, index) => (
          <span key={index} className="skeleton" />
        ))}
      </div>
      <span className="sr-only">Loading {label}</span>
    </div>
  );
}
