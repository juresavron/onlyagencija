import { describe, it, expect, vi, beforeEach } from "vitest";

/**
 * Every analytics RPC must be invoked as a METHOD on the supabase client.
 *
 * supabase-js's rpc() reads this.headers and this.rest, so lifting it out of the
 * client first — `const rpc = supabase.rpc; rpc(...)` — detaches the receiver
 * and throws on every request. That shipped once, and nothing caught it:
 *
 *   - it typechecks, because the cast that makes the signature usable also
 *     erases the receiver requirement;
 *   - every other unit test passes, because they exercise the argument builders
 *     (windowArgs/creatorArg) and never the call itself;
 *   - the deploy's smoke test only loads public pages, and this is admin-only.
 *
 * The first thing to notice was the operator, looking at an analytics dashboard
 * that said "Loading failed" on every card. So the receiver is pinned here: the
 * mock's rpc asserts on its own `this`, which fails loudly the moment the call
 * is detached again.
 */

const state = vi.hoisted(() => ({
  calls: [] as Array<{ fn: string; args: Record<string, unknown> }>,
  boundCorrectly: [] as boolean[],
  rows: [] as unknown[],
  error: null as unknown,
}));

vi.mock("@/integrations/supabase/client", () => {
  const client = {
    __isTheClient: true,
    rpc(this: unknown, fn: string, args: Record<string, unknown>) {
      state.calls.push({ fn, args });
      state.boundCorrectly.push(
        (this as { __isTheClient?: boolean } | undefined)?.__isTheClient ===
          true,
      );
      return Promise.resolve({ data: state.rows, error: state.error });
    },
  };
  return { supabase: client };
});

const {
  fetchSummary,
  fetchPageSummary,
  fetchCountries,
  fetchSources,
  fetchTimeseries,
  fetchTopCreators,
  fetchLinkBreakdown,
  fetchPageBreakdown,
} = await import("./analytics");

const RANGE = {
  from: new Date("2026-08-01T00:00:00Z"),
  to: new Date("2026-08-08T00:00:00Z"),
};

beforeEach(() => {
  state.calls.length = 0;
  state.boundCorrectly.length = 0;
  state.rows = [];
  state.error = null;
});

describe("analytics RPC binding", () => {
  const fetchers: Array<[string, () => Promise<unknown>]> = [
    ["fetchSummary", () => fetchSummary(RANGE)],
    ["fetchPageSummary", () => fetchPageSummary(RANGE)],
    ["fetchCountries", () => fetchCountries(RANGE)],
    ["fetchSources", () => fetchSources(RANGE)],
    ["fetchPageBreakdown", () => fetchPageBreakdown(RANGE)],
    ["fetchLinkBreakdown", () => fetchLinkBreakdown(RANGE)],
    ["fetchTopCreators", () => fetchTopCreators(RANGE)],
    [
      "fetchTimeseries",
      () => fetchTimeseries({ ...RANGE, granularity: "day" }),
    ],
  ];

  it.each(fetchers)(
    "%s calls rpc with the client as receiver",
    async (_n, run) => {
      await run();
      expect(state.calls.length).toBeGreaterThan(0);
      expect(
        state.boundCorrectly.every(Boolean),
        "rpc() was called detached from the supabase client — it reads this.headers/this.rest and will throw at runtime",
      ).toBe(true);
    },
  );

  it("passes no _creator_id to the RPCs that do not declare one", async () => {
    // PostgREST rejects an argument the function does not declare rather than
    // ignoring it, so this is a runtime failure, not a harmless extra.
    for (const run of [
      () => fetchPageSummary(RANGE),
      () => fetchPageBreakdown(RANGE),
      () => fetchTopCreators(RANGE),
    ]) {
      state.calls.length = 0;
      await run();
      expect(state.calls[0].args).not.toHaveProperty("_creator_id");
    }
  });

  it("surfaces an RPC error instead of returning empty rows", async () => {
    // A swallowed error renders as a confident all-zero dashboard.
    state.error = new Error("boom");
    await expect(fetchSummary(RANGE)).rejects.toThrow("boom");
  });
});
