import type { ReactNode } from "react";
import { EMPTY_KPI, EMPTY_PAGE_SUMMARY } from "@/lib/analytics";
import type { AnalyticsData } from "@/hooks/useAnalyticsData";
import { QueryErrorCard } from "@/components/admin/QueryErrorCard";
import { Band, CardLoadError, Shimmer } from "../primitives";
import { SiteKpiRow, EngagementKpiRow } from "../kpis";
import { TrafficCard } from "../charts";
import { TodayPulse } from "../pulse";
import { FunnelCard } from "../funnel";
import { buildFunnel } from "@/lib/analytics-funnel";

/**
 * Global overview: the two labelled KPI bands (site traffic vs creator
 * engagement — different populations, kept visibly apart), the engagement
 * timeseries, and the today-vs-yesterday pulse.
 */
export function OverviewView({
  data,
  onRetry,
  websiteTraffic,
}: {
  data: AnalyticsData;
  onRetry: () => void;
  websiteTraffic?: ReactNode;
}) {
  // Core aggregates failing must not render as an all-zero dashboard.
  if (data.summary.isError || data.series.isError)
    return <QueryErrorCard onRetry={onRetry} />;
  if (
    data.summary.isPending ||
    data.series.isPending ||
    data.pageSummary.isPending
  )
    return <OverviewSkeleton />;

  const summary = data.summary.data ?? { current: EMPTY_KPI };
  const summaryPrev = data.summaryPrev.data ?? summary;
  const pages = data.pageSummary.data ?? EMPTY_PAGE_SUMMARY;
  const pagesPrev = data.pageSummaryPrev.data ?? pages;

  return (
    <div className="space-y-5 sm:space-y-6">
      <Band
        title="Website visitors"
        meta="all public pages · unique browser identifiers"
      >
        {data.pageSummary.isError ? (
          <div className="card-base shadow-[var(--shadow-1)]">
            <CardLoadError onRetry={onRetry} />
          </div>
        ) : (
          <SiteKpiRow cur={pages} prev={pagesPrev} />
        )}
      </Band>

      {websiteTraffic}
      {/* The answer first. Arrivals → profiles → clicks is the question this
          page exists for, and it used to be a division the operator did in
          their head across two bands of four tiles each. */}
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {data.pageSummary.isError ? (
            <div className="card-base shadow-[var(--shadow-1)]">
              <CardLoadError onRetry={onRetry} />
            </div>
          ) : (
            <FunnelCard funnel={buildFunnel(pages, summary.current)} />
          )}
        </div>
        <TodayPulse
          today={data.pulseToday.data}
          yesterday={data.pulseYesterday.data}
          isPending={data.pulseToday.isPending || data.pulseYesterday.isPending}
          isError={data.pulseToday.isError || data.pulseYesterday.isError}
          onRetry={onRetry}
        />
      </div>

      {/* Trend next: the funnel says where things stand, the chart says which
          way they are moving. Both outrank the raw tiles, which used to sit
          above the chart and push it under the fold. */}
      <TrafficCard series={data.series.data ?? []} />

      {/* The detail, demoted rather than deleted — every figure the two bands
          carried is still here for the operator who wants the components
          behind the funnel, just no longer competing with it for the eye. */}

      <Band title="Creator engagement" meta="profile views and outbound clicks">
        <EngagementKpiRow cur={summary.current} prev={summaryPrev.current} />
      </Band>
    </div>
  );
}

/** Mirrors the real overview layout: two banded stat grids + chart/pulse row. */
export function OverviewSkeleton({ bands = 2 }: { bands?: number }) {
  return (
    <div className="space-y-5 sm:space-y-6" aria-hidden>
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
        <div className="card-base p-4 shadow-[var(--shadow-1)] sm:p-5 lg:col-span-2">
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Shimmer className="h-3.5 w-40" />
                <Shimmer className="h-2 w-full rounded-full" />
              </div>
            ))}
          </div>
        </div>
        <div className="card-base p-4 shadow-[var(--shadow-1)] sm:p-5">
          <div className="space-y-3">
            <Shimmer className="h-3.5 w-24" />
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between gap-3">
                <Shimmer className="h-3 w-24" />
                <Shimmer className="h-4 w-16" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="card-base p-4 shadow-[var(--shadow-1)] sm:p-5">
        <Shimmer className="h-72 w-full rounded-lg" />
      </div>
      {Array.from({ length: bands }).map((_, b) => (
        <div key={b} className="space-y-3">
          <Shimmer className="h-3.5 w-40" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card-base p-4 shadow-[var(--shadow-1)]">
                <div className="flex items-center justify-between">
                  <Shimmer className="h-9 w-9 rounded-lg" />
                  <Shimmer className="h-3 w-10" />
                </div>
                <Shimmer className="mt-3 h-8 w-24" />
                <Shimmer className="mt-2 h-2.5 w-16" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
