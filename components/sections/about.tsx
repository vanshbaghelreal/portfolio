import { SectionLabel } from "@/components/ui/section-label";
import { MaskedHeading } from "@/components/motion/masked-heading";
import { RevealImage } from "@/components/motion/image-reveal";
import { TextReveal } from "@/components/motion/text-reveal";

const interests = [
  {
    index: "01",
    title: "Software & systems",
    body: "Full-stack products, APIs and the quiet infrastructure that makes them dependable.",
  },
  {
    index: "02",
    title: "Cybersecurity",
    body: "Authorized labs and defensive thinking. Learning how systems fail so I can build them better.",
  },
  {
    index: "03",
    title: "Entrepreneurship",
    body: "SanrakX, where software and creative technology meet the realities of building a studio.",
  },
  {
    index: "04",
    title: "Music & creative technology",
    body: "Sound, image and story. The creative edge that keeps the engineering curious.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="section section--paper about"
      aria-labelledby="about-title"
    >
      <div className="about__lines grid-lines" aria-hidden="true" />
      <div className="shell">
        <SectionLabel index="03" label="About" />

        <div className="about__layout">
          <div className="about__title-col">
            <MaskedHeading
              as="h2"
              id="about-title"
              className="about__heading"
              lines={[
                "More than",
                "a line of",
                <span key="code">
                  <em>code.</em>
                </span>,
              ]}
            />
            <p className="about__annotation mono">
              ABOUT / VANSH BAGHEL / INDIA
            </p>
          </div>

          <div className="about__copy-col">
            <TextReveal as="p" className="about__lead">
              I&apos;m interested in understanding how things work beneath the
              surface. From building web applications to exploring cybersecurity
              and creative technology, I enjoy turning curiosity into practical
              projects.
            </TextReveal>
            <TextReveal as="p" className="about__body" delay={70}>
              Through SanrakX, I&apos;m exploring how software and creativity can
              solve meaningful problems.
            </TextReveal>
            <TextReveal as="p" className="about__body" delay={110}>
              I&apos;m still learning, experimenting and building my own path.
            </TextReveal>

            <ul className="about__interests">
              {interests.map((interest, index) => (
                <li className="about__interest" key={interest.index}>
                  <TextReveal delay={index * 50}>
                    <span className="mono about__interest-index">
                      {interest.index}
                    </span>
                    <div>
                      <h3 className="about__interest-title">{interest.title}</h3>
                      <p className="about__interest-body">{interest.body}</p>
                    </div>
                  </TextReveal>
                </li>
              ))}
            </ul>

            <p className="about__signature" aria-label="Vansh">
              Vansh
            </p>
          </div>

          <div className="about__media-col">
            <RevealImage className="about__portrait">
              <div
                className="about__portrait-inner"
                role="img"
                aria-label="Portrait placeholder. The original photograph of Vansh Baghel belongs here."
              >
                <div className="about__portrait-lines" aria-hidden="true" />
                <span className="about__portrait-arc" aria-hidden="true" />
                <span className="about__portrait-mono" aria-hidden="true">
                  VB
                </span>
                <div className="about__portrait-copy">
                  <span className="mono">PORTRAIT / AWAITING ORIGINAL</span>
                  <span className="mono">FRAME 02 — STUDIO</span>
                </div>
              </div>
            </RevealImage>
            <div className="about__portrait-meta mono">
              <span>FIG. 02</span>
              <span>ORIGINAL PHOTOGRAPH PENDING</span>
            </div>
            <p className="about__portrait-note">
              No substitute face is used. The owner&apos;s real portrait will
              replace this plate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
