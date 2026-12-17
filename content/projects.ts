export type ProjectSlug =
  | "trazofy"
  | "sanrakx"
  | "animation-studio"
  | "cybersecurity-lab";

export type ArtworkVariant = "trazofy" | "sanrakx" | "animation" | "security";

export type ArchStatus = "implemented" | "experimental" | "planned" | "research";

export type ArchitectureNode = {
  id: string;
  label: string;
  tag?: string;
  status: ArchStatus;
  description: string;
};

export type ArchitectureLayer = {
  label: string;
  hint?: string;
  nodes: ArchitectureNode[];
};

export type Architecture = {
  title: string;
  intro: string;
  note: string;
  layers: ArchitectureLayer[];
};

export type Project = {
  slug: ProjectSlug;
  number: string;
  title: string;
  category: string;
  status: string;
  statusTone: "live" | "active" | "experimental" | "research";
  shortDescription: string;
  description: string;
  technologies: string[];
  focus: string[];
  links: {
    live?: string;
    source?: string;
  };
  contribution: string;
  overview: string[];
  problem: string[];
  challenges: { title: string; body: string }[];
  architecture: Architecture;
  features: { title: string; body: string; status?: string }[];
  decisions: { title: string; body: string }[];
  implementation: { title: string; body: string; caption: string }[];
  learnings: string[];
  limitations: string[];
  outcomes: string[];
  preview: {
    kind: "image" | "artwork";
    src?: string;
    alt: string;
    label: string;
    caption: string;
  };
  artwork: ArtworkVariant;
};

export const statusLabels: Record<ArchStatus, string> = {
  implemented: "Implemented",
  experimental: "Experimental",
  planned: "Planned",
  research: "In research",
};

