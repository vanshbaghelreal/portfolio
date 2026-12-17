"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowUpRight,
  AudioLines,
  Braces,
  ChevronDown,
  Clapperboard,
  Component,
  Container,
  Database,
  FileCode2,
  FileJson,
  Fingerprint,
  Gauge,
  GitBranch,
  GlobeLock,
  Hexagon,
  KeyRound,
  Layers3,
  MonitorPlay,
  Network,
  Shield,
  ShieldCheck,
  Sparkles,
  Terminal,
  Waypoints,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { skillCategories } from "@/content/skills";
import { SectionLabel } from "@/components/ui/section-label";
import { MaskedHeading } from "@/components/motion/masked-heading";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  FileCode2,
  Braces,
  FileJson,
  ShieldCheck,
  Component,
  Layers3,
  Wind,
  Hexagon,
  Zap,
  Database,
  Gauge,
  Container,
  GitBranch,
  Terminal,
  Waypoints,
  Network,
  GlobeLock,
  KeyRound,
  Shield,
  Fingerprint,
  AudioLines,
  Clapperboard,
  Sparkles,
  MonitorPlay,
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function Expertise() {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [openSkill, setOpenSkill] = useState<string | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const category = skillCategories[categoryIndex];

  const selectCategory = (index: number, focus = false) => {
    const next = (index + skillCategories.length) % skillCategories.length;
    setCategoryIndex(next);
    setOpenSkill(null);
    if (focus) {
      window.requestAnimationFrame(() => tabRefs.current[next]?.focus());
    }
  };

  const handleTabKey = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        selectCategory(index + 1, true);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        selectCategory(index - 1, true);
        break;
      case "Home":
        event.preventDefault();
        selectCategory(0, true);
        break;
      case "End":
        event.preventDefault();
        selectCategory(skillCategories.length - 1, true);
        break;
      default:
        break;
    }
  };

  return (
    <section
      id="expertise"
      className="section section--surface expertise"
      aria-labelledby="expertise-title"
    >
      <div className="shell">
        <SectionLabel index="02" label="Expertise" />
        <div className="expertise__head">
          <MaskedHeading
            as="h2"
            id="expertise-title"
            className="expertise__heading"
            lines={[
              <span key="toolkit">
                My technical <em>toolkit.</em>
              </span>,
            ]}
          />
          <p className="expertise__intro">
            Tools I use to move from an idea to a working product. Security is
            marked as learning because it is exactly that — a practice I am
            building in the open.
          </p>
        </div>

        <div className="expertise__body">
          <div
            className="expertise__tabs"
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
          >
            {skillCategories.map((item, index) => {
              const selected = index === categoryIndex;
              return (
                <button
                  key={item.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`expertise-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`expertise-panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={cn("expertise-tab", selected && "is-active")}
                  onClick={() => selectCategory(index)}
                  onKeyDown={(event) => handleTabKey(event, index)}
                  data-cursor="default"
                >
                  <span className="mono expertise-tab__index">{item.index}</span>
                  <span className="expertise-tab__label">{item.label}</span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="expertise-tab__arrow"
                  />
                </button>
              );
            })}

            <p className="expertise__legend mono">
              <span>
                <i className="status-dot status-dot--implemented" aria-hidden="true" />
                Working knowledge
              </span>
              <span>
                <i className="status-dot status-dot--research" aria-hidden="true" />
                Currently learning
              </span>
            </p>
          </div>

          <div
            className="expertise__panel"
            role="tabpanel"
            id={`expertise-panel-${category.id}`}
            aria-labelledby={`expertise-tab-${category.id}`}
            tabIndex={0}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="expertise__panel-head">
                  <span className="mono expertise__panel-index">
                    {category.index} / {category.label}
                  </span>
                  <h3 className="expertise__panel-title">{category.title}</h3>
                  <p className="expertise__panel-desc">{category.description}</p>
                  <p className="mono expertise__panel-note">{category.note}</p>
                </div>

                <ul className="skill-list">
                  {category.skills.map((skill) => {
                    const Icon = ICONS[skill.icon] ?? FileCode2;
                    const open = openSkill === skill.name;
                    const detailId = `skill-${category.id}-${slugify(skill.name)}`;
                    return (
                      <li
                        key={skill.name}
                        className={cn(
                          "skill",
                          `skill--${skill.level}`,
                          open && "is-open",
                        )}
                      >
                        <button
                          type="button"
                          className="skill__trigger"
                          onClick={() => setOpenSkill(open ? null : skill.name)}
                          aria-expanded={open}
                          aria-controls={detailId}
                          data-cursor="default"
                        >
                          <span className="skill__icon" aria-hidden="true">
                            <Icon size={18} strokeWidth={1.5} />
                          </span>
                          <span className="skill__name">{skill.name}</span>
                          <span className="skill__level mono">
                            {skill.level === "learning" ? "Learning" : "Working"}
                          </span>
                          <ChevronDown
                            size={16}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className="skill__chevron"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {open && (
                            <motion.div
                              id={detailId}
                              className="skill__detail"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.3,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                            >
                              <div className="skill__detail-inner">
                                <p>{skill.summary}</p>
                                <p className="mono">
                                  USED IN / {skill.usedIn.join(" · ")}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
