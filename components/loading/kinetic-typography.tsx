const WORDS = [
  { key: "build", label: "BUILD" },
  { key: "create", label: "CREATE" },
  { key: "explore", label: "EXPLORE" },
] as const;

/**
 * Oversized masked typography sequence. Every line has its own overflow mask
 * so words enter and leave vertically instead of fading or typing.
 */
export function KineticTypography() {
  return (
    <div className="kinetic-sequence" aria-hidden="true">
      <div className="kinetic-track" data-kinetic-track>
        {WORDS.map((word) => (
          <div
            key={word.key}
            className={`kinetic-item kinetic-item--${word.key}`}
          >
            <span className="kinetic-word__mask">
              <span className="kinetic-word__inner" data-kinetic-word>
                {word.label}
                <i>.</i>
              </span>
            </span>
          </div>
        ))}

        <div className="kinetic-item kinetic-item--name">
          <span className="kinetic-word__mask">
            <span className="kinetic-word__inner" data-kinetic-name>
              VANSH
            </span>
          </span>
          <span className="kinetic-word__mask">
            <span className="kinetic-word__inner" data-kinetic-name>
              BAGHEL
              <i>.</i>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
