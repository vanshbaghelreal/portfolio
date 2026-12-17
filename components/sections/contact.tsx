import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { SectionLabel } from "@/components/ui/section-label";
import { MaskedHeading } from "@/components/motion/masked-heading";
import { TextReveal } from "@/components/motion/text-reveal";
import { ContactForm } from "@/components/ui/contact-form";
import { CopyEmail } from "@/components/ui/copy-email";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";

export function Contact() {
  return (
    <section
      id="contact"
      className="section section--dark contact"
      aria-labelledby="contact-title"
    >
      <div className="contact__glow" aria-hidden="true" />
      <div className="shell">
        <div className="contact__top">
          <SectionLabel index="06" label="Contact" />
          <p className="mono contact__availability">
            OPEN TO COLLABORATION / GOOD CONVERSATIONS
          </p>
        </div>

        <div className="contact__layout">
          <div className="contact__copy">
            <MaskedHeading
              as="h2"
              id="contact-title"
              className="contact__heading"
              lines={[
                "Let's build",
                <span key="meaningful">
                  something <em>meaningful.</em>
                </span>,
              ]}
            />

            <TextReveal as="p" className="contact__lede" delay={100}>
              Interested in collaboration, technology or creative projects? Get
              in touch.
            </TextReveal>

            <TextReveal className="contact__links" delay={160}>
              {profile.email ? (
                <CopyEmail email={profile.email} />
              ) : (
                <div className="contact__email-pending">
                  <span className="mono">EMAIL / PENDING VERIFICATION</span>
                  <p>
                    No public email address is connected yet. Use the form or
                    the verified links below to start a conversation.
                  </p>
                </div>
              )}

              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link"
                data-cursor="external"
              >
                <span className="contact__link-icon">
                  <GitHubIcon />
                </span>
                <span className="contact__link-copy">
                  <span className="contact__link-label">GitHub</span>
                  <span className="mono contact__link-handle">@Vansh-Baghel</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link"
                data-cursor="external"
              >
                <span className="contact__link-icon">
                  <LinkedInIcon />
                </span>
                <span className="contact__link-copy">
                  <span className="contact__link-label">LinkedIn</span>
                  <span className="mono contact__link-handle">in/vanshzz</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href={profile.socials.sanrakx}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link"
                data-cursor="external"
              >
                <span className="contact__link-icon contact__link-icon--text mono">
                  SX
                </span>
                <span className="contact__link-copy">
                  <span className="contact__link-label">SanrakX</span>
                  <span className="mono contact__link-handle">sanrakx.in</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </TextReveal>

            <p className="contact__aside mono">
              Prefer to look around first?{" "}
              <Link href="/#work">Start with the work ↗</Link>
            </p>
          </div>

          <div className="contact__form-col">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
