"use client";

type LoadingProgressProps = {
  progress: number;
  label: string;
};

export function LoadingProgress({ progress, label }: LoadingProgressProps) {
  const padded = String(Math.round(progress)).padStart(3, "0");

  return (
    <>
      <p className="sr-only" role="status" aria-live="polite">
        {label}
      </p>

      <div className="loading-progress" aria-hidden="true">
        <span className="loading-progress__rule" />

        <span className="loading-progress__counter-label mono">
          Initialization progress
        </span>

        <div className="loading-progress__counter">
          <span className="loading-progress__number">{padded}</span>
          <span className="loading-progress__percent mono">%</span>
        </div>

        <div className="loading-progress__status">
          <span className="loading-progress__pulse" />
          <span className="loading-progress__label mono">{label}</span>
        </div>

        <div className="loading-progress__bar">
          <span
            style={{
              transform: `scaleX(${Math.max(0, Math.min(100, progress)) / 100})`,
            }}
          />
        </div>
      </div>
    </>
  );
}
