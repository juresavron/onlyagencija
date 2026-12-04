import { describe, it, expect } from "vitest";
import { windowArgs, creatorArg } from "./analytics";

const FROM = new Date("2026-08-01T00:00:00.000Z");
const TO = new Date("2026-08-08T00:00:00.000Z");

/**
 * These two builders exist so nine RPC wrappers stop spelling the same
 * arguments out by hand. The tests are about the DEFAULTS, which are the part
 * that fails silently.
 */
describe("windowArgs", () => {
  it("excludes preview traffic unless asked otherwise", () => {
    // The whole reason this is one function. Preview hits are the operator's
    // own visits; folding them into a metric does not error, does not warn and
    // does not look wrong — it just inflates a number they read as real
    // visitors. Nine hand-written `?? true`s were nine chances to miss it.
    expect(windowArgs({ from: FROM, to: TO })._hide_preview).toBe(true);
    expect(
      windowArgs({ from: FROM, to: TO, hidePreview: false })._hide_preview,
    ).toBe(false);
  });

  it("treats an absent site as all sites rather than dropping the argument", () => {
    // null means "network-wide" to the RPC. Omitting the key entirely would
    // make PostgREST fall back to ITS default, which is not ours to assume.
    expect(windowArgs({ from: FROM, to: TO })).toHaveProperty("_site_id", null);
    expect(windowArgs({ from: FROM, to: TO, siteId: "rs" })._site_id).toBe(
      "rs",
    );
  });

  it("sends the window as ISO strings", () => {
    const a = windowArgs({ from: FROM, to: TO });
    expect(a._from).toBe("2026-08-01T00:00:00.000Z");
    expect(a._to).toBe("2026-08-08T00:00:00.000Z");
  });

  it("carries no creator key, so it is safe on the RPCs without that argument", () => {
    // page_summary, page_breakdown and top_creators have no creator dimension,
    // and PostgREST rejects a call passing an argument the function does not
    // declare — it does not ignore it. Keeping _creator_id out of the shared
    // builder is what lets all nine share it.
    expect(windowArgs({ from: FROM, to: TO })).not.toHaveProperty(
      "_creator_id",
    );
  });
});

describe("creatorArg", () => {
  it("defaults to null, meaning every creator", () => {
    expect(creatorArg({})).toEqual({ _creator_id: null });
    expect(creatorArg({ creatorId: "abc" })).toEqual({ _creator_id: "abc" });
  });
});
