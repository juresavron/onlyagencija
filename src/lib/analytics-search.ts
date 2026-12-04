// Shared analytics route search: the base URL-search schema (used verbatim by
// the creator route and extended by the global route) plus the navigation
// wiring both routes use to push filter/paging/tab changes into the URL.
import { z } from "zod";
import { fallback } from "@tanstack/zod-adapter";
import type { RangeKey } from "@/lib/analytics";
import {
  EVENT_FILTER_KEYS,
  SOURCE_FILTER_KEYS,
  LINK_FILTER_KEYS,
  type EventFilter,
  type SourceFilter,
  type LinkFilter,
} from "@/components/analytics/events/filters";

/**
 * The dashboard's top-level views. Lives in the URL (not component state) so a
 * deep link lands on the same view the sender was looking at. The creator
 * detail route accepts the full enum but maps site-only views (pages,
 * creators) to "overview" instead of 404ing — links carried across from the
 * global dashboard keep working.
 */
export const ANALYTICS_TABS = [
  "overview",
  "acquisition",
  "pages",
  "creators",
  "live",
] as const;
export type AnalyticsTab = (typeof ANALYTICS_TABS)[number];

/** Search fields shared by every analytics dashboard route. */
export const analyticsBaseSearchSchema = z.object({
  r: fallback(z.enum(["24h", "7d", "30d", "90d"]), "7d").default("7d"),
  preview: fallback(z.boolean(), false).default(false),
  from: fallback(z.string().optional(), undefined as string | undefined),
  to: fallback(z.string().optional(), undefined as string | undefined),
  // Optional rather than defaulted: an absent tab lets resolveAnalyticsTab
  // route pre-tab deep links (feed filters minted before the view split) to
  // the live view instead of stranding their filters behind Overview.
  tab: fallback(
    z.enum(ANALYTICS_TABS).optional(),
    undefined as AnalyticsTab | undefined,
  ),
  view: fallback(z.enum(["time", "sessions"]), "time").default("time"),
  visitor: fallback(z.string().optional(), undefined as string | undefined),
  et: fallback(z.array(z.enum(EVENT_FILTER_KEYS)), []).default([]),
  src: fallback(z.array(z.enum(SOURCE_FILTER_KEYS)), []).default([]),
  lt: fallback(z.array(z.enum(LINK_FILTER_KEYS)), []).default([]),
  p: fallback(z.number().int().min(1), 1).default(1),
});

export type AnalyticsBaseSearch = z.infer<typeof analyticsBaseSearchSchema>;

/**
 * Effective tab for a search. Explicit tab wins; otherwise a URL carrying
 * feed-only state (visitor focus, event filters, deep page, sessions mode)
 * must have been minted from the event feed — honour it by landing on the
 * live view. Everything else starts at Overview. Feed interactions write
 * `tab: "live"` explicitly (see useAnalyticsSearchNav), so this inference
 * only ever fires for inbound links, never mid-session.
 */
export function resolveAnalyticsTab(
  s: Pick<
    AnalyticsBaseSearch,
    "tab" | "view" | "visitor" | "et" | "src" | "lt" | "p"
  >,
): AnalyticsTab {
  if (s.tab) return s.tab;
  const hasFeedState =
    !!s.visitor ||
    s.et.length > 0 ||
    s.src.length > 0 ||
    s.lt.length > 0 ||
    s.p > 1 ||
    s.view === "sessions";
  return hasFeedState ? "live" : "overview";
}

/** Partial patch applied on top of the current search when navigating. */
export type AnalyticsSearchPatch = {
  r?: RangeKey;
  from?: string;
  to?: string;
  tab?: AnalyticsTab;
  view?: "time" | "sessions";
  visitor?: string;
  et?: EventFilter[];
  src?: SourceFilter[];
  lt?: LinkFilter[];
  p?: number;
};

export type AnalyticsSearchNav = {
  onRangeChange: (k: RangeKey) => void;
  onCustomApply: (r: { from: string; to: string } | null) => void;
  onTabChange: (t: AnalyticsTab) => void;
  onViewModeChange: (v: "time" | "sessions") => void;
  onVisitorChange: (v: string | null) => void;
  onEventTypesChange: (v: EventFilter[]) => void;
  onSourcesChange: (v: SourceFilter[]) => void;
  onLinkTypesChange: (v: LinkFilter[]) => void;
  onPageChange: (p: number) => void;
};

/**
 * Build the toolbar + event-feed navigation handlers shared by both analytics
 * routes. `patch` receives a partial search delta and is responsible for
 * merging it onto the route's current search (`(prev) => ({ ...prev, ...patch }))`).
 */
export function useAnalyticsSearchNav(
  patch: (partial: AnalyticsSearchPatch) => void,
): AnalyticsSearchNav {
  return {
    onRangeChange: (k) => patch({ r: k, from: undefined, to: undefined }),
    onCustomApply: (rng) =>
      patch(
        rng
          ? { from: rng.from, to: rng.to }
          : { from: undefined, to: undefined },
      ),
    onTabChange: (t) => patch({ tab: t }),
    // Feed handlers pin tab: "live" — they only fire from the feed, and
    // pinning keeps a user whose tab was inferred (old-style link) on the
    // live view when they clear the very filters the inference keyed on.
    onViewModeChange: (v) => patch({ view: v, tab: "live" }),
    onVisitorChange: (v) =>
      patch({ visitor: v ?? undefined, p: 1, tab: "live" }),
    onEventTypesChange: (v) => patch({ et: v, p: 1, tab: "live" }),
    onSourcesChange: (v) => patch({ src: v, p: 1, tab: "live" }),
    onLinkTypesChange: (v) => patch({ lt: v, p: 1, tab: "live" }),
    onPageChange: (np) => patch({ p: np, tab: "live" }),
  };
}
