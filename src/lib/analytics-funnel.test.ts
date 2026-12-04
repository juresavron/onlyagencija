import { describe, it, expect } from "vitest";
import { buildFunnel } from "./analytics-funnel";
import type { KpiAgg, PageSummary } from "./analytics";

const pages = (pageViews: number, visitors = 0): PageSummary => ({
  pageViews,
  visitors,
  homeViews: 0,
  homeVisitors: 0,
});
const eng = (views: number, clicks: number): KpiAgg => ({
  views,
  clicks,
  unique: 0,
  of: 0,
  ig: 0,
  tt: 0,
});

const byKey = (f: ReturnType<typeof buildFunnel>) =>
  Object.fromEntries(f.stages.map((s) => [s.key, s]));

describe("buildFunnel", () => {
  it("reads the three stages as one journey", () => {
    const f = buildFunnel(pages(10000), eng(2000, 250));
    expect(f.computable).toBe(true);
    const s = byKey(f);
    expect(s.arrivals.shareOfTop).toBe(100);
    expect(s.profiles.shareOfTop).toBe(20);
    expect(s.clicks.shareOfTop).toBe(2.5);
  });

  it("reports each step's conversion from the one above it", () => {
    // The division the operator was doing in their head across two bands.
    const s = byKey(buildFunnel(pages(10000), eng(2000, 250)));
    expect(s.arrivals.fromPrev).toBeNull();
    expect(s.profiles.fromPrev).toBe(20); // 2000 of 10000 arrivals
    expect(s.clicks.fromPrev).toBe(12.5); // 250 of 2000 profile views
  });

  it("keeps one decimal rather than rounding a small rate to zero", () => {
    // 0.4% and 0% are different answers; a directory converting at half a
    // percent must not read as converting at none.
    const s = byKey(buildFunnel(pages(100000), eng(400, 0)));
    expect(s.profiles.fromPrev).toBe(0.4);
  });

  it("refuses to draw a funnel with more profile views than page views", () => {
    // Site-wide page tracking postdates creator tracking, so an early range has
    // profile views with nothing to contain them. That is not a 300% funnel.
    const f = buildFunnel(pages(500), eng(1500, 100));
    expect(f.computable).toBe(false);
    expect(f.reason).toMatch(/newer than creator tracking/);
  });

  it("refuses when there is no page data at all but creator data exists", () => {
    const f = buildFunnel(pages(0), eng(1500, 100));
    expect(f.computable).toBe(false);
    expect(f.reason).toMatch(/No page-view data/);
  });

  it("is computable for a genuinely empty range", () => {
    // Nothing happened. That is a real, drawable answer — not an error state.
    const f = buildFunnel(pages(0), eng(0, 0));
    expect(f.computable).toBe(true);
    expect(f.stages.every((s) => s.value === 0)).toBe(true);
  });

  it("leaves a conversion unanswerable rather than calling it 0%", () => {
    // No profile views means the click-through rate has no denominator. "0%"
    // would read as "nobody clicked", which is a different claim from "there
    // was nothing to click".
    const s = byKey(buildFunnel(pages(100), eng(0, 0)));
    expect(s.clicks.fromPrev).toBeNull();
  });

  it("allows profile views to equal page views", () => {
    // Every visit was a profile visit. Unusual, but not impossible and not a
    // tracking fault — it must still draw.
    expect(buildFunnel(pages(50), eng(50, 5)).computable).toBe(true);
  });
});
