import { useEffect, useState } from "react";
import { Download, RefreshCw } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, SectionHeader } from "@/components/analytics/primitives";
import { PageHeader } from "@/components/admin/PageHeader";
import { downloadCsv, rowsToCsv } from "@/components/analytics/csv";
import { isAborted } from "../admin/client";
import { MARKET_IDS } from "../markets";
import { applicationMarketLabel } from "../application-context";
import { getAgencyAnalytics } from "./client";
import {
  analyticsPageLabel,
  ANALYTICS_SOURCE_LABELS,
  type AgencyAnalyticsData,
  type AnalyticsFilters,
} from "./contracts";

const number = (value: number) => value.toLocaleString("en-GB");
const date = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
  });
const marketLabel = applicationMarketLabel;
const hasTrafficHistory = (data: AgencyAnalyticsData, day: string) =>
  data.trafficStartedAt !== null &&
  day >= new Date(data.trafficStartedAt).toISOString().slice(0, 10);

function exportData(data: AgencyAnalyticsData, days: number) {
  const rows: Array<Record<string, unknown>> = [
    ...data.series.map((row) => ({
      section: "Daily totals (UTC)",
      label: row.day,
      pageViews: hasTrafficHistory(data, row.day) ? row.views : "Unavailable",
      retainedApplications: row.applications,
    })),
    ...data.pages.map((row) => ({
      section: "Top pages",
      label: analyticsPageLabel(row.page),
      pageViews: row.views,
    })),
    ...data.sources.map((row) => ({
      section: "Referral sources",
      label: ANALYTICS_SOURCE_LABELS[row.source],
      pageViews: row.views,
    })),
    ...data.markets.map((row) => ({
      section: "Country context",
      label: marketLabel(row.market),
      pageViews: row.views,
      retainedApplications: row.applications,
    })),
  ];
  downloadCsv(
    `onlytop-analytics-${days}d-${data.to.slice(0, 10)}.csv`,
    rowsToCsv(
      ["Section", "Label", "Page views", "Applications and requests retained"],
      rows,
      ["section", "label", "pageViews", "retainedApplications"],
    ),
  );
}

