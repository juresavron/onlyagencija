import type { TimelineVariant, TimelinePosition } from "@/lib/analytics";

export function TimelineDot({
  variant,
  position,
}: {
  variant: TimelineVariant;
  position: TimelinePosition;
}) {
  // The line is rendered behind the dot. position controls how much of the
  // vertical rail is drawn.
  const top = position === "top" || position === "single";
  const bottom = position === "bottom" || position === "single";
  return (
    <span className="relative inline-flex h-full w-3 items-center justify-center">
      <span
        className="absolute left-1/2 -translate-x-1/2 w-px bg-border"
        style={{ top: top ? "50%" : 0, bottom: bottom ? "50%" : 0 }}
      />
      <span
        className={`relative h-2 w-2 rounded-full ring-2 ring-background ${
          variant === "click"
            ? "bg-primary"
            : "border border-muted-foreground/60 bg-background"
        }`}
      />
    </span>
  );
}
