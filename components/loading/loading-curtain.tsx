export function LoadingCurtain() {
  return (
    <div className="loading-curtain" aria-hidden="true">
      <span
        className="loading-curtain__panel loading-curtain__panel--top"
        data-curtain-panel="top"
      />
      <span
        className="loading-curtain__panel loading-curtain__panel--bottom"
        data-curtain-panel="bottom"
      />
    </div>
  );
}