export default function AnalyticsPanel({
  market,
  onAccessProblem,
}: {
  market?: string;
  onAccessProblem?: (error: unknown) => boolean;
}) {
  const [days, setDays] = useState(7);
  const selectedMarket = market ?? "";
  const [data, setData] = useState<AgencyAnalyticsData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setData(null);
    const chosenMarket = MARKET_IDS.find((id) => id === selectedMarket);
    void getAgencyAnalytics(
      {
        days,
        ...(chosenMarket ? { market: chosenMarket } : {}),
      } as AnalyticsFilters,
      controller.signal,
    )
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch((failure) => {
        if (
          isAborted(failure) ||
          controller.signal.aborted ||
          onAccessProblem?.(failure)
        )
          return;
        setError("Analytics could not be loaded. Please try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [days, selectedMarket, refresh, onAccessProblem]);

  return (
    <section className="space-y-5" aria-label="Website analytics">
      <PageHeader
        title="Analytics"
        description="Public traffic, full applications and conversation requests by period and market."
      />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap items-end gap-3">
          <div
            role="group"
            aria-label="Analytics period"
            className="flex flex-wrap gap-2"
          >
            {[7, 30, 90].map((period) => (
              <button
                key={period}
                type="button"
                className={`btn ${days === period ? "btn-primary" : "btn-secondary"}`}
                aria-pressed={days === period}
                onClick={() => setDays(period)}
              >
                {period} days
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setRefresh((value) => value + 1)}
            disabled={loading}
          >
            <RefreshCw size={16} aria-hidden /> Refresh
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={!data || loading}
            onClick={() => data && exportData(data, days)}
          >
            <Download size={16} aria-hidden /> CSV
          </button>
        </div>
      </div>
      {loading && (
        <p role="status" className="copy">
          Loading analytics…
        </p>
      )}
      {error && (
        <div role="alert" className="card-base p-5">
          <p>{error}</p>
          <button
            className="btn btn-secondary mt-3"
            type="button"
            onClick={() => setRefresh((value) => value + 1)}
          >
            Try again
          </button>
        </div>
      )}
      {data && (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <Card>
              <div className="p-5">
                <p className="caption">Public page views</p>
                <p className="mt-2 text-3xl font-semibold tabular-nums">
                  {number(data.pageViews)}
                </p>
                <p className="caption mt-2">
                  {date(data.from)} – {date(data.to)} · UTC
                </p>
              </div>
            </Card>
            <Card>
              <div className="p-5">
                <p className="caption">Applications and requests retained</p>
                <p className="mt-2 text-3xl font-semibold tabular-nums">
                  {number(data.applications)}
                </p>
                <p className="caption mt-2">
                  Includes conversation requests and full applications submitted
                  during this period. Records expire after 30 days or earlier
                  upon withdrawal.
                </p>
              </div>
            </Card>
          </div>
          {!data.trafficStartedAt && (
            <p className="copy">
              No traffic is available for this selection yet. The chart fills as
              public pages are viewed after analytics is enabled.
            </p>
          )}
          {data.trafficStartedAt && (
            <p className="caption">
              Available traffic history starts {date(data.trafficStartedAt)}.
              Earlier traffic is unavailable.
            </p>
          )}
          <Card>
            <SectionHeader
              title="Page views over time"
              meta="Daily totals · UTC"
            />
            <div className="p-4 sm:p-5">
              <div
                className="h-64"
                role="img"
                aria-label={`${number(data.pageViews)} page views over ${days} days. Exact daily totals are in the table below.`}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={data.series.map((row) => ({
                      ...row,
                      views: hasTrafficHistory(data, row.day)
                        ? row.views
                        : null,
                    }))}
                    margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid vertical={false} stroke="var(--border)" />
                    <XAxis
                      dataKey="day"
                      tickFormatter={date}
                      tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                      minTickGap={28}
                    />
                    <YAxis
                      allowDecimals={false}
                      tickFormatter={number}
                      tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                      width={45}
                    />
                    <Tooltip
                      labelFormatter={(value) => date(String(value))}
                      contentStyle={{
                        background: "var(--background)",
                        borderColor: "var(--border)",
                        borderRadius: 8,
                      }}
                    />
                    <Area
                      type="linear"
                      dataKey="views"
                      name="Page views"
                      stroke="var(--primary)"
                      fill="var(--primary)"
                      fillOpacity={0.14}
                      dot={{ r: 3, strokeWidth: 1 }}
                      activeDot={{ r: 5 }}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer py-2">
                  View daily data
                </summary>
                <div className="max-h-72 overflow-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr>
                        <th className="py-2">Date (UTC)</th>
                        <th>Page views</th>
                        <th>Retained requests and applications</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.series.map((row) => (
                        <tr key={row.day} className="border-t border-border">
                          <td className="py-2">{row.day}</td>
                          <td>
                            {hasTrafficHistory(data, row.day)
                              ? number(row.views)
                              : "Unavailable"}
                          </td>
                          <td>{number(row.applications)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </div>
          </Card>
          <div className="grid gap-4 lg:grid-cols-2">
            <Breakdown
              title="Top pages"
              rows={data.pages.map((row) => ({
                label: analyticsPageLabel(row.page),
                count: row.views,
              }))}
            />
            <Breakdown
              title="Referral sources"
              rows={data.sources.map((row) => ({
                label: ANALYTICS_SOURCE_LABELS[row.source],
                count: row.views,
              }))}
            />
          </div>
          <Breakdown
            title="Country context"
            rows={data.markets.map((row) => ({
              label: marketLabel(row.market),
              count: row.views,
            }))}
          />
          <p className="caption">
            Counts describe page views, not unique people. No cookies or browser
            identifiers are used. Blockers, privacy signals and filtered bots
            can reduce counts. Country means the agency page or chosen
            application context, not a visitor’s location. Referral sources are
            broad categories; full referrer URLs and search terms are never
            stored.
          </p>
        </>
      )}
    </section>
  );
}

function Breakdown({
  title,
  rows,
}: {
  title: string;
  rows: Array<{ label: string; count: number }>;
}) {
  return (
    <Card>
      <SectionHeader title={title} meta="Page views" />
      <div className="p-4 sm:p-5">
        {!rows.length ? (
          <p className="caption">No page views in this period.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="sr-only">
              <tr>
                <th>{title}</th>
                <th>Page views</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.label}
                  className="border-b border-border last:border-b-0"
                >
                  <th scope="row" className="py-3 pr-4 font-normal">
                    {row.label}
                  </th>
                  <td className="text-right tabular-nums">
                    {number(row.count)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Card>
  );
}
