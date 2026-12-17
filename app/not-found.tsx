import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found section--dark">
      <div className="not-found__lines grid-lines" aria-hidden="true" />
      <div className="shell not-found__inner">
        <p className="mono">ERROR / PAGE NOT FOUND</p>
        <h1 className="not-found__title">
          404<span>.</span>
        </h1>
        <p className="not-found__copy">
          This page is not part of the exhibition. The work, the Lab and the
          rest of the story are still where you left them.
        </p>
        <div className="not-found__actions">
          <Link href="/" className="btn btn--primary">
            Back to home
            <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <Link href="/#work" className="btn btn--ghost">
            Selected work
            <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
