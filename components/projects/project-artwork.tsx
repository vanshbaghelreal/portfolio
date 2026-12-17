import type { ArtworkVariant } from "@/content/projects";
import { ImageLoader } from "@/components/loading/image-loader";
import { cn } from "@/lib/utils";

type ProjectArtworkProps = {
  variant: ArtworkVariant;
  className?: string;
  imageSrc?: string;
  imageAlt?: string;
  priority?: boolean;
};

function TrazofyArtwork() {
  return (
    <div className="artwork artwork--trazofy" aria-hidden="true">
      <div className="artwork__wash" />
      <div className="tz-window">
        <div className="tz-bar">
          <span className="tz-brand">TRAZOFY</span>
          <span className="tz-bar__center">STOREFRONT / SELLER / OPS</span>
          <span className="tz-bar__dot" />
        </div>
        <div className="tz-body">
          <div className="tz-main">
            <p className="tz-kicker">MULTI-VENDOR COMMERCE</p>
            <p className="tz-title">
              One storefront.
              <br />
              <em>Many sellers.</em>
            </p>
            <div className="tz-products">
              <span className="tz-product tz-product--a">
                <i />
              </span>
              <span className="tz-product tz-product--b">
                <i />
              </span>
              <span className="tz-product tz-product--c">
                <i />
              </span>
            </div>
            <div className="tz-tags">
              <span>CATALOGUE</span>
              <span>ORDERS</span>
              <span>PAYMENTS</span>
            </div>
          </div>
          <div className="tz-side">
            <div className="tz-panel">
              <small>SELLER OPS</small>
              <div className="tz-rows">
                <span>
                  <i />
                  <i />
                </span>
                <span>
                  <i />
                  <i />
                </span>
                <span>
                  <i />
                  <i />
                </span>
              </div>
            </div>
            <div className="tz-panel tz-panel--blue">
              <small>ORDER FLOW</small>
              <div className="tz-flow">
                <span>01</span>
                <b>→</b>
                <span>02</span>
                <b>→</b>
                <span>03</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <span className="artwork__tag">INTERFACE STUDY / 01</span>
    </div>
  );
}

function AnimationArtwork() {
  return (
    <div className="artwork artwork--animation" aria-hidden="true">
      <div className="artwork__wash" />
      <div className="an-window">
        <div className="an-top">
          <span className="an-brand">ANIMATION STUDIO</span>
          <span className="an-top__meta">SCENE 02 / 06</span>
          <span className="an-dots">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="an-main">
          <div className="an-preview">
            <div className="an-preview__grid" />
            <div className="an-moon" />
            <div className="an-arc an-arc--one" />
            <div className="an-arc an-arc--two" />
            <div className="an-figure" />
            <span className="an-preview__label">PREVIEW / SCENE 02</span>
          </div>
          <div className="an-rail">
            <small>SCENES</small>
            <span className="an-scene is-active">
              01 <i />
            </span>
            <span className="an-scene">
              02 <i />
            </span>
            <span className="an-scene">
              03 <i />
            </span>
            <span className="an-scene">
              04 <i />
            </span>
            <span className="an-scene an-scene--ghost">
              05 <i />
            </span>
          </div>
        </div>
        <div className="an-timeline">
          <div className="an-timeline__labels">
            <span>VIDEO</span>
            <span>AUDIO</span>
          </div>
          <div className="an-tracks">
            <div className="an-track">
              <span className="an-clip an-clip--a" />
              <span className="an-clip an-clip--b" />
              <span className="an-playhead" />
            </div>
            <div className="an-track an-track--audio">
              {Array.from({ length: 24 }).map((_, index) => (
                <i
                  key={index}
                  style={{ height: `${22 + ((index * 19) % 64)}%` }}
                />
              ))}
              <span className="an-playhead" />
            </div>
          </div>
        </div>
        <div className="an-transport">
          <span className="an-play">▶</span>
          <span>00:08</span>
          <div className="an-transport__bar">
            <i />
          </div>
          <span>QUEUE / 03 JOBS</span>
        </div>
      </div>
      <span className="artwork__tag">INTERFACE STUDY / 03</span>
    </div>
  );
}

function SecurityArtwork() {
  return (
    <div className="artwork artwork--security" aria-hidden="true">
      <div className="artwork__wash" />
      <svg
        className="sec-rings"
        viewBox="0 0 800 640"
        preserveAspectRatio="xMidYMid meet"
      >
        <circle cx="400" cy="320" r="96" />
        <circle cx="400" cy="320" r="178" />
        <circle cx="400" cy="320" r="262" />
        <circle cx="400" cy="320" r="330" className="sec-rings__faint" />
        <line x1="400" y1="320" x2="400" y2="-10" />
        <line x1="400" y1="320" x2="400" y2="650" />
        <line x1="400" y1="320" x2="70" y2="320" />
        <line x1="400" y1="320" x2="730" y2="320" />
        <circle cx="400" cy="142" r="5" className="sec-rings__node" />
        <circle cx="606" cy="442" r="5" className="sec-rings__node" />
        <circle cx="192" cy="452" r="5" className="sec-rings__node" />
        <circle cx="584" cy="196" r="4" className="sec-rings__node sec-rings__node--muted" />
        <circle cx="210" cy="206" r="4" className="sec-rings__node sec-rings__node--muted" />
      </svg>
      <div className="sec-core">
        <span>DEFEND</span>
        <em>before detect.</em>
      </div>
      <span className="sec-label sec-label--identity">IDENTITY</span>
      <span className="sec-label sec-label--network">NETWORK</span>
      <span className="sec-label sec-label--endpoint">ENDPOINT</span>
      <span className="sec-label sec-label--recovery">RECOVERY</span>
      <span className="artwork__tag">CONCEPTUAL MODEL / 04</span>
    </div>
  );
}

export function ProjectArtwork({
  variant,
  className,
  imageSrc,
  imageAlt,
  priority = false,
}: ProjectArtworkProps) {
  if (variant === "sanrakx" && imageSrc) {
    return (
      <div
        className={cn("artwork artwork--sanrakx artwork--capture", className)}
        role="img"
        aria-label={imageAlt || "Live SanrakX website"}
      >
        <ImageLoader
          src={imageSrc}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="artwork__image"
        />
        <div className="artwork__capture-shade" aria-hidden="true" />
        <div className="artwork__capture-brand" aria-hidden="true">
          <span>SX</span>
          <i>LIVE / SANRAKX.IN</i>
        </div>
        <span className="artwork__tag" aria-hidden="true">
          LIVE CAPTURE / 02
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn("artwork", className)}
      role="img"
      aria-label={
        variant === "trazofy"
          ? "Editorial interface study for Trazofy showing storefront, seller and order-flow panels."
          : variant === "animation"
            ? "Editor interface study for Animation Studio showing a preview canvas, scene rail, timeline and audio track."
            : "Conceptual defensive security map with concentric layers for identity, network, endpoint and recovery."
      }
    >
      {variant === "trazofy" && <TrazofyArtwork />}
      {variant === "animation" && <AnimationArtwork />}
      {variant === "security" && <SecurityArtwork />}
    </div>
  );
}
