import type { KpiAgg, PageSummary } from "./analytics";

/**
 * The one question the overview exists to answer: of the people who arrived,
 * how many reached a creator, and how many clicked through to her?
 *
 * The dashboard used to answer it with eight equally-weighted stat tiles in two
 * bands, deliberately kept apart as "different populations". They are not
 * different populations — they are three stages of one journey, and every
 * visitor was silently doing the division in their head. This does it once.
 *
 * WHY THE STAGES NEST. usePageViewTracking emits page_type "creator" for the
 * profile route, so a profile visit produces a page_events row AND the richer
 * creator_events "view" row. analytics_page_summary counts page_events with no
 * type filter. Page views therefore CONTAIN profile views, and profile views
 * contain the ones that clicked out — which is what makes this a funnel rather
 * than three unrelated numbers stacked up.
 */

export type FunnelStage = {
  key: "arrivals" | "profiles" | "clicks";
  label: string;
  /** What the stage counts, for the operator who has not memorised the schema. */
  meta: string;
  value: number;
  /** Share of the FIRST stage, 0–100. The bar length. */
  shareOfTop: number;
  /**
   * Conversion from the previous stage, 0–100; null on the first stage and
   * whenever the previous stage is empty (0/0 is not 0%, it is unanswerable).
   */
  fromPrev: number | null;
};

export type Funnel = {
  stages: FunnelStage[];
  /**
   * False when the numbers cannot honestly be read as a funnel. The bars are
   * suppressed and the reason shown, rather than rendering a shape that lies.
   */
  computable: boolean;
  reason?: string;
};

const pct = (part: number, whole: number): number | null =>
  whole > 0 ? Math.round((part / whole) * 1000) / 10 : null;

export function buildFunnel(pages: PageSummary, engagement: KpiAgg): Funnel {
  const arrivals = pages.pageViews;
  const profiles = engagement.views;
  const clicks = engagement.clicks;

  const stages: FunnelStage[] = [
    {
      key: "arrivals",
      label: "Page views",
      meta: "every page, profiles included",
      value: arrivals,
      shareOfTop: 100,
      fromPrev: null,
    },
    {
      key: "profiles",
      label: "Profile views",
      meta: "reached a creator",
      value: profiles,
      shareOfTop: pct(profiles, arrivals) ?? 0,
      fromPrev: pct(profiles, arrivals),
    },
    {
      key: "clicks",
      label: "Outbound clicks",
      meta: "clicked through to a platform",
      value: clicks,
      shareOfTop: pct(clicks, arrivals) ?? 0,
      fromPrev: pct(clicks, profiles),
    },
  ];

  // Site-wide page tracking postdates creator tracking, so a range that starts
  // before its rollout has profile views with no page views to contain them.
  // That is not a 300%-converting funnel, it is a funnel that cannot be drawn —
  // and drawing it anyway is the exact "plausible wrong number" failure the rest
  // of this dashboard works to avoid.
  if (arrivals > 0 && profiles > arrivals)
    return {
      stages,
      computable: false,
      reason:
        "More profile views than page views in this range — site-wide page tracking is newer than creator tracking, so earlier ranges cannot be read as a funnel.",
    };
  if (arrivals === 0 && profiles > 0)
    return {
      stages,
      computable: false,
      reason:
        "No page-view data in this range. Creator events are still counted below; site-wide page tracking only covers later ranges.",
    };

  return { stages, computable: true };
}