export const projects: Project[] = [
  {
    slug: "trazofy",
    number: "01",
    title: "Trazofy",
    category: "Commerce / Full-stack engineering",
    status: "Live product",
    statusTone: "live",
    shortDescription:
      "Multi-vendor commerce, from storefront to seller operations.",
    description:
      "A multi-vendor commerce platform exploring marketplace infrastructure, seller operations, payments and customer experiences.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Fastify",
      "PostgreSQL",
      "Redis",
      "Docker",
      "BullMQ",
    ],
    focus: ["Marketplace architecture", "Seller operations", "Payments"],
    links: { live: "https://trazofy.in/" },
    contribution:
      "Full-stack engineering, product direction and platform architecture.",
    overview: [
      "Trazofy is a multi-vendor commerce platform built around three connected surfaces: a customer storefront, a seller workspace and an admin layer. The product is an exercise in turning a marketplace model into working software: catalogues, orders, payments and the operations behind them.",
      "The project sits at the intersection of product thinking and backend engineering. A simple buying flow depends on a more complicated system underneath: multiple sellers, changing order states, background work and a data layer that has to stay trustworthy.",
    ],
    problem: [
      "Multi-vendor commerce is not one store with many products. Every order can touch several owners, states and failure points. The buying experience has to stay simple while sellers and operators get the control they need behind the scenes.",
      "The engineering question was how to separate those concerns without splitting the product into disconnected pieces.",
    ],
    challenges: [
      {
        title: "Separating marketplace concerns",
        body: "Customer, seller and admin journeys share data but need different permissions, views and actions. Clear boundaries keep each surface focused and make the system easier to reason about.",
      },
      {
        title: "Keeping slow work out of the request",
        body: "Order follow-ups and integrations should not hold up a response. BullMQ workers move deferred work into the background so the application can return quickly and retry safely.",
      },
      {
        title: "Reading fast without losing durability",
        body: "PostgreSQL is the durable source of marketplace state. Redis supports fast paths and queue coordination. The two have to cooperate without pretending every piece of data is equally temporary.",
      },
      {
        title: "Leaving room for payment experiments",
        body: "Payments are a product decision as much as an engineering one. The architecture keeps payment flows separate enough to change without tying the storefront to one implementation.",
      },
    ],
    architecture: {
      title: "Marketplace system model",
      intro:
        "A working model of the Trazofy platform based on the project brief and the stack used to build it. Select any node to see its role.",
      note: "Public architecture model. No infrastructure addresses, credentials or private operational details are shown. Payments are marked experimental because they remain an area of exploration.",
      layers: [
        {
          label: "Experience",
          hint: "Who the system serves",
          nodes: [
            {
              id: "storefront",
              label: "Customer storefront",
              tag: "Next.js",
              status: "implemented",
              description:
                "The buying surface: discovery, product pages, cart and checkout. Built to keep the customer journey clear while the marketplace logic stays behind the API.",
            },
            {
              id: "seller",
              label: "Seller workspace",
              tag: "Operations",
              status: "implemented",
              description:
                "The seller-facing surface for managing a shop, catalogue and orders. It turns marketplace rules into day-to-day tasks for each vendor.",
            },
            {
              id: "admin",
              label: "Admin console",
              tag: "Control",
              status: "implemented",
              description:
                "The operator view for oversight of sellers, catalogue quality and order exceptions. This is where marketplace policy becomes a usable interface.",
            },
          ],
        },
        {
          label: "Application",
          hint: "Business logic",
          nodes: [
            {
              id: "api",
              label: "API backend",
              tag: "Fastify",
              status: "implemented",
              description:
                "The main application boundary. It validates requests, applies business rules and coordinates the data and job layers for every client surface.",
            },
            {
              id: "auth",
              label: "Identity & access",
              tag: "Sessions",
              status: "implemented",
              description:
                "Separates customer, seller and admin capabilities. Role-aware checks sit in front of sensitive actions rather than relying on the interface to hide them.",
            },
            {
              id: "orders",
              label: "Catalog & orders",
              tag: "Domain",
              status: "implemented",
              description:
                "The core commerce domain: vendor offers, carts, order state and fulfilment transitions. These rules stay in one place so every surface sees the same truth.",
            },
            {
              id: "payments",
              label: "Payments",
              tag: "Exploring",
              status: "experimental",
              description:
                "Payment flow experiments. The aim is to support a reliable checkout without letting one provider shape the whole commerce model.",
            },
          ],
        },
        {
          label: "Data",
          hint: "State & storage",
          nodes: [
            {
              id: "postgres",
              label: "PostgreSQL",
              tag: "Durable state",
              status: "implemented",
              description:
                "The primary store for marketplace records such as sellers, catalogues, orders and their relationships. Transactions protect the consistency of order changes.",
            },
            {
              id: "redis",
              label: "Redis",
              tag: "Fast paths",
              status: "implemented",
              description:
                "Used for short-lived data, caching and queue coordination. Redis keeps hot paths quick without taking over responsibilities that belong to PostgreSQL.",
            },
            {
              id: "storage",
              label: "Object storage",
              tag: "Media",
              status: "implemented",
              description:
                "Holds product images and other marketplace files outside the database. The application stores references and serves media through controlled URLs.",
            },
          ],
        },
        {
          label: "Async & edge",
          hint: "Work beyond the request",
          nodes: [
            {
              id: "workers",
              label: "BullMQ workers",
              tag: "Background jobs",
              status: "implemented",
              description:
                "Processes deferred work such as order follow-ups and notifications after the API has responded. Jobs are isolated from the request lifecycle so they can fail and retry.",
            },
            {
              id: "integrations",
              label: "External integrations",
              tag: "Evolving",
              status: "experimental",
              description:
                "The boundary for outside services such as payment or messaging providers. Integrations are kept behind adapters so a provider change does not leak into the domain.",
            },
          ],
        },
      ],
    },
    features: [
      {
        title: "Customer storefront",
        body: "A browsing and buying flow for products from multiple sellers, with clear order hand-off.",
        status: "Live surface",
      },
      {
        title: "Seller workspace",
        body: "A dedicated place for vendors to manage their shop, catalogue and incoming orders.",
        status: "Live surface",
      },
      {
        title: "Admin controls",
        body: "Operator tools for seller oversight, catalogue quality and order exceptions.",
        status: "Live surface",
      },
      {
        title: "Background processing",
        body: "BullMQ workers handle deferred order and integration work outside the request cycle.",
        status: "Infrastructure",
      },
      {
        title: "Payment exploration",
        body: "Payment flows are being shaped as a replaceable part of the platform, not the centre of it.",
        status: "Experimental",
      },
    ],
    decisions: [
      {
        title: "PostgreSQL is the source of truth",
        body: "Marketplace records stay relational and transactional. Redis is an optimisation and coordination tool, never the only home for an order.",
      },
      {
        title: "Background work is explicit",
        body: "Anything that can be slow or unreliable moves to a queue with its own lifecycle. The API stays responsible for accepting work, not babysitting it.",
      },
      {
        title: "Every surface gets its own view",
        body: "Customers, sellers and admins share services but not interfaces. Separate surfaces make permissions and jobs to be done much clearer.",
      },
      {
        title: "Payment providers sit behind an edge",
        body: "Provider-specific logic belongs at the integration boundary. The domain should be able to describe a payment without knowing which service processes it.",
      },
    ],
    implementation: [
      {
        title: "Three surfaces, one domain",
        body: "The project connects a storefront, a seller workspace and admin controls to one API and one commerce domain. The interface study shows how those surfaces relate without pretending to be a production capture.",
        caption:
          "Interface study. Real Trazofy captures are pending and will replace the artwork when supplied.",
      },
      {
        title: "Request path and deferred path",
        body: "The system is designed around two paths. The request path authenticates, validates and writes the important state. The deferred path handles slower work through BullMQ workers and integrations.",
        caption:
          "Architecture sketch based on the public stack. No private configuration is shown.",
      },
    ],
    learnings: [
      "Marketplace complexity lives between the surfaces: permissions, ownership and order state need as much design attention as the storefront.",
      "A queue is not just a performance feature. It is a boundary that makes failure and retries discussable.",
      "Product clarity and technical structure reinforce each other. A clean domain model makes a simpler interface possible.",
    ],
    limitations: [
      "This case study describes the platform at a level that can be shared publicly. Private code, credentials and operational details are not included.",
      "Payments are still marked experimental. The diagram does not claim a finished payment system.",
      "No revenue, traffic or conversion metrics are claimed here. The live product is the source of truth for current features.",
    ],
    outcomes: [
      "A public Trazofy website is available at trazofy.in.",
      "A multi-surface marketplace build that brings storefront, seller and admin concerns into one system.",
    ],
    preview: {
      kind: "artwork",
      alt: "Editorial interface study for Trazofy showing storefront, seller and operations panels.",
      label: "Commerce / System study",
      caption:
        "Interface study — real Trazofy captures will replace this artwork when supplied.",
    },
    artwork: "trazofy",
  },
  {
    slug: "sanrakx",
    number: "02",
    title: "SanrakX",
    category: "Digital studio / Entrepreneurship",
    status: "Live · Studio",
    statusTone: "live",
    shortDescription:
      "An independent digital studio for software, creative technology and production.",
    description:
      "An independent digital initiative focused on software development, creative technology and digital production.",
    technologies: [],
    focus: ["Brand systems", "Web experiences", "Creative production"],
    links: { live: "https://www.sanrakx.in/" },
    contribution:
      "Founding team — technology, creative direction and digital production.",
    overview: [
      "SanrakX is an independent digital studio initiative. It brings software development, creative technology and digital production under one roof, turning ideas into websites, systems and visual work.",
      "It is also where entrepreneurship becomes practical: shaping an offer, building the public face, working with other people and shipping real work instead of a plan.",
    ],
    problem: [
      "Independent studios often have to choose between technical delivery and creative output. The work either stays in design files or gets reduced to a basic build.",
      "SanrakX explores a single practice that can shape the idea, build the system and produce the work with one line of thinking.",
    ],
    challenges: [
      {
        title: "Making the brand and the build agree",
        body: "A studio site is the first proof of its own craft. Identity, copy, motion and performance all need to carry the same standard as client work.",
      },
      {
        title: "Turning a broad offer into something clear",
        body: "Software, creative technology and production can sound like three companies. The public site has to show how they connect as one studio sequence.",
      },
      {
        title: "Shipping in public",
        body: "A studio needs a live face early. The website became the place to test positioning, publish services and give people a real way to start a conversation.",
      },
    ],
    architecture: {
      title: "Studio system map",
      intro:
        "How the SanrakX initiative is organised as a public studio system. Select a node to see what it does.",
      note: "Public model of the studio's working parts. It describes the initiative and its live website, not private client projects or internal tooling.",
      layers: [
        {
          label: "Studio core",
          hint: "What SanrakX offers",
          nodes: [
            {
              id: "software",
              label: "Software builds",
              tag: "Web & systems",
              status: "implemented",
              description:
                "Sites, web applications, admin tools and booking systems: the engineering side of the studio, carried from interface through to deployment.",
            },
            {
              id: "production",
              label: "Creative production",
              tag: "Sound & visuals",
              status: "implemented",
              description:
                "The production side of the studio: sound, editing, visual direction and release support, connected to the digital work rather than separated from it.",
            },
            {
              id: "strategy",
              label: "Brand & strategy",
              tag: "Direction",
              status: "implemented",
              description:
                "The layer that frames the work: identity, positioning and the story that a product or release needs to be understood.",
            },
          ],
        },
        {
          label: "Public surface",
          hint: "The live website",
          nodes: [
            {
              id: "home",
              label: "Home & positioning",
              tag: "sanrakx.in",
              status: "implemented",
              description:
                "The public front door. It states what SanrakX is, who it serves and how the studio's services fit together.",
            },
            {
              id: "services",
              label: "Studio & services",
              tag: "Content",
              status: "implemented",
              description:
                "Detailed pages for the studio's services, process and releases. This is where the offer becomes concrete for artists, labels and brands.",
            },
            {
              id: "journal",
              label: "Journal & updates",
              tag: "Editorial",
              status: "implemented",
              description:
                "A publishing surface for notes, releases and studio updates. It keeps the site alive between projects and makes the studio's thinking visible.",
            },
          ],
        },
        {
          label: "Audience",
          hint: "How people take part",
          nodes: [
            {
              id: "store",
              label: "Store & releases",
              tag: "Commerce",
              status: "implemented",
              description:
                "The public place for releases, services and studio goods. It extends the site from a portfolio into something people can transact with.",
            },
            {
              id: "community",
              label: "Community",
              tag: "Participation",
              status: "implemented",
              description:
                "A way for artists, producers and collaborators to join the studio's world through community and submission surfaces.",
            },
            {
              id: "intake",
              label: "Project intake",
              tag: "Conversation",
              status: "implemented",
              description:
                "The contact route that turns interest into a brief. A clear hand-off matters as much as the portfolio that leads to it.",
            },
          ],
        },
      ],
    },
    features: [
      {
        title: "A live studio identity",
        body: "A public website that presents SanrakX as a focused independent practice, not a placeholder holding page.",
        status: "Live at sanrakx.in",
      },
      {
        title: "A connected offer",
        body: "Software, creative technology and production are presented as parts of one studio sequence.",
        status: "Live",
      },
      {
        title: "Publishing and intake",
        body: "Service pages, studio content and a clear project conversation give the studio room to grow.",
        status: "Live",
      },
    ],
    decisions: [
      {
        title: "Show the work, not a deck",
        body: "The public website carries the positioning. It proves what the studio can do by doing it in the open.",
      },
      {
        title: "One voice across disciplines",
        body: "Engineering and production use the same visual and verbal language so the studio reads as one practice.",
      },
      {
        title: "Make the next step obvious",
        body: "Every page offers a route into the studio, whether that is exploring services, joining the community or starting a project.",
      },
    ],
    implementation: [
      {
        title: "The studio's public front door",
        body: "The live SanrakX website is shown here as the primary project capture. It brings positioning, services, studio content and releases into one editorial system.",
        caption:
          "Live capture of sanrakx.in, taken at 1440 × 1000. The site can change after this capture.",
      },
      {
        title: "One studio, several audiences",
        body: "The studio system map shows how the public website links brand, production and software to the people the studio works with.",
        caption: "Studio system map from the public site structure.",
      },
    ],
    learnings: [
      "A studio's own website is a product problem before it is a design problem. The offer has to be clear enough to explain in one screen.",
      "Entrepreneurship is mostly repeated editing: deciding what the studio is, what it is not and how to show that difference.",
      "Creative and technical work get stronger when they share a process instead of sitting in separate silos.",
    ],
    limitations: [
      "The studio's source code and private business details are not public and are not included here.",
      "No client names or commercial results are claimed on this page without separate verification.",
      "The screenshot reflects the live site at capture time and may not match later updates.",
    ],
    outcomes: [
      "SanrakX is live at sanrakx.in.",
      "The studio has a public identity, a clear service structure and a working project intake route.",
    ],
    preview: {
      kind: "image",
      src: "/projects/sanrakx-home.jpg",
      alt: "Live SanrakX website homepage showing its studio identity and opening headline.",
      label: "Studio / Live website",
      caption:
        "Live capture of sanrakx.in. The studio has continued to evolve since this frame.",
    },
    artwork: "sanrakx",
  },
  {
    slug: "animation-studio",
    number: "03",
    title: "Animation Studio",
    category: "AI / Creative engineering",
    status: "Experimental build",
    statusTone: "experimental",
    shortDescription:
      "An experimental desktop workspace for AI-assisted animated storytelling.",
    description:
      "An experimental desktop application for AI-assisted animated storytelling, rendering, audio and video generation.",
    technologies: ["Electron", "TypeScript", "Python", "FFmpeg"],
    focus: ["Desktop tooling", "AI-assisted storytelling", "Audio & video"],
    links: {},
    contribution:
      "Independent experiment — product design, desktop engineering and pipeline prototyping.",
    overview: [
      "Animation Studio is an experimental desktop application exploring an AI-assisted path from story idea to animated video. It is a personal lab project about joining creative direction, local tooling and a generation pipeline in one workspace.",
      "The goal is not to replace the animator. It is to make the gap between a written idea and a moving, scored final file shorter and easier to explore.",
    ],
    problem: [
      "Animation workflows often scatter story, generation, sound and final assembly across unrelated tools. The thread between an idea and the finished file is easy to lose.",
      "The experiment asks a focused question: can one desktop workspace hold the story, the generation jobs and the final assembly without hiding how the output was made?",
    ],
    challenges: [
      {
        title: "Joining a desktop shell to local runtimes",
        body: "Electron and TypeScript are a natural fit for the editing surface. Python is the natural home for generation experiments. The two need a clean job boundary and honest progress states.",
      },
      {
        title: "Keeping a story coherent across generated pieces",
        body: "A set of clips is not a story. The workspace has to keep scene intent, timing and continuity visible while individual pieces are generated.",
      },
      {
        title: "Treating media as a pipeline",
        body: "Audio, video and timing need to come together in a reliable final assembly. FFmpeg is the media backbone for encoding, combining and exporting the result.",
      },
    ],
    architecture: {
      title: "Experiment pipeline",
      intro:
        "The working architecture for the Animation Studio experiment. Select a node to see its role and current status.",
      note: "This is an experimental project, so most nodes are marked experimental. Nothing on this page should be read as a finished product feature or a published benchmark.",
      layers: [
        {
          label: "Desktop",
          hint: "Local workspace",
          nodes: [
            {
              id: "shell",
              label: "Editor shell",
              tag: "Electron + TypeScript",
              status: "implemented",
              description:
                "The desktop frame that holds the workspace together: project navigation, scene controls, preview and export actions.",
            },
            {
              id: "workspace",
              label: "Project workspace",
              tag: "State",
              status: "experimental",
              description:
                "Keeps story, scenes, assets and generation settings in one local project so an experiment can be paused, revisited and exported.",
            },
          ],
        },
        {
          label: "Generation",
          hint: "The AI-assisted layer",
          nodes: [
            {
              id: "planner",
              label: "Story & scene planner",
              tag: "Structure",
              status: "experimental",
              description:
                "Turns a story idea into a scene plan with timing and visual intent. The plan is the bridge between creative direction and generated media.",
            },
            {
              id: "workers",
              label: "Python AI workers",
              tag: "Generation",
              status: "experimental",
              description:
                "Local Python processes for generation jobs. They are kept behind a job interface so the desktop shell does not depend on the internals of a model.",
            },
            {
              id: "audio",
              label: "Audio generation",
              tag: "Sound",
              status: "experimental",
              description:
                "Explores generated voice, music or sound cues that can be attached to scenes and carried into the final render.",
            },
          ],
        },
        {
          label: "Media",
          hint: "From frames to file",
          nodes: [
            {
              id: "render",
              label: "Render worker",
              tag: "Frames",
              status: "experimental",
              description:
                "Runs scene rendering as a background job and reports progress back to the editor. Long jobs should be visible and interruptible, not a frozen interface.",
            },
            {
              id: "ffmpeg",
              label: "FFmpeg assembly",
              tag: "Media backbone",
              status: "experimental",
              description:
                "Combines rendered frames, audio and timing into a playable video. FFmpeg is where the separate generated pieces become one final artefact.",
            },
            {
              id: "export",
              label: "Export & hand-off",
              tag: "Output",
              status: "planned",
              description:
                "The final delivery step: predictable output presets, clear file naming and an export report that explains what went into the cut.",
            },
          ],
        },
      ],
    },
    features: [
      {
        title: "Story workspace",
        body: "A place to shape an idea into scenes before generation starts.",
        status: "In development",
      },
      {
        title: "Scene-based generation",
        body: "Generation jobs are attached to scenes so each clip has context and timing.",
        status: "Experimental",
      },
      {
        title: "Audio layer",
        body: "Audio cues and generated sound are planned as part of the timeline.",
        status: "Experimental",
      },
      {
        title: "Desktop render flow",
        body: "A local pipeline that moves from scene render to an assembled video file.",
        status: "Experimental",
      },
    ],
    decisions: [
      {
        title: "Local-first desktop shell",
        body: "A desktop app can reach local runtimes and files directly. Electron keeps the editing experience familiar while Python handles generation experiments.",
      },
      {
        title: "Keep generation behind a job boundary",
        body: "Model calls are moving parts. Treating each one as a job with state, progress and failure makes the editor calmer and the pipeline easier to change.",
      },
      {
        title: "Make the pipeline explain itself",
        body: "Every output should be traceable to a scene and its inputs. That helps with creative control and makes experiments easier to compare.",
      },
    ],
    implementation: [
      {
        title: "Inside the experiment",
        body: "The view below is an interface study of the planned editor: preview canvas, scene strip, generation queue and a timeline with audio. It is a design artefact, not a capture of shipped software.",
        caption:
          "Interface study for the Animation Studio experiment. No product capture is published yet.",
      },
      {
        title: "Story to scene to file",
        body: "The pipeline separates story planning, AI workers and media assembly. FFmpeg is the point where separate scene outputs become one video with audio.",
        caption:
          "Pipeline sketch based on the project brief. Real implementation captures will be added as the build matures.",
      },
    ],
    learnings: [
      "Creative tools are mostly about state: what exists, what is being generated and what happens when a job fails.",
      "The interesting AI problem is not a single generation. It is keeping many generations coherent with one story.",
      "Video export is where creative software meets reliability. A clear pipeline matters as much as a good preview.",
    ],
    limitations: [
      "This is an experimental build. Features and status nodes are clearly marked as experimental or planned.",
      "There is no public download, demo video or published performance benchmark yet.",
      "No real product screenshots are published in this version; the interface artwork is a labelled study.",
    ],
    outcomes: [
      "The project exists as a creative-engineering experiment with an Electron and TypeScript shell around a Python and FFmpeg media pipeline.",
      "No public release or usage metric is claimed.",
    ],
    preview: {
      kind: "artwork",
      alt: "Editor interface study for Animation Studio with a preview canvas, scene strip and timeline.",
      label: "AI / Interface study",
      caption:
        "Interface study for the Animation Studio experiment — not a capture of shipped software.",
    },
    artwork: "animation",
  },
  {
    slug: "cybersecurity-lab",
    number: "04",
    title: "Cybersecurity Lab",
    category: "Security / Research",
    status: "Ongoing research",
    statusTone: "research",
    shortDescription:
      "Authorized labs, defensive engineering notes and investigation practice.",
    description:
      "A collection of authorized security labs, defensive engineering experiments and digital investigation learning.",
    technologies: [],
    focus: ["Authorized labs", "Defensive engineering", "Digital investigation"],
    links: {},
    contribution:
      "Independent learner — lab notes, defensive experiments and investigation practice.",
    overview: [
      "The Cybersecurity Lab is an ongoing learning space. It collects authorized security labs, defensive engineering experiments and digital investigation exercises built while learning how systems fail and how they recover.",
      "It is not a security product or a consultancy offer. It is a record of deliberate practice, with a strong preference for understanding the defence over chasing the exploit.",
    ],
    problem: [
      "Security knowledge is easy to collect and hard to internalise. Reading about a vulnerability is not the same as understanding the assumptions that allowed it.",
      "The lab exists to turn theory into repeatable practice: set up a safe environment, observe a system, document what happened and design a defence that can be tested.",
    ],
    challenges: [
      {
        title: "Practising safely and legally",
        body: "Every exercise stays inside systems I own or have explicit permission to test. The lab treats scope and consent as part of the method, not paperwork around it.",
      },
      {
        title: "Documenting the defence, not just the bug",
        body: "A finding is only useful if it changes a design decision. Notes focus on the defensive lesson: what control would have prevented or detected it?",
      },
      {
        title: "Learning in public without oversharing",
        body: "Write-ups and artefacts need context and care. No live targets, private data or sensitive operational details belong on this website.",
      },
    ],
    architecture: {
      title: "Learning map",
      intro:
        "The lab is organised as a progression from foundations to defensive practice. Select a node to see where it sits.",
      note: "This is a learning map, not a product architecture. Research nodes show topics in progress; nothing here is offered as a professional security service.",
      layers: [
        {
          label: "Foundations",
          hint: "How systems work",
          nodes: [
            {
              id: "network",
              label: "Network fundamentals",
              tag: "Learning",
              status: "research",
              description:
                "How traffic moves, how services are addressed and where trust boundaries sit. Networking is the base layer for every later security exercise.",
            },
            {
              id: "linux",
              label: "Linux & tooling",
              tag: "Environment",
              status: "research",
              description:
                "Working comfortably in a Linux lab: permissions, processes, logs, packages and the command-line tools used to inspect a system.",
            },
          ],
        },
        {
          label: "Practice",
          hint: "Authorized, local, documented",
          nodes: [
            {
              id: "lab",
              label: "Authorized lab network",
              tag: "Owned systems",
              status: "implemented",
              description:
                "A contained practice environment for experiments. Tests only run against systems I own or have explicit permission to use.",
            },
            {
              id: "web",
              label: "Web security experiments",
              tag: "Applications",
              status: "experimental",
              description:
                "Exercises around authentication, sessions, input handling and access control. The focus is on why a weakness exists and which control addresses it.",
            },
            {
              id: "auth",
              label: "Secure authentication",
              tag: "Identity",
              status: "experimental",
              description:
                "Practice with session management, password storage, multi-factor flows and the small decisions that make an identity system trustworthy.",
            },
          ],
        },
        {
          label: "Defence & investigation",
          hint: "Where it is heading",
          nodes: [
            {
              id: "defense",
              label: "Defensive engineering",
              tag: "Controls",
              status: "experimental",
              description:
                "Designing detection and prevention ideas from lab findings: validation, least privilege, logging and safe defaults that can be tested.",
            },
            {
              id: "forensics",
              label: "Digital forensics exercises",
              tag: "Investigation",
              status: "planned",
              description:
                "Structured investigation practice: preserving evidence, forming a timeline and explaining what happened from artefacts rather than guesses.",
            },
            {
              id: "writeups",
              label: "Public write-ups",
              tag: "Sharing",
              status: "planned",
              description:
                "Sanitised, educational write-ups will appear once the notes are accurate and safe to publish. This page will link them when they exist.",
            },
          ],
        },
      ],
    },
    features: [
      {
        title: "Authorized lab notes",
        body: "Structured notes from contained exercises on systems I own or have permission to test.",
        status: "In progress",
      },
      {
        title: "Defensive experiments",
        body: "Small tests that turn a finding into a control: what would stop it, detect it or limit its impact?",
        status: "Experimental",
      },
      {
        title: "Investigation practice",
        body: "Exercises in building a timeline from artefacts and explaining a system's behaviour from evidence.",
        status: "Planned",
      },
      {
        title: "Sanitised write-ups",
        body: "Public notes are planned only after they are accurate, useful and safe to share.",
        status: "Planned",
      },
    ],
    decisions: [
      {
        title: "Consent and scope come first",
        body: "Lab work stays inside systems I own or have explicit permission to test. Scope is decided before a tool is opened.",
      },
      {
        title: "Understand the assumption behind the flaw",
        body: "Every exercise asks which assumption failed. That question transfers better than memorising a specific exploit.",
      },
      {
        title: "Keep public work sanitised",
        body: "No live targets, private data, credentials or sensitive network details are published. Learning notes are edited for safety before they become public.",
      },
    ],
    implementation: [
      {
        title: "A map, not a trophy cabinet",
        body: "The defensive model below shows how the lab's topics build on each other. It is a learning diagram, not a deployed security architecture.",
        caption:
          "Defensive learning model. This is a conceptual diagram, not a capture of a live environment.",
      },
      {
        title: "Research in the open, carefully",
        body: "The public record starts small: the learning map and the lab's principles. Write-ups and artefact captures will be added only when they exist and are safe to share.",
        caption:
          "Sanitised planning view. No lab screenshots are published yet.",
      },
    ],
    learnings: [
      "Security is mostly about assumptions. Seeing where a system trusts input, time or identity explains more than memorising payloads.",
      "A good lab note ends with a defensive decision, not just a screenshot of a successful test.",
      "Clear scope and careful documentation are part of the craft, not extras around it.",
    ],
    limitations: [
      "This is an ongoing learning area. Vansh is not presented here as an established security professional.",
      "No public security tools, client work or write-ups are claimed yet.",
      "The diagram is a learning map and does not describe a production environment.",
    ],
    outcomes: [
      "The lab is an active learning practice covering networks, web security, secure authentication, defensive engineering and investigation basics.",
      "No certifications, client results or published research outcomes are claimed.",
    ],
    preview: {
      kind: "artwork",
      alt: "Defensive security learning map with layered rings for identity, network, endpoint and recovery.",
      label: "Security / Research map",
      caption:
        "Defensive learning model — conceptual artwork, not a capture of a live environment.",
    },
    artwork: "security",
  },
];

export const projectSlugs = projects.map((project) => project.slug);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
