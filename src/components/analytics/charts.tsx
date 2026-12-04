import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { fmtNum, type LinkSlice } from "@/lib/analytics";
import { Card, SectionHeader, EmptyState, LegendDot } from "./primitives";

export type TrafficPoint = { label: string; views: number; clicks: number };

const CLICKS_STROKE =
  "color-mix(in oklab, var(--primary) 35%, var(--muted-foreground))";

export function TrafficAreaChart({ series }: { series: TrafficPoint[] }) {
  const totalViews = series.reduce((s, p) => s + p.views, 0);
  const totalClicks = series.reduce((s, p) => s + p.clicks, 0);
  return (
    <div
      className="h-72"
      // role="img" flattens the SVG jungle for assistive tech; the label
      // carries the headline numbers so the chart isn't a silent block.
      role="img"
      aria-label={`Profile views and outbound clicks over time: ${fmtNum(totalViews)} views and ${fmtNum(totalClicks)} clicks across ${series.length} intervals.`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={series}
          margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
        >
          <defs>
            <linearGradient id="vGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="cGrad" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--muted-foreground)"
                stopOpacity={0.25}
              />
              <stop
                offset="100%"
                stopColor="var(--muted-foreground)"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          <CartesianGrid horizontal vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            axisLine={{ stroke: "var(--border)" }}
            tickLine={false}
            interval="preserveStartEnd"
            minTickGap={28}
          />
          <YAxis
            yAxisId="views"
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
            tickFormatter={fmtNum}
            width={32}
          />
          <YAxis
            yAxisId="clicks"
            orientation="right"
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
            tickFormatter={fmtNum}
            width={32}
          />
          <Tooltip
            cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              return (
                <div className="rounded-md border border-border bg-background px-3 py-2 text-xs shadow-[var(--shadow-2)]">
                  <div className="mb-1 font-medium text-foreground">
                    {label}
                  </div>
                  {payload.map((p) => (
                    <div
                      key={p.dataKey as string}
                      className="flex items-center justify-between gap-6"
                    >
                      <span className="text-muted-foreground">{p.name}</span>
                      <span className="font-medium tabular-nums text-foreground">
                        {fmtNum(Number(p.value))}
                      </span>
                    </div>
                  ))}
                </div>
              );
            }}
          />
          <Area
            yAxisId="views"
            type="monotone"
            dataKey="views"
            name="Profile views"
            stroke="var(--primary)"
            strokeWidth={2}
            fill="url(#vGrad)"
          />
          <Area
            yAxisId="clicks"
            type="monotone"
            dataKey="clicks"
            name="Outbound clicks"
            stroke={CLICKS_STROKE}
            strokeWidth={2}
            fill="url(#cGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

/**
 * The engagement timeseries card. Creator events only by design:
 * analytics_timeseries buckets creator_events, and no RPC provides bucketed
 * page views — so rather than faking a site-traffic series, the card is
 * labelled for exactly what it shows.
 */
export function TrafficCard({ series }: { series: TrafficPoint[] }) {
  return (
    <Card>
      <SectionHeader
        title="Engagement over time"
        meta="creator profiles only"
        actions={
          <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
            <LegendDot color="var(--primary)" label="Profile views" />
            <LegendDot color={CLICKS_STROKE} label="Outbound clicks" />
          </div>
        }
      />
      <div className="p-4 sm:p-5">
        {series.length === 0 ? (
          <EmptyState
            title="No engagement in this period"
            hint="The chart fills in as soon as a creator profile is viewed or an outbound link is clicked."
          />
        ) : (
          <TrafficAreaChart series={series} />
        )}
      </div>
    </Card>
  );
}

export function LinkBreakdownPie({ slices }: { slices: LinkSlice[] }) {
  if (slices.every((s) => s.value === 0))
    return (
      <EmptyState
        title="No outbound clicks yet"
        hint="Counted when a visitor taps a creator's OnlyFans, Instagram, TikTok or Telegram link in this period."
      />
    );
  const summary = slices
    .filter((s) => s.value > 0)
    .map((s) => `${s.name} ${s.pct}%`)
    .join(", ");
  return (
    <>
      <div
        className="h-48"
        role="img"
        aria-label={`Outbound click share: ${summary}.`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={slices}
              dataKey="value"
              innerRadius={48}
              outerRadius={72}
              paddingAngle={2}
              stroke="none"
            >
              {slices.map((s) => (
                <Cell key={s.name} fill={s.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="mt-3 space-y-2">
        {slices.map((s) => (
          <li
            key={s.name}
            className="flex items-center justify-between text-xs"
          >
            <LegendDot color={s.color} label={s.name} />
            <span className="tabular-nums text-muted-foreground">
              {fmtNum(s.value)} <span className="ml-1">· {s.pct}%</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
