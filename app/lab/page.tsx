import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { benchExperiments } from "@/content/lab";
import { MaskedHeading } from "@/components/motion/masked-heading";
import { SectionLabel } from "@/components/ui/section-label";
import { TextReveal } from "@/components/motion/text-reveal";
import {
  GridFieldExperiment,
  PatternLensExperiment,
  SignalExperiment,
} from "@/components/lab/experiment-loader";

export const metadata: Metadata = {
  title: "The Lab — Experiments in code, sound and privacy",
  description:
    "The Lab by Vansh Baghel: small, working experiments in creative coding, browser audio and client-side privacy.",
  alternates: { canonical: "/lab" },
  openGraph: {
    title: "The Lab — Vansh Baghel",
    description:
      "A space for curiosity, code and experiments. Small working studies in creative coding, sound and privacy.",
    url: "/lab",
  },
};

const experimentMeta = [
  {
    id: "grid-field",
    number: "01",
    index: "01",
    title: "Grid Field",
    category: "Creative coding / Web experiment",
    description:
      "A responsive field built with plain DOM and CSS. Move across it to wake cells around the pointer, then watch the grid settle without a single library.",
    interaction: "Move or drag across the grid. Use “Settle field” to reset.",
    tags: ["DOM", "CSS custom properties", "Pointer events"],
  },
  {
    id: "signal",
    number: "02",
    index: "02",
    title: "Signal",
    category: "Audio & visual experiment",
    description:
      "A small sound lab: shape a waveform with three controls, then hear the tone it describes. The sound is generated live by your browser — no audio file is loaded and nothing plays without your click.",
    interaction: "Adjust the sliders. Press “Play tone” only when you want sound.",
    tags: ["Web Audio API", "SVG", "Generative"],
  },
  {
    id: "pattern-lens",
    number: "03",
    index: "03",
    title: "Pattern Lens",
    category: "Cybersecurity / Developer tool",
    description:
      "A local-only helper for reviewing text before sharing it. It finds common sensitive patterns and produces a redacted copy. Everything runs in this tab, and the sample values are fictional.",
    interaction: "Edit or paste text. Review the highlighted result before copying.",
    tags: ["Client-side", "Privacy", "Pattern matching"],
  },
];

export default function LabPage() {
  return (
    <main id="main-content" className="lab-page">
      <header className="lab-hero section--dark">
        <div className="lab-hero__lines grid-lines" aria-hidden="true" />
        <div className="lab-hero__glow" aria-hidden="true" />
        <div className="shell lab-hero__inner">
          <Link href="/#lab" className="lab-hero__back mono">
            <span aria-hidden="true">←</span> Back to portfolio
          </Link>
          <SectionLabel index="LAB" label="Experiments in public" />
          <div className="lab-hero__row">
            <MaskedHeading
              as="h1"
              className="lab-hero__title"
              lines={[
                <span key="lab">
                  The <em>Lab.</em>
                </span>,
              ]}
            />
            <div className="lab-hero__intro">
              <TextReveal as="p" className="lab-hero__lede" delay={80}>
                A space for curiosity, code and experiments.
              </TextReveal>
              <p className="mono">
                LIVE STUDIES ONLY. WORK IN PROGRESS STAYS ON THE BENCH — NEVER
                DRESSED UP AS FINISHED.
              </p>
              <div className="lab-hero__meta mono">
                <span>3 LIVE EXPERIMENTS</span>
                <span>0 LIBRARIES REQUIRED</span>
                <span>0 DATA SENT</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="lab-index-strip mono" aria-hidden="true">
        <div className="lab-index-strip__track">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>
              GRID FIELD <i>✳</i> SIGNAL <i>✳</i> PATTERN LENS <i>✳</i> ON THE
              BENCH <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      {experimentMeta.map((meta, index) => (
        <section
          key={meta.id}
          id={meta.id}
          className={`section lab-exp ${index % 2 === 0 ? "section--dark" : "section--surface"}`}
          aria-labelledby={`${meta.id}-title`}
        >
          <div className="shell">
            <div className="lab-exp__head">
              <div className="lab-exp__headline">
                <p className="mono lab-exp__kicker">
                  EXPERIMENT {meta.number} / {meta.category.toUpperCase()}
                </p>
                <h2 id={`${meta.id}-title`} className="lab-exp__title">
                  {meta.title}
                  <span>.</span>
                </h2>
              </div>
              <div className="lab-exp__copy">
                <p>{meta.description}</p>
                <p className="mono lab-exp__interaction">
                  INTERACTION / {meta.interaction.toUpperCase()}
                </p>
                <ul className="lab-exp__tags mono">
                  {meta.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </div>

            <TextReveal className="lab-exp__stage">
              {meta.id === "grid-field" && <GridFieldExperiment />}
              {meta.id === "signal" && <SignalExperiment />}
              {meta.id === "pattern-lens" && <PatternLensExperiment />}
            </TextReveal>
          </div>
        </section>
      ))}

      <section
        id="bench"
        className="section section--dark lab-bench"
        aria-labelledby="bench-title"
      >
        <div className="shell">
          <SectionLabel index="04" label="On the bench" />
          <div className="lab-bench__head">
            <h2 id="bench-title" className="lab-bench__title">
              Being built<span>.</span>
            </h2>
            <p>
              These ideas are not finished, so they are not shown as working
              demos. They sit here as an honest queue until they earn a live
              section.
            </p>
          </div>
          <ul className="bench-grid">
            {benchExperiments.map((experiment, index) => (
              <li key={experiment.title} className="bench-card">
                <div className="bench-card__top mono">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span className="bench-card__status">
                    <i aria-hidden="true" /> In progress
                  </span>
                </div>
                <h3 className="bench-card__title">{experiment.title}</h3>
                <p className="mono bench-card__category">{experiment.category}</p>
                <p className="bench-card__summary">{experiment.summary}</p>
              </li>
            ))}
          </ul>
          <div className="lab-bench__foot">
            <p className="mono">
              <FlaskConical size={15} strokeWidth={1.5} aria-hidden="true" />
              NEW EXPERIMENTS ARE ADDED ONLY WHEN THEY ACTUALLY WORK.
            </p>
            <Link href="/#lab" className="btn btn--ghost btn--small">
              Back to the portfolio
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
