import { cn } from "@/lib/utils";

type SectionLabelProps = {
  index: string;
  label: string;
  className?: string;
  align?: "left" | "right";
};

export function SectionLabel({
  index,
  label,
  className,
  align = "left",
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "section-label mono",
        align === "right" && "section-label--right",
        className,
      )}
    >
      <span className="section-label__index">{index}</span>
      <span className="section-label__line" aria-hidden="true" />
      <span className="section-label__text">{label}</span>
    </div>
  );
}
