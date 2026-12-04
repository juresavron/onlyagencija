import { EMPTY_KPI } from "@/lib/analytics";
import type { AnalyticsData } from "@/hooks/useAnalyticsData";
import { QueryErrorCard } from "@/components/admin/QueryErrorCard";
import { Band, Card, SectionHeader, CardLoadError } from "../primitives";
import { EngagementKpiRow, fmtEn } from "../kpis";
import { TrafficCard } from "../charts";
import { LinkBreakdownPie } from "../charts";
import { TodayPulse } from "../pulse";
import { OverviewSkeleton } from "./overview";

/**
 * Creator-detail overview. Everything here is scoped to one creator's
 * creator_events — there is deliberately NO site-traffic band (page_events has
 * no creator dimension, so site numbers would read as this creator's).
 */
export function CreatorOverviewView({
  data,
  onRetry,
}: {
  data: AnalyticsData;
  onRetry: () => void;
}) {
  if (data.summary.isError || data.series.isError)
    return <QueryErrorCard onRetry={onRetry} />;
  if (
    data.summary.isPending ||
    data.series.isPending ||
    data.linkBreakdown.isPending
  )
    return <OverviewSkeleton bands={1} />;

  const summary = data.summary.data ?? { current: EMPTY_KPI };
  const summaryPrev = data.summaryPrev.data ?? summary;
  const agg = summary.current;

  return (
    <div className="space-y-5 sm:space-y-6">
      <Band title="Engagement" meta="this creator's views and outbound clicks">
        <EngagementKpiRow
          creatorScoped
          cur={summary.current}
          prev={summaryPrev.current}
        />
      </Band>

      <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrafficCard series={data.series.data ?? []} />
        </div>
        <TodayPulse
          today={data.pulseToday.data}
          yesterday={data.pulseYesterday.data}
          isPending={data.pulseToday.isPending || data.pulseYesterday.isPending}
          isError={data.pulseToday.isError || data.pulseYesterday.isError}
          onRetry={onRetry}
        />
      </div>

      <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
        <Card>
          <SectionHeader
            title="Link breakdown"
            meta="share of outbound clicks"
          />
          {data.linkBreakdown.isError ? (
            <CardLoadError onRetry={onRetry} />
          ) : (
            <div className="p-4 sm:p-5">
              <LinkBreakdownPie slices={data.linkBreakdown.data ?? []} />
            </div>
          )}
        </Card>
        <Card className="lg:col-span-2">
          <SectionHeader title="Details" meta="derived from the KPIs above" />
          <div className="p-4 sm:p-5">
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              <DetailRow
                label="Views per visitor"
                value={
                  agg.unique > 0 ? (agg.views / agg.unique).toFixed(2) : "—"
                }
              />
              <DetailRow
                label="Clicks per view"
                value={
                  agg.views > 0 ? (agg.clicks / agg.views).toFixed(2) : "—"
                }
              />
              <DetailRow label="Profile clicks" value={fmtEn(agg.of)} />
              <DetailRow label="Instagram clicks" value={fmtEn(agg.ig)} />
              <DetailRow label="TikTok clicks" value={fmtEn(agg.tt)} />
              <DetailRow label="Total clicks" value={fmtEn(agg.clicks)} />
            </dl>
          </div>
        </Card>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border/60 pb-2 last:border-0 last:pb-0">
      <dt className="caption">{label}</dt>
      <dd className="stat font-semibold text-foreground">{value}</dd>
    </div>
  );
}
