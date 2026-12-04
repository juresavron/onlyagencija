import { AlertTriangle, ArrowDown } from "lucide-react";
import { fmtNum } from "@/lib/analytics";
import type { Funnel } from "@/lib/analytics-funnel";
import { Card, SectionHeader } from "./primitives";

/**
 * The visitor journey, as one shape instead of eight tiles.
 *
 * FORM. Three stages of one measure narrowing, so the bars are proportional to
 * the FIRST stage and share a single hue stepped down in weight — sequential,
 * not categorical. Deliberately not a tapering trapezoid "funnel": those encode
 * magnitude as area while the eye reads width, and the distortion is worst
 * exactly where these numbers live (a 2% final stage looks like 15%).
 *
 * READABILITY WITHOUT HOVER. Every stage carries its own value in text and the
 * conversion between stages is spelled out on its own line, so colour is
 * reinforcement here and never the carrier — the card reads identically in
 * greyscale, and there is nothing a tooltip would reveal that is not already on
 * screen.
 */
export function FunnelCard({ funnel }: { funnel: Funnel }) {
  const { stages, computable, reason } = funnel;
  // Sequential ramp on the one accent hue: the bar narrows AND lightens, so the
  // drop-off is legible from shape alone.
  const fill = ["bg-primary", "bg-primary/70", "bg-primary/45"];

  return (
    <Card>
      <SectionHeader
        title="Visitor journey"
        meta="page view → profile → outbound click"
      />
      <div className="space-y-1 p-4 sm:p-5">
        {!computable && reason && (
          <p className="mb-3 flex items-start gap-2 rounded-lg bg-[var(--warning)]/10 px-3 py-2 text-xs text-[var(--warning)]">
            <AlertTriangle
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              aria-hidden
            />
            <span>{reason}</span>
          </p>
        )}
        {stages.map((s, i) => (
          <div key={s.key}>
            {/* Conversion from the stage above, on its own line between the
                bars — it describes the GAP, so it belongs in the gap. Shown
                only when the stages genuinely nest: printing "300% of page
                views" directly beneath a warning that these cannot be read as a
                funnel contradicts the warning in the same breath. */}
            {i > 0 && computable && (
              <p className="flex items-center gap-1.5 py-1.5 pl-1 text-xs text-muted-foreground">
                <ArrowDown className="h-3 w-3 shrink-0" aria-hidden />
                {s.fromPrev == null ? (
                  <span>no {stages[i - 1].label.toLowerCase()} to convert</span>
                ) : (
                  <>
                    <span className="stat font-semibold text-foreground">
                      {s.fromPrev}%
                    </span>
                    <span>of {stages[i - 1].label.toLowerCase()}</span>
                  </>
                )}
              </p>
            )}
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <p className="text-sm font-medium text-foreground">
                {s.label}
                <span className="caption ml-2 font-normal">{s.meta}</span>
              </p>
              {/* The value alone. A "% of top" suffix used to sit here and was
                  wrong twice over: it collided with the number when both were
                  wide (2,352 + 18.8% rendered as "2,35218.8%"), and it rounded
                  a real 41-of-98,000 to "0% of top" — a live figure labelled
                  zero. The bar already encodes share-of-top, and the line above
                  gives the conversion that is actually actionable. */}
              <p className="stat text-sm font-semibold tabular-nums text-foreground">
                {fmtNum(s.value)}
              </p>
            </div>
            {/* Suppressed when the stages cannot honestly be nested: a bar
                claims containment, and drawing one here would assert something
                the data does not support. */}
            {computable && (
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${fill[i] ?? "bg-primary/45"}`}
                  style={{
                    // Floor so a real-but-tiny stage stays visible rather than
                    // rendering as nothing, which reads as zero.
                    width: `${s.value > 0 ? Math.max(1.5, s.shareOfTop) : 0}%`,
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
