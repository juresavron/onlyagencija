import { describe, it, expect, vi } from "vitest";

// analytics.ts pulls in the supabase client for its RPC wrappers, whose module
// scope touches localStorage — absent under node. Only pure helpers are under
// test here, so stub the client out before the import graph loads it.
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

import { resolveAnalyticsTab } from "./analytics-search";
import { pulseWindows, resolveRange, previousRange } from "./analytics";

type TabSearch = Parameters<typeof resolveAnalyticsTab>[0];

// Base search with no feed state; individual cases override one field.
const base: TabSearch = {
  tab: undefined,
  view: "time",
  visitor: undefined,
  et: [],
  src: [],
  lt: [],
  p: 1,
};

describe("resolveAnalyticsTab (deep-link back-compat)", () => {
  it("defaults to overview when the URL carries no view state", () => {
    expect(resolveAnalyticsTab({ ...base })).toBe("overview");
  });

  it("honours an explicit tab over any feed state", () => {
    expect(resolveAnalyticsTab({ ...base, tab: "pages", visitor: "abc" })).toBe(
      "pages",
    );
  });

  // Links minted before the view split carried feed filters but no tab —
  // each of these must land on the live view, not strand its filters
  // behind Overview.
  it.each([
    ["visitor focus", { visitor: "abc123" }],
    ["event-type filter", { et: ["click" as const] }],
    ["source filter", { src: ["social" as const] }],
    ["link-type filter", { lt: ["onlyfans" as const] }],
    ["deep page", { p: 3 }],
    ["sessions mode", { view: "sessions" as const }],
  ])("infers live for a pre-tab link with %s", (_label, patch) => {
    expect(resolveAnalyticsTab({ ...base, ...patch })).toBe("live");
  });
});

describe("pulseWindows", () => {
  it("compares today-so-far with yesterday up to the same time", () => {
    const now = new Date(2026, 6, 26, 15, 30, 0);
    const { today, yesterday } = pulseWindows(now);
    expect(today.from.getHours()).toBe(0);
    expect(today.from.getDate()).toBe(26);
    expect(today.to.getTime()).toBe(now.getTime());
    // Yesterday's window ends 24h before "now", not at end of day — a full
    // previous day would read as a collapse until the evening.
    expect(yesterday.to.getTime()).toBe(now.getTime() - 24 * 3_600_000);
    expect(yesterday.from.getTime()).toBe(today.from.getTime() - 86_400_000);
  });
});

describe("range plumbing still round-trips", () => {
  it("custom from/to beats the preset and previousRange mirrors the span", () => {
    const r = resolveRange({ r: "7d", from: "2026-07-01", to: "2026-07-10" });
    expect(r.key).toBe("custom");
    const prev = previousRange(r);
    expect(prev.to.getTime()).toBe(r.from.getTime());
    expect(r.to.getTime() - r.from.getTime()).toBe(
      prev.to.getTime() - prev.from.getTime(),
    );
  });
});
