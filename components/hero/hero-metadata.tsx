type HeroMetadataProps = {
  variant: "top" | "bottom";
};

export function HeroMetadata({ variant }: HeroMetadataProps) {
  if (variant === "top") {
    return (
      <div className="hero-meta hero-meta--top mono" data-hero-reveal="meta-top">
        <span>INDEPENDENT DEVELOPER / CREATIVE TECHNOLOGIST</span>
        <span className="hero-meta__right">
          <span>PORTFOLIO / 2026</span>
          <span>BASED IN INDIA</span>
        </span>
      </div>
    );
  }

  return (
    <div
      className="hero-meta hero-meta--bottom mono"
      data-hero-reveal="meta-bottom"
    >
      <span>{"// INDEPENDENT DEVELOPER"}</span>
      <span className="hero-meta__center">
        STAY CURIOUS. BUILD WITH PURPOSE.
      </span>
      <span>PORTFOLIO © 2026</span>
    </div>
  );
}
