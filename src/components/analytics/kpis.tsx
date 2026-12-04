import type { ReactNode } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Eye,
  Home,
  Layers,
  LayoutDashboard,
  MousePointerClick,
  Users,
} from "lucide-react";
import {
  deltaMeaningful,
  pctDelta,
  type KpiAgg,
  type PageSummary,
} from "@/lib/analytics";
import { StatCard } from "@/components/admin/StatCard";

/** Whole-number formatting for the operator's locale (English, en-GB). */
export function fmtEn(n: number): string {
  return Math.round(n).toLocaleString("en-GB");
}

/** Quiet period-over-period trend line for a StatCard. Suppressed when the
 *  prior sample is too small to be meaningful (avoids misleading ±%). */
export function deltaHint(
  value: number,
  prev: number,
  denom: number,
): ReactNode {
  if (!deltaMeaningful(denom) || (prev === 0 && value === 0)) return undefined;
  const d = pctDelta(value, prev);
  if (d.dir === "flat") return <span className="text-muted-foreground">—</span>;
  const up = d.dir === "up";
  const Arrow = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={`inline-flex items-center gap-0.5 ${up ? "text-[var(--success)]" : "text-[var(--destructive)]"}`}
      title="vs previous period"
    >
      <Arrow className="h-3 w-3" aria-hidden />
      <span className="sr-only">
        {up ? "up" : "down"} versus previous period
      </span>
      {d.pct}%
    </span>
  );
}

/** Site-wide traffic KPIs, sourced from page_events. */
export function SiteKpiRow({
  cur,
  prev,
}: {
  cur: PageSummary;
  prev: PageSummary;
}) {
  // Share of all page views that were the homepage. A directory whose homepage
  // dominates is being browsed from the front door; one where it barely
  // registers is being entered sideways from search, which is the healthier
  // shape for SEO and worth being able to see at a glance.
  const homeShare =
    cur.pageViews > 0 ? (cur.homeViews / cur.pageViews) * 100 : 0;
  // Pages per visitor — depth of visit. Only meaningful with visitors.
  const perVisitor = cur.visitors > 0 ? cur.pageViews / cur.visitors : 0;
  const perVisitorPrev = prev.visitors > 0 ? prev.pageViews / prev.visitors : 0;

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <StatCard
        icon={Users}
        label="Website visitors"
        value={fmtEn(cur.visitors)}
        hint={deltaHint(cur.visitors, prev.visitors, prev.visitors)}
        tone="success"
      />
      <StatCard
        icon={LayoutDashboard}
        label="Page views"
        value={fmtEn(cur.pageViews)}
        hint={deltaHint(cur.pageViews, prev.pageViews, prev.pageViews)}
        tone="primary"
      />
      <StatCard
        icon={Home}
        label="Homepage views"
        value={fmtEn(cur.homeViews)}
        hint={deltaHint(cur.homeViews, prev.homeViews, prev.homeViews)}
        tone="warning"
      />
      <StatCard
        icon={Layers}
        label="Pages / visitor"
        value={perVisitor.toFixed(1)}
        hint={
          deltaHint(perVisitor, perVisitorPrev, prev.visitors) ?? (
            <span className="text-muted-foreground tabular-nums">
              {homeShare.toFixed(0)}% home
            </span>
          )
        }
        tone="muted"
      />
    </div>
  );
}

/**
 * Creator-engagement KPIs, sourced from creator_events. On the global
 * dashboard the labels carry the "profile" qualifier so these never read as
 * site totals next to the SiteKpiRow band; the creator detail page is
 * single-creator context where the short labels are unambiguous.
 */
export function EngagementKpiRow({
  cur,
  prev,
  creatorScoped = false,
}: {
  cur: KpiAgg;
  prev: KpiAgg;
  creatorScoped?: boolean;
}) {
  const ctr = cur.views > 0 ? (cur.clicks / cur.views) * 100 : 0;
  const ctrPrev = prev.views > 0 ? (prev.clicks / prev.views) * 100 : 0;
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <StatCard
        icon={Eye}
        label={creatorScoped ? "Views" : "Profile views"}
        value={fmtEn(cur.views)}
        hint={deltaHint(cur.views, prev.views, prev.views)}
        tone="primary"
      />
      <StatCard
        icon={Users}
        label={creatorScoped ? "Visitors" : "Profile visitors"}
        value={fmtEn(cur.unique)}
        hint={deltaHint(cur.unique, prev.unique, prev.unique)}
        tone="success"
      />
      <StatCard
        icon={MousePointerClick}
        label="Outbound clicks"
        value={fmtEn(cur.clicks)}
        hint={deltaHint(cur.clicks, prev.clicks, prev.views)}
        tone="warning"
      />
      <StatCard
        icon={Activity}
        label="CTR"
        value={`${ctr.toFixed(1)}%`}
        hint={deltaHint(ctr, ctrPrev, prev.views)}
        tone="muted"
      />
    </div>
  );
}
