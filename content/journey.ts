export type JourneyMilestone = {
  id: string;
  index: string;
  chapter: string;
  title: string;
  description: string;
  detail: string;
  current?: boolean;
};

export const journey: JourneyMilestone[] = [
  {
    id: "first-lines",
    index: "01",
    chapter: "The beginning",
    title: "First lines of code",
    description:
      "Started the development journey by taking small ideas apart and rebuilding them with HTML, CSS and JavaScript.",
    detail:
      "The first chapter was less about a finished product and more about the habit of opening the editor. Every small page added another piece of how the web works.",
  },
  {
    id: "full-stack",
    index: "02",
    chapter: "Learning the craft",
    title: "Learning full-stack development",
    description:
      "Moved from static pages into React, Next.js, APIs, databases and the work of carrying an idea through the whole stack.",
    detail:
      "The more layers I touched, the more interesting the connections became. Front-end details only make sense when you understand the data and services behind them.",
  },
  {
    id: "sanrakx",
    index: "03",
    chapter: "Building a studio",
    title: "Starting SanrakX",
    description:
      "Helped shape an independent digital studio around software, creative technology and digital production.",
    detail:
      "SanrakX turned engineering into a broader practice: positioning, visual identity, production and working with people who bring an idea to the table.",
  },
  {
    id: "trazofy",
    index: "04",
    chapter: "Thinking in systems",
    title: "Building Trazofy",
    description:
      "Started building a multi-vendor commerce platform and learning how product surfaces, data and background work fit together.",
    detail:
      "Trazofy pushed the learning backend: queues, caching, relational modelling and the many small decisions that keep a marketplace coherent.",
  },
  {
    id: "ai-animation",
    index: "05",
    chapter: "Creative engineering",
    title: "Exploring AI animation",
    description:
      "Began experimenting with a desktop workspace for AI-assisted animated storytelling, rendering, audio and video.",
    detail:
      "Animation Studio is where story, code and sound meet. It is a reminder that engineering can be a creative medium rather than only a delivery mechanism.",
  },
  {
    id: "security",
    index: "06",
    chapter: "Learning defensively",
    title: "Developing security knowledge",
    description:
      "Started building authorized labs and defensive experiments around networks, web applications, authentication and investigation.",
    detail:
      "Security is changing how I read every system: what does it trust, where can it fail and what would make the safe path the obvious one?",
  },
  {
    id: "now",
    index: "07",
    chapter: "The current chapter",
    title: "Still learning. Still building.",
    description:
      "Improving the fundamentals, deepening full-stack engineering and turning experiments into work that is useful to real people.",
    detail:
      "The next chapter is about depth: stronger systems, clearer craft, better security habits and projects that earn their place in the world.",
    current: true,
  },
];
