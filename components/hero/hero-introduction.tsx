"use client";

import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { MagneticLink } from "@/components/motion/magnetic-link";
import { GitHubIcon } from "@/components/ui/social-icons";
import { scrollToId } from "@/lib/scroll";

export function HeroIntroduction() {
  return (
    <div className="hero-intro">
      <div className="hero-intro__inner" data-hero-reveal="intro">
        <h2 className="hero-intro__heading">
          Engineering ideas into <em>reality.</em>
        </h2>
        <p className="hero-intro__desc">
          I build software, explore security, and create digital experiences.
        </p>

        <div className="hero-intro__actions">
          <MagneticLink
            href="#work"
            className="hero-btn hero-btn--primary"
            innerClassName="hero-btn__surface"
            strength={8}
            onClick={(event) => {
              event.preventDefault();
              scrollToId("work");
            }}
            data-cursor="open"
            data-cursor-label="Explore work"
          >
            <span>Explore Selected Work</span>
            <ArrowUpRight
              className="hero-btn__arrow"
              size={18}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </MagneticLink>

          {profile.socials.github ? (
            <MagneticLink
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn--ghost"
              innerClassName="hero-btn__surface"
              strength={6}
              data-cursor="external"
            >
              <GitHubIcon />
              <span>GitHub</span>
              <ArrowUpRight
                className="hero-btn__arrow"
                size={16}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </MagneticLink>
          ) : null}
        </div>
      </div>
    </div>
  );
}
