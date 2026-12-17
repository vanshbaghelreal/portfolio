const RIBBON_BLOCK =
  "FULL-STACK DEVELOPER • CREATIVE TECHNOLOGIST • CYBERSECURITY ENTHUSIAST • BUILDER • FOUNDER • SOFTWARE ENGINEERING • CREATIVE CODING • ";

const RIBBON_TEXT = RIBBON_BLOCK.repeat(8);
const RIBBON_PATH =
  "M -220 150 C 60 40 260 36 480 124 C 700 212 860 228 1080 132 C 1300 36 1480 34 1820 122";

export function CurvedTextRibbon() {
  return (
    <div
      className="hero-ribbon"
      data-hero-reveal="ribbon"
      aria-hidden="true"
    >
      <div className="hero-ribbon__scroll">
        <div className="hero-ribbon__reveal">
          <svg
            className="hero-ribbon__svg"
            viewBox="0 0 1600 260"
            preserveAspectRatio="xMidYMid slice"
            role="presentation"
          >
            <defs>
              <path id="hero-ribbon-path" d={RIBBON_PATH} />
            </defs>

            <path
              d={RIBBON_PATH}
              fill="none"
              stroke="var(--hero-ribbon-bg)"
              strokeWidth="54"
            />

            <path
              d={RIBBON_PATH}
              fill="none"
              stroke="var(--hero-accent)"
              strokeWidth="2"
              transform="translate(0 -27)"
              opacity="0.9"
            />

            <text
              className="hero-ribbon__measure"
              data-ribbon-measure
              aria-hidden="true"
            >
              {RIBBON_BLOCK}
            </text>

            <text className="hero-ribbon__text" dy="7">
              <textPath
                href="#hero-ribbon-path"
                startOffset="0"
                data-ribbon-textpath
              >
                {RIBBON_TEXT}
              </textPath>
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
