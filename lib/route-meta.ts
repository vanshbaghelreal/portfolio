export type RouteMeta = {
  eyebrow: string;
  title: string;
  caption: string;
};

const projectMeta: Record<
  string,
  { number: string; title: string; category: string }
> = {
  trazofy: {
    number: "01",
    title: "Trazofy",
    category: "Commerce / Full-stack engineering",
  },
  sanrakx: {
    number: "02",
    title: "SanrakX",
    category: "Digital studio / Entrepreneurship",
  },
  "animation-studio": {
    number: "03",
    title: "Animation Studio",
    category: "AI / Creative engineering",
  },
  "cybersecurity-lab": {
    number: "04",
    title: "Cybersecurity Lab",
    category: "Security / Research",
  },
};

export function getRouteMeta(pathname: string): RouteMeta {
  const clean = pathname.replace(/\/+$/, "") || "/";

  if (clean === "/") {
    return {
      eyebrow: "00 / PORTFOLIO",
      title: "Vansh Baghel",
      caption: "Returning to index",
    };
  }

  if (clean === "/lab") {
    return {
      eyebrow: "05 / THE LAB",
      title: "Experiments",
      caption: "Opening lab",
    };
  }

  if (clean === "/privacy") {
    return {
      eyebrow: "06 / PRIVACY",
      title: "Privacy notice",
      caption: "Opening page",
    };
  }

  const workMatch = /^\/work\/([^/]+)$/.exec(clean);
  if (workMatch) {
    const project = projectMeta[workMatch[1]];
    if (project) {
      return {
        eyebrow: `${project.number} / SELECTED WORK`,
        title: project.title,
        caption: `${project.category} — Opening project`,
      };
    }
    return {
      eyebrow: "01 / SELECTED WORK",
      title: "Case study",
      caption: "Opening project",
    };
  }

  return {
    eyebrow: "VANSH BAGHEL / PORTFOLIO",
    title: "Opening page",
    caption: "Loading destination",
  };
}
