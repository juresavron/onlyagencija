import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { deltaMeaningful, pctDelta } from "@/lib/analytics";
import type { PulseSnapshot } from "@/hooks/useAnalyticsData";
import { Card, SectionHeader, CardLoadError, Shimmer } from "./primitives";
import { fmtEn } from "./kpis";

function PulseRow({
  label,
  today,
  yesterday,
}: {
  label: string;
  today: number;
  yesterday: number;
}) {
  const d = pctDelta(today, yesterday);
  // A lower bar than the KPI cards (10 vs 30): the pulse is a glanceable
  // gut-check, but single-digit baselines still make ±% pure noise.
  const showDelta = deltaMeaningful(yesterday, 10) && d.dir !== "flat";
  const up = d.dir === "up";
  const Arrow = up ? ArrowUpRight : ArrowDownRight;
  return (
    <div className="flex items-baseline justify-between gap-3 py-1.5">
      <span className="min-w-0 truncate text-xs text-muted-foreground">
        {label}
      </span>
      <span className="flex shrink-0 items-baseline gap-2 tabular-nums">
        <span className="stat text-base font-semibold text-foreground">
          {fmtEn(today)}
        </span>
        {showDelta && (
          <span
            className={`inline-flex items-center gap-0.5 text-[11px] font-semibold ${up ? "text-[var(--success)]" : "text-[var(--destructive)]"}`}
          >
            <Arrow className="h-3 w-3" aria-hidden />
            <span className="sr-only">
              {up ? "up" : "down"} versus yesterday
            </span>
            {d.pct}%
          </span>
        )}
        <span className="text-[11px] text-muted-foreground">
          vs {fmtEn(yesterday)}
        </span>
      </span>
    </div>
  );
}

function GroupLabel({ text }: { text: string }) {
  return (
    <div className="microlabel border-b border-border/60 pb-1 pt-2 first:pt-0">
      {text}
    </div>
  );
}

/**
 * Today-so-far against yesterday-to-this-time. Comparing a partial day with a
 * FULL previous day would read as a collapse until the evening, so the
 * baseline is cut at the same wall-clock hour (see pulseWindows). Site and
 * creator groups stay visibly separated for the same reason the KPI bands are:
 * they count different populations.
 */
export function TodayPulse({
  today,
  yesterday,
  isPending,
  isError,
  onRetry,
}: {
  today: PulseSnapshot | undefined;
  yesterday: PulseSnapshot | undefined;
  isPending: boolean;
  isError: boolean;
  onRetry: () => void;
}) {
  return (
    <Card>
      <SectionHeader title="Today" meta="vs yesterday at this time" />
      {isError ? (
        <CardLoadError onRetry={onRetry} />
      ) : isPending || !today || !yesterday ? (
        <div className="space-y-2.5 p-4 sm:p-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between gap-3">
              <Shimmer className="h-3 w-24" />
              <Shimmer className="h-4 w-16" />
            </div>
          ))}
        </div>
      ) : (
        <div className="p-4 sm:p-5">
          {today.site && yesterday.site && (
            <>
              <GroupLabel text="Site traffic" />
              <PulseRow
                label="Page views"
                today={today.site.pageViews}
                yesterday={yesterday.site.pageViews}
              />
              <PulseRow
                label="Visitors"
                today={today.site.visitors}
                yesterday={yesterday.site.visitors}
              />
              <GroupLabel text="Creator engagement" />
            </>
          )}
          <PulseRow
            label="Profile views"
            today={today.engagement.views}
            yesterday={yesterday.engagement.views}
          />
          <PulseRow
            label="Profile visitors"
            today={today.engagement.unique}
            yesterday={yesterday.engagement.unique}
          />
          <PulseRow
            label="Outbound clicks"
            today={today.engagement.clicks}
            yesterday={yesterday.engagement.clicks}
          />
        </div>
      )}
    </Card>
  );
}
