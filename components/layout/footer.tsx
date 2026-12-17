import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footerNavigation, profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { FooterMeta, LocalTime } from "@/components/ui/local-time";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { BackToTop } from "@/components/layout/back-to-top";

const socialLinks = [
  {
    label: "GitHub",
    handle: "@Vansh-Baghel",
    href: profile.socials.github,
    icon: <GitHubIcon />,
  },
  {
    label: "LinkedIn",
    handle: "in/vanshzz",
    href: profile.socials.linkedin,
    icon: <LinkedInIcon />,
  },
  {
    label: "SanrakX",
    handle: "sanrakx.in",
    href: profile.socials.sanrakx,
    icon: <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />,
  },
];

export function Footer() {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="footer__grid-lines grid-lines" aria-hidden="true" />
      <div className="shell footer__inner">
        <div className="footer__top">
          <p className="mono footer__eyebrow">
            INDEPENDENT DEVELOPER / CREATIVE TECHNOLOGIST
          </p>
          <p className="footer__statement">
            Built with curiosity. Designed with purpose.
          </p>
        </div>

        <p className="footer__wordmark" aria-label="Vansh Baghel">
          VANSH BAGHEL<span aria-hidden="true">.</span>
        </p>

        <div className="footer__columns">
          <div className="footer__block">
            <p className="footer__block-title mono">Elsewhere</p>
            <ul className="footer__socials">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__social"
                    data-cursor="external"
                  >
                    <span className="footer__social-icon">{social.icon}</span>
                    <span className="footer__social-label">{social.label}</span>
                    <span className="footer__social-handle mono">
                      {social.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__block">
            <p className="footer__block-title mono">Index</p>
            <nav aria-label="Footer">
              <ul className="footer__nav">
                {footerNavigation.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="footer__nav-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer__block footer__block--aside">
            <p className="footer__block-title mono">Preferences</p>
            <ThemeSwitcher />
            <BackToTop />
            <p className="footer__philosophy">
              Stay curious.
              <br />
              Build with purpose.
            </p>
          </div>
        </div>

        <div className="footer__bottom mono">
          <FooterMeta />
          <span className="footer__bottom-sep" aria-hidden="true">
            /
          </span>
          <LocalTime />
          <span className="footer__bottom-sep" aria-hidden="true">
            /
          </span>
          <span>Portfolio / 2026</span>
        </div>
      </div>
    </footer>
  );
}
