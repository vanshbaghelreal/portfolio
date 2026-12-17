import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { SectionLabel } from "@/components/ui/section-label";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "How this portfolio handles information you share through the contact form, what is stored in your browser, and the choices you have.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy notice — Vansh Baghel",
    description:
      "How this portfolio handles contact messages, local browser preferences and your privacy choices.",
    url: "/privacy",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Vansh Baghel — Developer & Creative Technologist",
      },
    ],
  },
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="privacy-page">
      <header className="section section--dark privacy-hero">
        <div className="privacy-hero__lines grid-lines" aria-hidden="true" />
        <div className="shell">
          <Link href="/" className="lab-hero__back mono">
            <span aria-hidden="true">←</span> Back to home
          </Link>
          <SectionLabel index="LEGAL" label="Privacy notice" />
          <h1 className="privacy-hero__title">
            Privacy,
            <br />
            <em>plainly.</em>
          </h1>
          <p className="privacy-hero__lede">
            This page explains what happens to information you share through
            this portfolio. Short version: no analytics, no advertising trackers
            and no selling of data.
          </p>
          <p className="mono privacy-hero__updated">LAST UPDATED / 17 DECEMBER 2026</p>
        </div>
      </header>

      <section className="section section--paper privacy-body">
        <div className="shell privacy-body__inner">
          <aside className="privacy-body__aside mono">
            <p>ON THIS PAGE</p>
            <a href="#who">01 / Who is responsible</a>
            <a href="#collect">02 / What is collected</a>
            <a href="#browser">03 / Stored in your browser</a>
            <a href="#use">04 / How it is used</a>
            <a href="#sharing">05 / Sharing</a>
            <a href="#rights">06 / Your choices</a>
            <a href="#contact">07 / Contact</a>
          </aside>

          <div className="privacy-body__content">
            <section id="who" aria-labelledby="privacy-who">
              <h2 id="privacy-who" className="privacy-heading">
                01 / Who is responsible
              </h2>
              <p>
                This portfolio is operated by Vansh Baghel, an independent
                developer based in India. It is a personal website, not a
                professional security service or a medical, legal or financial
                service.
              </p>
            </section>

            <section id="collect" aria-labelledby="privacy-collect">
              <h2 id="privacy-collect" className="privacy-heading">
                02 / What is collected
              </h2>
              <p>
                If you use the contact form, you choose to share your name,
                email address, subject, message and confirmation that you agree
                to be replied to. These details are sent to the server that
                handles this website and, when email delivery is configured, to
                the email provider used to deliver your message.
              </p>
              <p>
                The server also derives a short-lived key from your connection
                address to limit repeated submissions. That key is held in
                memory for up to ten minutes for rate limiting and is not used
                to build a profile. Standard server logs kept by the hosting
                provider may include technical request data such as your
                connection address, browser type and time of request.
              </p>
            </section>

            <section id="browser" aria-labelledby="privacy-browser">
              <h2 id="privacy-browser" className="privacy-heading">
                03 / Stored in your browser
              </h2>
              <p>
                This site does not set advertising or analytics cookies. It
                stores a small number of preferences in your browser&apos;s
                local or session storage:
              </p>
              <ul>
                <li>
                  <strong>Theme</strong> — remembers whether you chose the dark
                  or light appearance.
                </li>
                <li>
                  <strong>Motion preference</strong> — remembers whether you
                  turned reduced motion on or off.
                </li>
                <li>
                  <strong>Intro flag</strong> — remembers for the current
                  browser session that the opening sequence has already played.
                </li>
              </ul>
              <p>
                These values stay on your device and can be cleared at any time
                through your browser settings.
              </p>
            </section>

            <section id="use" aria-labelledby="privacy-use">
              <h2 id="privacy-use" className="privacy-heading">
                04 / How it is used
              </h2>
              <p>
                Contact details are used only to read your message, reply to
                you and keep a reasonable record of the conversation. They are
                not used for automated marketing, profiling or advertising.
              </p>
              <p>
                Messages are kept only as long as needed to handle the
                conversation and any follow-up you reasonably expect. When a
                message is no longer needed, it should be deleted from the
                inbox that received it.
              </p>
            </section>

            <section id="sharing" aria-labelledby="privacy-sharing">
              <h2 id="privacy-sharing" className="privacy-heading">
                05 / Sharing
              </h2>
              <p>
                Your message is handled by the email delivery provider used for
                this site and by the hosting infrastructure that runs it. Those
                providers process the data on my behalf. Your details are never
                sold or shared with advertisers.
              </p>
              <p>
                The contact form uses server-side validation, a hidden
                honeypot field and rate limiting. API keys stay on the server
                and are never sent to your browser. No method of transmission
                or storage is completely secure, so please do not send
                passwords, private keys, financial details or other secrets
                through the form.
              </p>
            </section>

            <section id="rights" aria-labelledby="privacy-rights">
              <h2 id="privacy-rights" className="privacy-heading">
                06 / Your choices
              </h2>
              <p>
                You can ask what contact information is held about you, request
                a correction or ask for it to be deleted. You can withdraw
                consent to be contacted at any time. To make a request, use the
                contact form and choose a clear subject such as “Privacy
                request”.
              </p>
              <p>
                The website is not directed at children, and you should not
                submit information about someone else without their permission.
              </p>
            </section>

            <section id="contact" aria-labelledby="privacy-contact">
              <h2 id="privacy-contact" className="privacy-heading">
                07 / Contact
              </h2>
              <p>
                For privacy questions, use the{" "}
                <Link href="/#contact" className="text-link">
                  contact section
                </Link>{" "}
                or reach out through the public links below. If this notice
                changes, the updated date on this page will change with it.
              </p>
              <div className="privacy-body__links">
                <Link href="/#contact" className="btn btn--primary btn--small">
                  Contact
                  <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </Link>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost btn--small"
                >
                  GitHub
                  <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
