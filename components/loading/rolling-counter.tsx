type RollingCounterProps = {
  value: number;
  digits?: number;
};

/**
 * Editorial numeric counter. Each digit is an overflow-masked column of 0–9
 * and rolls vertically when its value changes. The value is real
 * initialization progress, rounded and clamped.
 */
export function RollingCounter({ value, digits = 3 }: RollingCounterProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const chars = String(clamped).padStart(digits, "0").slice(-digits).split("");

  return (
    <span className="rolling-counter" aria-hidden="true">
      {chars.map((char, index) => {
        const digit = Number(char);
        return (
          <span
            // Columns are position-based and never reordered.
            key={index}
            className="rolling-counter__digit"
          >
            <span
              className="rolling-counter__strip"
              style={{ transform: `translate3d(0, -${digit * 10}%, 0)` }}
            >
              {Array.from({ length: 10 }, (_, number) => (
                <span key={number}>{number}</span>
              ))}
            </span>
          </span>
        );
      })}
      <span className="rolling-counter__percent">%</span>
    </span>
  );
}
