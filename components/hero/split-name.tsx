export function SplitName() {
  return (
    <h1 id="hero-name" className="split-name" aria-label="Vansh Baghel">
      <span
        className="split-name__word split-name__word--first"
        aria-hidden="true"
      >
        <span className="split-name__mask">
          <span className="split-name__inner">Vansh</span>
        </span>
      </span>
      <span
        className="split-name__word split-name__word--last"
        aria-hidden="true"
      >
        <span className="split-name__mask">
          <span className="split-name__inner">Baghel</span>
        </span>
      </span>
    </h1>
  );
}
