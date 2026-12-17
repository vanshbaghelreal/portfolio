"use client";

import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  ArrowUpRight,
  Command,
  Copy,
  Home,
  Layers3,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  UserRound,
  Wrench,
  Zap,
} from "lucide-react";
import { profile } from "@/content/profile";
import { usePreferences } from "@/components/providers/preferences";
import { lockScroll, scrollToId, scrollToTop, unlockScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";

type CommandItem = {
  id: string;
  label: string;
  description: string;
  group: "Navigate" | "Connect" | "Preferences";
  keywords: string;
  icon: ReactNode;
  run: () => void;
};

const iconProps = { size: 16, strokeWidth: 1.6, "aria-hidden": true } as const;

export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, reducedMotion, toggleTheme, toggleReducedMotion } =
    usePreferences();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [previousFocus, setPreviousFocus] = useState<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setCopied(false);
    window.setTimeout(() => previousFocus?.focus?.(), 40);
  }, [previousFocus]);

  const openPalette = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      setPreviousFocus(document.activeElement);
    }
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        if (open) {
          close();
        } else {
          openPalette();
        }
      }
    };
    const onOpenEvent = () => openPalette();
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("portfolio:open-palette", onOpenEvent);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("portfolio:open-palette", onOpenEvent);
    };
  }, [close, open, openPalette]);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      window.clearTimeout(timer);
      unlockScroll();
    };
  }, [open]);

  const goToSection = useCallback(
    (id: string) => {
      close();
      if (pathname === "/") {
        window.setTimeout(() => scrollToId(id), 110);
      } else {
        router.push(`/#${id}`);
      }
    },
    [close, pathname, router],
  );

  const commands = useMemo<CommandItem[]>(() => {
    const list: CommandItem[] = [
      {
        id: "home",
        label: "Go to home",
        description: "Back to the beginning",
        group: "Navigate",
        keywords: "home start hero top",
        icon: <Home {...iconProps} />,
        run: () => {
          close();
          if (pathname === "/") {
            window.setTimeout(() => scrollToTop(), 110);
          } else {
            router.push("/");
          }
        },
      },
      {
        id: "work",
        label: "Explore selected work",
        description: "Trazofy, SanrakX, Animation Studio, Cybersecurity Lab",
        group: "Navigate",
        keywords: "work projects case studies portfolio",
        icon: <Layers3 {...iconProps} />,
        run: () => goToSection("work"),
      },
      {
        id: "expertise",
        label: "View technical expertise",
        description: "Frontend, backend, security and creative technology",
        group: "Navigate",
        keywords: "skills toolkit stack expertise technologies",
        icon: <Wrench {...iconProps} />,
        run: () => goToSection("expertise"),
      },
      {
        id: "about",
        label: "Read about me",
        description: "The person behind the work",
        group: "Navigate",
        keywords: "about bio story profile",
        icon: <UserRound {...iconProps} />,
        run: () => goToSection("about"),
      },
      {
        id: "lab",
        label: "Enter The Lab",
        description: "Live experiments in code, sound and privacy",
        group: "Navigate",
        keywords: "lab experiments playground research",
        icon: <Sparkles {...iconProps} />,
        run: () => {
          close();
          router.push("/lab");
        },
      },
      {
        id: "contact",
        label: "Open contact",
        description: "Start a conversation",
        group: "Navigate",
        keywords: "contact talk email message collaborate",
        icon: <Mail {...iconProps} />,
        run: () => goToSection("contact"),
      },
      {
        id: "github",
        label: "Open GitHub",
        description: "Code and experiments on GitHub",
        group: "Connect",
        keywords: "github code source repository social",
        icon: <ArrowUpRight {...iconProps} />,
        run: () => {
          close();
          window.open(profile.socials.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "sanrakx",
        label: "Visit SanrakX",
        description: "Independent digital studio",
        group: "Connect",
        keywords: "sanrakx studio entrepreneurship website",
        icon: <ArrowUpRight {...iconProps} />,
        run: () => {
          close();
          window.open(profile.socials.sanrakx, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "theme",
        label: "Toggle theme",
        description: `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
        group: "Preferences",
        keywords: "theme dark light color appearance",
        icon:
          theme === "dark" ? <Sun {...iconProps} /> : <Moon {...iconProps} />,
        run: () => {
          close();
          toggleTheme();
        },
      },
      {
        id: "motion",
        label: reducedMotion ? "Turn motion on" : "Turn reduced motion on",
        description: reducedMotion
          ? "Allow interface motion again"
          : "Minimise animation across the site",
        group: "Preferences",
        keywords: "motion animation reduce accessibility calm",
        icon: <Zap {...iconProps} />,
        run: () => {
          close();
          toggleReducedMotion();
        },
      },
    ];

    if (profile.email) {
      list.splice(7, 0, {
        id: "email",
        label: copied ? "Email copied" : "Copy email address",
        description: profile.email,
        group: "Connect",
        keywords: "email copy contact mail",
        icon: <Copy {...iconProps} />,
        run: () => {
          navigator.clipboard
            ?.writeText(profile.email)
            .then(() => {
              setCopied(true);
              window.setTimeout(() => close(), 450);
            })
            .catch(() => close());
        },
      });
    }

    return list;
  }, [
    close,
    copied,
    goToSection,
    pathname,
    reducedMotion,
    router,
    theme,
    toggleReducedMotion,
    toggleTheme,
  ]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.description} ${command.keywords} ${command.group}`
        .toLowerCase()
        .includes(needle),
    );
  }, [commands, query]);

  const activeCommand = filtered[activeIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) =>
        filtered.length ? (index + 1) % filtered.length : 0,
      );
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        filtered.length ? (index - 1 + filtered.length) % filtered.length : 0,
      );
      return;
    }
    if (event.key === "Enter" && activeCommand) {
      event.preventDefault();
      activeCommand.run();
      return;
    }
    if (event.key === "Tab") {
      const container = dialogRef.current;
      if (!container) return;
      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>(
          'input, button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const groups: CommandItem["group"][] = ["Navigate", "Connect", "Preferences"];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <motion.div
            ref={dialogRef}
            className="palette__dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="palette-title"
            initial={{ opacity: 0, y: -14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onKeyDown={handleKeyDown}
          >
            <h2 id="palette-title" className="sr-only">
              Command palette
            </h2>
            <div className="palette__search">
              <Search size={18} strokeWidth={1.5} aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                aria-controls="palette-results"
                autoComplete="off"
                spellCheck={false}
              />
              <button
                type="button"
                className="palette__esc mono"
                onClick={close}
                aria-label="Close command palette"
              >
                Esc
              </button>
            </div>

            <div
              className="palette__results"
              id="palette-results"
              role="region"
              aria-live="polite"
            >
              {filtered.length === 0 ? (
                <div className="palette__empty">
                  <Command size={22} strokeWidth={1.3} aria-hidden="true" />
                  <p>No command matches “{query}”.</p>
                  <span className="mono">Try “work”, “theme” or “GitHub”.</span>
                </div>
              ) : (
                groups.map((group) => {
                  const items = filtered.filter(
                    (command) => command.group === group,
                  );
                  if (items.length === 0) return null;
                  return (
                    <div className="palette__group" key={group}>
                      <p className="palette__group-label mono">{group}</p>
                      <ul>
                        {items.map((command) => {
                          const index = filtered.indexOf(command);
                          const active = index === activeIndex;
                          return (
                            <li key={command.id}>
                              <button
                                type="button"
                                className={cn(
                                  "palette__item",
                                  active && "is-active",
                                )}
                                onMouseEnter={() => setActiveIndex(index)}
                                onClick={() => command.run()}
                                aria-current={active ? "true" : undefined}
                              >
                                <span className="palette__item-icon">
                                  {command.icon}
                                </span>
                                <span className="palette__item-copy">
                                  <span className="palette__item-label">
                                    {command.label}
                                  </span>
                                  <span className="palette__item-desc">
                                    {command.description}
                                  </span>
                                </span>
                                <span className="palette__item-enter mono">
                                  ↵
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })
              )}
            </div>

            <div className="palette__footer mono" aria-hidden="true">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> navigate
              </span>
              <span>
                <kbd>↵</kbd> select
              </span>
              <span>
                <kbd>esc</kbd> close
              </span>
              <span className="palette__footer-brand">VB / 2026</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
