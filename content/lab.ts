export type LabExperiment = {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  status: "live" | "review" | "bench";
  tags: string[];
};

export const experiments: LabExperiment[] = [
  {
    id: "grid-field",
    index: "01",
    title: "Grid Field",
    category: "Creative coding / Web experiment",
    summary: "A responsive grid that reacts to the pointer, then settles.",
    description:
      "A small procedural field built with DOM and CSS. Move across it to wake cells, then let the field relax. It is a study in restraint: one grid, one accent and no libraries.",
    status: "live",
    tags: ["DOM", "CSS", "Pointer"],
  },
  {
    id: "signal",
    index: "02",
    title: "Signal",
    category: "Audio & visual experiment",
    summary: "Shape a waveform, then hear the tone it describes.",
    description:
      "A tiny sound lab. Adjust frequency, amplitude and harmonic blend to redraw the waveform. Press play to hear the tone — generated live in your browser and only after you ask for it.",
    status: "live",
    tags: ["Web Audio", "SVG", "Generative"],
  },
  {
    id: "pattern-lens",
    index: "03",
    title: "Pattern Lens",
    category: "Cybersecurity / Developer tool",
    summary: "Spot common sensitive patterns before sharing text.",
    description:
      "A local-only redaction helper. Paste text to find email addresses, IPv4 addresses, phone-like numbers and token-like strings. Nothing leaves your browser and nothing is sent to a server.",
    status: "live",
    tags: ["Client-side", "Privacy", "Regex"],
  },
];

export const benchExperiments = [
  {
    title: "Wireframe study",
    category: "3D experiment",
    summary: "A light WebGL form study with a static fallback, built only if it earns its weight.",
  },
  {
    title: "Stack trace",
    category: "Web experiment",
    summary: "A visual notebook for dependency graphs and system maps.",
  },
  {
    title: "Release notes generator",
    category: "Developer tool",
    summary: "A small tool for turning commit history into human release notes.",
  },
];
