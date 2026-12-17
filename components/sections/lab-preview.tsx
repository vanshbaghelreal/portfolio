import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experiments } from "@/content/lab";
import { SectionLabel } from "@/components/ui/section-label";
import { MaskedHeading } from "@/components/motion/masked-heading";

function LabMiniArt({ id }: { id: string }) {
  if (id === "grid-field") {
    return (
      <div className="lab-mini lab-mini--grid" aria-hidden="true">
        {Array.from({ length: 48 }).map((_, index) => (
          <span
            key={index}
            style={{
              opacity: 0.14 + (((index * 7 + (index % 5) * 3) % 13) / 16),
            }}
          />
        ))}
      </div>
    );
  }

  if (id === "signal") {
    return (
      <div className="lab-mini lab-mini--signal" aria-hidden="true">
        <svg viewBox="0 0 320 120" preserveAspectRatio="none">
          <path d="M0 60 C20 60 24 20 40 20 S60 100 80 100 S100 34 120 34 S140 86 160 86 S180 8 200 8 S220 112 240 112 S260 46 280 46 S300 60 320 60" />
          <line x1="0" y1="60" x2="320" y2="60" />
        </svg>
      </div>
    );
  }

  return (
    <div className="lab-mini lab-mini--lens" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <i />
    </div>
  );
}

export function LabPreview() {
  return (
    <section
      id="lab"
      className="section section--surface lab-preview"
      aria-labelledby="lab-heading"
    >
      <div className="shell">
        <SectionLabel index="05" label="The Lab" />

        <div className="lab-preview__head">
          <MaskedHeading
            as="h2"
            id="lab-heading"
            className="lab-preview__heading"
            lines={[
              <span key="lab">
                The <em>Lab.</em>
              </span>,
            ]}
          />
          <div className="lab-preview__intro">
            <p>A space for curiosity, code and experiments.</p>
            <Link href="/lab" className="btn btn--ghost btn--small">
              Enter the lab
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ul className="lab-cards">
          {experiments.map((experiment) => (
            <li key={experiment.id} className="lab-card">
              <Link
                href={`/lab#${experiment.id}`}
                className="lab-card__link"
                data-cursor="open"
                data-cursor-label="Open experiment"
              >
                <div className="lab-card__top mono">
                  <span>{experiment.index}</span>
                  <span className="lab-card__status">
                    <i aria-hidden="true" /> Live experiment
                  </span>
                </div>
                <LabMiniArt id={experiment.id} />
                <h3 className="lab-card__title">{experiment.title}</h3>
                <p className="lab-card__category mono">{experiment.category}</p>
                <p className="lab-card__summary">{experiment.summary}</p>
                <span className="lab-card__open mono">
                  Open experiment
                  <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="lab-preview__bench mono">
          ON THE BENCH / 3D FORMS · SYSTEM MAPS · DEVELOPER TOOLS —{" "}
          <Link href="/lab#bench">see what&apos;s next</Link>
        </p>
      </div>
    </section>
  );
}
