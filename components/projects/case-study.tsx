import Link from "next/link";
import { ArrowUpRight, CornerDownLeft } from "lucide-react";
import { statusLabels, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";
import { SectionLabel } from "@/components/ui/section-label";
import { MaskedHeading } from "@/components/motion/masked-heading";
import { RevealImage } from "@/components/motion/image-reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ParallaxMedia } from "@/components/motion/parallax-media";
import { ProjectArtwork } from "@/components/projects/project-artwork";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { NextProject } from "@/components/projects/next-project";

type CaseStudyProps = {
  project: Project;
  nextProject: Project;
  total: number;
};

export function CaseStudy({ project, nextProject, total }: CaseStudyProps) {
  const statusKey =
    project.architecture.layers[0]?.nodes[0]?.status ?? "implemented";
  const titleWords = project.title.split(" ");
  const longTitle = titleWords.some((word) => word.length >= 9);

  return (
    <article className="case">
      <header className="case-hero section--dark">
        <div className="case-hero__lines grid-lines" aria-hidden="true" />
        <div className="shell case-hero__inner">
          <div className="case-hero__top mono">
            <Link href="/#work" className="case-hero__back">
              <span aria-hidden="true">←</span> Selected work
            </Link>
            <span>
              CASE STUDY {project.number} / {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="case-hero__grid">
            <div className="case-hero__copy">
              <SectionLabel index={project.number} label={project.category} />
              <MaskedHeading
                as="h1"
                className={cn(
                  "case-hero__title",
                  longTitle && "case-hero__title--long",
                )}
                lines={titleWords.map((word, index) => (
                  <span key={`${word}-${index}`}>
                    {word}
                    {index === titleWords.length - 1 && (
                      <span className="case-hero__dot">.</span>
                    )}
                  </span>
                ))}
              />
              <TextReveal className="case-hero__lede" delay={120}>
                <p>{project.description}</p>
              </TextReveal>
              <div className="case-hero__actions">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                    data-cursor="external"
                  >
                    Visit live site
                    <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                )}
                <Link href="/#contact" className="btn btn--ghost">
                  Start a conversation
                  <CornerDownLeft size={15} strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <RevealImage className="case-hero__media">
              <ParallaxMedia strength={5}>
                <ProjectArtwork
                  variant={project.artwork}
                  imageSrc={
                    project.preview.kind === "image"
                      ? project.preview.src
                      : undefined
                  }
                  imageAlt={project.preview.alt}
                  priority
                  className="artwork--case-hero"
                />
              </ParallaxMedia>
              <p className="case-hero__caption mono">{project.preview.caption}</p>
            </RevealImage>
          </div>

          <dl className="case-facts">
            <div className="case-facts__item">
              <dt className="mono">Status</dt>
              <dd>
                <span className={`case-status case-status--${project.statusTone}`}>
                  <i aria-hidden="true" />
                  {project.status}
                </span>
              </dd>
            </div>
            <div className="case-facts__item">
              <dt className="mono">Contribution</dt>
              <dd>{project.contribution}</dd>
            </div>
            <div className="case-facts__item">
              <dt className="mono">Focus</dt>
              <dd>{project.focus.join(" · ")}</dd>
            </div>
            <div className="case-facts__item">
              <dt className="mono">Public links</dt>
              <dd>
                {project.links.live ? (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                    data-cursor="external"
                  >
                    Live site ↗
                  </a>
                ) : (
                  <span className="case-facts__muted">
                    Not public yet
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="case-marquee" aria-hidden="true">
        <div className="case-marquee__track">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index} className="mono">
              {project.title} <i>✳</i> {project.category} <i>✳</i>{" "}
              {project.focus.join(" / ")} <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <section className="section section--paper case-section" aria-labelledby="overview-title">
        <div className="shell">
          <SectionLabel index="01" label="Context" />
          <div className="case-two-col">
            <div>
              <h2 id="overview-title" className="case-heading">
                Overview<span>.</span>
              </h2>
              {project.overview.map((paragraph) => (
                <TextReveal as="p" className="case-body case-body--large" key={paragraph}>
                  {paragraph}
                </TextReveal>
              ))}
            </div>
            <div className="case-problem">
              <h3 className="case-subheading">
                The problem<span>.</span>
              </h3>
              {project.problem.map((paragraph) => (
                <TextReveal as="p" className="case-body" key={paragraph}>
                  {paragraph}
                </TextReveal>
              ))}
              <div className="case-pullquote">
                <p className="mono">DESIGN QUESTION</p>
                <p>{project.shortDescription}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--surface case-section" aria-labelledby="challenges-title">
        <div className="shell">
          <SectionLabel index="02" label="Technical challenges" />
          <div className="case-section__head">
            <h2 id="challenges-title" className="case-heading">
              What made it
              <br />
              <em>interesting.</em>
            </h2>
            <p className="case-section__intro">
              The hard parts were rarely isolated features. They were the
              boundaries between people, data and time.
            </p>
          </div>
          <ol className="challenge-grid">
            {project.challenges.map((challenge, index) => (
              <li className="challenge-card" key={challenge.title}>
                <TextReveal delay={index * 50}>
                  <span className="challenge-card__index mono">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="challenge-card__title">{challenge.title}</h3>
                  <p className="challenge-card__body">{challenge.body}</p>
                </TextReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section section--dark case-section case-architecture"
        aria-labelledby="architecture-title"
      >
        <div className="shell">
          <SectionLabel index="03" label="System architecture" />
          <RevealImage>
            <ArchitectureDiagram
              architecture={project.architecture}
              projectTitle={project.title}
            />
          </RevealImage>
        </div>
      </section>

      <section className="section section--surface case-section" aria-labelledby="stack-title">
        <div className="shell">
          <SectionLabel index="04" label="Stack & capabilities" />
          <div className="case-two-col case-two-col--top">
            <div>
              <h2 id="stack-title" className="case-heading">
                Built with<span>.</span>
              </h2>
              {project.technologies.length > 0 ? (
                <ul className="stack-list" aria-label="Technologies used">
                  {project.technologies.map((technology) => (
                    <li key={technology} className="stack-chip mono">
                      {technology}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="case-body">
                  No public technology stack is claimed for this project. The
                  focus areas below describe the work, not a list of tools.
                </p>
              )}
              <ul className="focus-list" aria-label="Project focus">
                {project.focus.map((item) => (
                  <li key={item}>
                    <span className="mono">FOCUS</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="case-subheading">
                Key features<span>.</span>
              </h3>
              <ul className="feature-list">
                {project.features.map((feature, index) => (
                  <li key={feature.title} className="feature-item">
                    <TextReveal delay={index * 40}>
                      <div className="feature-item__top">
                        <span className="feature-item__title">{feature.title}</span>
                        {feature.status && (
                          <span className="feature-item__status mono">
                            {feature.status}
                          </span>
                        )}
                      </div>
                      <p className="feature-item__body">{feature.body}</p>
                    </TextReveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper case-section" aria-labelledby="decisions-title">
        <div className="shell">
          <SectionLabel index="05" label="Engineering decisions" />
          <div className="case-section__head">
            <h2 id="decisions-title" className="case-heading">
              Choices behind
              <br />
              <em>the build.</em>
            </h2>
          </div>
          <ol className="decision-list">
            {project.decisions.map((decision, index) => (
              <li key={decision.title} className="decision-item">
                <TextReveal>
                  <span className="decision-item__index mono">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="decision-item__title">{decision.title}</h3>
                    <p className="decision-item__body">{decision.body}</p>
                  </div>
                </TextReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--dark case-section" aria-labelledby="implementation-title">
        <div className="shell">
          <SectionLabel index="06" label="Implementation notes" />
          <div className="case-section__head">
            <h2 id="implementation-title" className="case-heading">
              Looking at
              <br />
              <em>the work.</em>
            </h2>
            <p className="case-section__intro">
              A closer look at the surfaces and system behind the project, with
              every visual labelled honestly.
            </p>
          </div>

          <div className="impl-list">
            {project.implementation.map((item, index) => (
              <div className="impl-item" key={item.title}>
                <RevealImage className="impl-item__media">
                  {index === 0 ? (
                    <ProjectArtwork
                      variant={project.artwork}
                      imageSrc={
                        project.preview.kind === "image"
                          ? project.preview.src
                          : undefined
                      }
                      imageAlt={project.preview.alt}
                    />
                  ) : (
                    <div className="process-map" role="img" aria-label={`Process map for ${project.title}`}>
                      <div className="process-map__top mono">
                        <span>PROCESS MAP</span>
                        <span>{project.number} / {project.title.toUpperCase()}</span>
                      </div>
                      <div className="process-map__layers">
                        {project.architecture.layers.map((layer, layerIndex) => (
                          <div className="process-map__layer" key={layer.label}>
                            <span className="mono">
                              {String(layerIndex + 1).padStart(2, "0")}
                            </span>
                            <strong>{layer.label}</strong>
                            <span className="mono">
                              {layer.nodes.length}{" "}
                              {layer.nodes.length === 1 ? "NODE" : "NODES"}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="process-map__foot mono">
                        <span className="status-dot status-dot--implemented" />
                        IMPLEMENTED
                        <span className="status-dot status-dot--experimental" />
                        EXPERIMENTAL
                        <span className="status-dot status-dot--planned" />
                        PLANNED
                      </div>
                    </div>
                  )}
                </RevealImage>
                <RevealImage className="impl-item__copy" delay={80}>
                  <span className="mono impl-item__index">
                    FIG. {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="impl-item__title">{item.title}</h3>
                  <p className="case-body">{item.body}</p>
                  <p className="impl-item__caption mono">{item.caption}</p>
                </RevealImage>
              </div>
            ))}
          </div>

          <div className="case-closing-grid">
            <RevealImage className="case-closing-card">
              <figure>
                <span className="case-closing-card__index mono">A</span>
                <blockquote>
                  <p>“{project.learnings[0]}”</p>
                </blockquote>
                <figcaption className="mono">WHAT I LEARNED / 01</figcaption>
              </figure>
              <h3 className="case-subheading">What I learned.</h3>
              <ul className="case-list">
                {project.learnings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </RevealImage>

            <RevealImage className="case-closing-card" delay={90}>
              <span className="case-closing-card__index mono">B</span>
              <h3 className="case-subheading">Known limitations.</h3>
              <ul className="case-list">
                {project.limitations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3 className="case-subheading case-subheading--spaced">
                Verified outcomes.
              </h3>
              <ul className="case-list case-list--check">
                {project.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </RevealImage>
          </div>

          <div className="case-end">
            <p className="mono">
              END OF CASE STUDY / {project.number} — {project.title.toUpperCase()}
            </p>
            <div className="case-end__actions">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                  data-cursor="external"
                >
                  Visit live site
                  <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                </a>
              )}
              <Link href="/#work" className="btn btn--ghost">
                All selected work
                <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <NextProject project={nextProject} />

      <div className="sr-only">
        <p>
          Project status: {project.status}. Architecture reference status:{" "}
          {statusLabels[statusKey]}.
        </p>
      </div>
    </article>
  );
}
