import { useMemo } from "react";
import { fmtNum } from "@/lib/analytics";
import { Card, SectionHeader, EmptyState } from "./primitives";
import type { FeedEvent } from "./events/types";

type UtmRow = {
  key: string;
  source: string;
  medium: string;
  campaign: string;
  count: number;
  pct: number;
};

const UTM_LIMIT = 12;

/**
 * Campaign (utm_*) detail. No RPC aggregates UTM parameters, so this is
 * derived client-side from the recent-events window the feed already loads —
 * honest as long as it says so, hence the "latest N events" meta instead of
 * pretending to be a full-range aggregate.
 */
export function UtmCard({
  events,
  total,
}: {
  events: FeedEvent[];
  /** True in-range event count (the loaded window may be truncated). */
  total: number;
}) {
  const { rows, tagged } = useMemo(() => {
    const byKey = new Map<string, UtmRow>();
    let taggedCount = 0;
    for (const e of events) {
      if (!e.utm_source && !e.utm_medium && !e.utm_campaign) continue;
      taggedCount++;
      const source = e.utm_source ?? "—";
      const medium = e.utm_medium ?? "—";
      const campaign = e.utm_campaign ?? "—";
      const key = `${source}|${medium}|${campaign}`;
      const row = byKey.get(key);
      if (row) row.count++;
      else byKey.set(key, { key, source, medium, campaign, count: 1, pct: 0 });
    }
    const sorted = [...byKey.values()].sort((a, b) => b.count - a.count);
    for (const r of sorted)
      r.pct = taggedCount > 0 ? Math.round((r.count / taggedCount) * 100) : 0;
    return { rows: sorted.slice(0, UTM_LIMIT), tagged: taggedCount };
  }, [events]);

  const windowNote =
    events.length < total
      ? `latest ${fmtNum(events.length)} of ${fmtNum(total)} events`
      : `${fmtNum(events.length)} events in range`;

  return (
    <Card>
      <SectionHeader
        title="Campaigns"
        meta={`${fmtNum(tagged)} UTM-tagged · ${windowNote}`}
      />
      <div className="p-4 sm:p-5">
        {rows.length === 0 ? (
          <EmptyState
            title="No UTM-tagged traffic in the loaded events"
            hint="Only visits whose link carried utm_ parameters appear here — organic, social and direct traffic never will."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-border text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="py-2 pr-3 font-medium">Source</th>
                  <th className="hidden py-2 px-3 font-medium sm:table-cell">
                    Medium
                  </th>
                  <th className="py-2 px-3 font-medium">Campaign</th>
                  <th className="py-2 pl-3 text-right font-medium">Events</th>
                  <th className="w-20 py-2 pl-3 text-right font-medium">
                    Share
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr
                    key={r.key}
                    className="border-b border-border/50 last:border-b-0 hover:bg-muted/30"
                  >
                    <td className="max-w-[10rem] truncate py-2 pr-3 font-medium text-foreground">
                      {r.source}
                    </td>
                    <td className="hidden max-w-[8rem] truncate py-2 px-3 text-muted-foreground sm:table-cell">
                      {r.medium}
                    </td>
                    <td className="max-w-[12rem] truncate py-2 px-3 text-foreground">
                      {r.campaign}
                    </td>
                    <td className="py-2 pl-3 text-right tabular-nums">
                      {fmtNum(r.count)}
                    </td>
                    <td className="py-2 pl-3 text-right tabular-nums text-muted-foreground">
                      {r.pct}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Card>
  );
}
