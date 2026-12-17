export type SkillLevel = "working" | "learning";

export type Skill = {
  name: string;
  icon: string;
  level: SkillLevel;
  summary: string;
  usedIn: string[];
};

export type SkillCategory = {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  note: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    index: "01",
    label: "Frontend",
    title: "Interfaces that feel considered.",
    description:
      "The layer people touch. I care about type, motion, accessibility and the discipline of making a complex product feel simple.",
    note: "Working knowledge, built through real projects and continuous practice.",
    skills: [
      {
        name: "HTML",
        icon: "FileCode2",
        level: "working",
        summary:
          "Semantic structure is the base of every interface. I write markup that gives content meaning before styling makes it look good.",
        usedIn: ["SanrakX", "Trazofy"],
      },
      {
        name: "CSS",
        icon: "Braces",
        level: "working",
        summary:
          "Layout, responsive systems, motion and visual detail. I use modern CSS for fluid type, grid and the small interactions that give a page character.",
        usedIn: ["SanrakX", "Animation Studio"],
      },
      {
        name: "JavaScript",
        icon: "FileJson",
        level: "working",
        summary:
          "The behaviour layer of the web. I am comfortable with the language fundamentals, async patterns and browser APIs that make interfaces interactive.",
        usedIn: ["Trazofy", "Animation Studio"],
      },
      {
        name: "TypeScript",
        icon: "ShieldCheck",
        level: "working",
        summary:
          "Types as a design tool. I use TypeScript to make data contracts explicit and to catch the boring mistakes before they reach a user.",
        usedIn: ["Trazofy", "Animation Studio", "SanrakX"],
      },
      {
        name: "React",
        icon: "Component",
        level: "working",
        summary:
          "Component thinking: state, composition and predictable rendering. React is my main tool for building interfaces that change over time.",
        usedIn: ["Trazofy", "SanrakX"],
      },
      {
        name: "Next.js",
        icon: "Layers3",
        level: "working",
        summary:
          "Routing, server and client boundaries, metadata and performance. I use the App Router to ship complete products, not just pages.",
        usedIn: ["Trazofy", "SanrakX", "This portfolio"],
      },
      {
        name: "Tailwind CSS",
        icon: "Wind",
        level: "working",
        summary:
          "A utility-first styling system for moving quickly without losing consistency. I pair it with custom CSS when a design needs its own vocabulary.",
        usedIn: ["Trazofy", "This portfolio"],
      },
    ],
  },
  {
    id: "backend",
    index: "02",
    label: "Backend & Infrastructure",
    title: "Systems behind the screen.",
    description:
      "The parts users never see but always feel. I enjoy designing data flow, background work and the boundary between services.",
    note: "Working knowledge through Trazofy and independent experiments.",
    skills: [
      {
        name: "Node.js",
        icon: "Hexagon",
        level: "working",
        summary:
          "A reliable runtime for APIs, tooling and real-time services. I use it for server-side JavaScript and as the home for integration work.",
        usedIn: ["Trazofy", "Animation Studio"],
      },
      {
        name: "Fastify",
        icon: "Zap",
        level: "working",
        summary:
          "A fast, focused Node.js framework. I use it to build typed APIs with clear validation, plugins and sensible request boundaries.",
        usedIn: ["Trazofy"],
      },
      {
        name: "PostgreSQL",
        icon: "Database",
        level: "working",
        summary:
          "My default choice for durable product data. I work with relational modelling, indexes, transactions and queries that stay honest as data grows.",
        usedIn: ["Trazofy"],
      },
      {
        name: "Redis",
        icon: "Gauge",
        level: "working",
        summary:
          "Short-lived state, caching and queue coordination. I use Redis to take pressure off the primary database, not to replace it.",
        usedIn: ["Trazofy"],
      },
      {
        name: "Docker",
        icon: "Container",
        level: "working",
        summary:
          "Consistent environments for development and deployment. Containers make the gap between my machine and a server much less interesting.",
        usedIn: ["Trazofy"],
      },
      {
        name: "Git",
        icon: "GitBranch",
        level: "working",
        summary:
          "Version control as a thinking tool. Small commits, clear history and branches that make experiments safe to try.",
        usedIn: ["All projects"],
      },
      {
        name: "Linux",
        icon: "Terminal",
        level: "working",
        summary:
          "Comfortable working in the shell, reading logs and understanding processes, permissions and services. Also the base for my security labs.",
        usedIn: ["Trazofy", "Cybersecurity Lab"],
      },
      {
        name: "REST APIs",
        icon: "Waypoints",
        level: "working",
        summary:
          "Clear resource design, predictable status codes and contracts that clients can trust. REST is the main language between my front ends and services.",
        usedIn: ["Trazofy", "SanrakX"],
      },
    ],
  },
  {
    id: "security",
    index: "03",
    label: "Security — Currently Learning",
    title: "Learning how systems break.",
    description:
      "A growing area of study. I practise in authorized labs, focus on defensive lessons and document carefully, without presenting myself as a finished expert.",
    note: "Learning in progress. These are study areas, not claimed professional services.",
    skills: [
      {
        name: "Network fundamentals",
        icon: "Network",
        level: "learning",
        summary:
          "How packets move, how services are exposed and where trust boundaries sit. I am building the base needed to reason about attacks and defences.",
        usedIn: ["Cybersecurity Lab"],
      },
      {
        name: "Web application security",
        icon: "GlobeLock",
        level: "learning",
        summary:
          "Authentication, sessions, access control and input handling seen from an attacker's view, then translated into defensive controls.",
        usedIn: ["Cybersecurity Lab", "Trazofy"],
      },
      {
        name: "Secure authentication",
        icon: "KeyRound",
        level: "learning",
        summary:
          "Password storage, session lifecycles, multi-factor flows and safe defaults. The aim is to make the secure path the easy path.",
        usedIn: ["Cybersecurity Lab"],
      },
      {
        name: "Defensive security",
        icon: "Shield",
        level: "learning",
        summary:
          "Detection, least privilege, logging and recovery. I am more interested in designing resilient systems than collecting exploits.",
        usedIn: ["Cybersecurity Lab"],
      },
      {
        name: "Digital forensics",
        icon: "Fingerprint",
        level: "learning",
        summary:
          "Building a timeline from artefacts, preserving evidence and explaining what happened without guessing.",
        usedIn: ["Cybersecurity Lab"],
      },
    ],
  },
  {
    id: "creative",
    index: "04",
    label: "Creative Technology",
    title: "Code as a creative material.",
    description:
      "The bridge between engineering, story and sound. These are the tools I reach for when the output needs to move people, not just work.",
    note: "Working creative practice across personal and studio projects.",
    skills: [
      {
        name: "Audio editing",
        icon: "AudioLines",
        level: "working",
        summary:
          "Shaping sound for rhythm, clarity and mood. Audio is part of my creative practice and an important input to Animation Studio.",
        usedIn: ["SanrakX", "Animation Studio"],
      },
      {
        name: "Video editing",
        icon: "Clapperboard",
        level: "working",
        summary:
          "Assembling image, sound and timing into a clear sequence. Editing teaches the same lesson as engineering: pace matters.",
        usedIn: ["SanrakX", "Animation Studio"],
      },
      {
        name: "AI-assisted animation",
        icon: "Sparkles",
        level: "learning",
        summary:
          "Exploring how generative tools can support storyboards, scene generation and animation without removing the human direction.",
        usedIn: ["Animation Studio"],
      },
      {
        name: "Creative web development",
        icon: "MonitorPlay",
        level: "working",
        summary:
          "Building websites that carry a point of view. Motion, typography and interaction are treated as part of the engineering, not decoration added later.",
        usedIn: ["SanrakX", "This portfolio"],
      },
    ],
  },
];
