import { cn } from "@/lib/utils";

type RollingTextProps = {
  text: string;
  className?: string;
};

export function RollingText({ text, className }: RollingTextProps) {
  return (
    <span className={cn("rolling", className)}>
      <span className="rolling__track">
        <span className="rolling__line">{text}</span>
        <span className="rolling__line" aria-hidden="true">
          {text}
        </span>
      </span>
    </span>
  );
}
