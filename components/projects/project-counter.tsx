import { AnimatedCounter } from "@/components/motion/animated-counter";
import { padNumber } from "@/lib/utils";

type ProjectCounterProps = {
  current: number;
  total: number;
};

export function ProjectCounter({ current, total }: ProjectCounterProps) {
  return (
    <div className="project-counter mono" aria-label={`Project ${current + 1} of ${total}`}>
      <span className="project-counter__label">Project</span>
      <span className="project-counter__current">
        <AnimatedCounter value={current + 1} />
      </span>
      <span className="project-counter__total">/ {padNumber(total)}</span>
    </div>
  );
}
