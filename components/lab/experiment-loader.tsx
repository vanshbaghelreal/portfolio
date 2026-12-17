"use client";

import dynamic from "next/dynamic";
import { ExperimentSkeleton } from "@/components/loading/project-skeleton";

const GridField = dynamic(
  () =>
    import("@/components/lab/grid-field").then((module) => module.GridField),
  {
    ssr: false,
    loading: () => <ExperimentSkeleton label="Grid Field" />,
  },
);

const SignalLab = dynamic(
  () =>
    import("@/components/lab/signal-lab").then((module) => module.SignalLab),
  {
    ssr: false,
    loading: () => <ExperimentSkeleton label="Signal" />,
  },
);

const PatternLens = dynamic(
  () =>
    import("@/components/lab/pattern-lens").then((module) => module.PatternLens),
  {
    ssr: false,
    loading: () => <ExperimentSkeleton label="Pattern Lens" />,
  },
);

export function GridFieldExperiment() {
  return <GridField />;
}

export function SignalExperiment() {
  return <SignalLab />;
}

export function PatternLensExperiment() {
  return <PatternLens />;
}
