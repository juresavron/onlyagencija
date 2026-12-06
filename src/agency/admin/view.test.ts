import { describe, expect, it } from "vitest";
import {
  adminMarketForSection,
  adminViewHref,
  parseActivationLink,
  readAdminView,
} from "./view";

describe("private admin application context", () => {
  it("preserves international application filters in shareable private views", () => {
    const view = readAdminView("?market=global&status=reviewing&page=2");
    expect(view).toEqual({ market: "global", status: "reviewing", page: 2 });
    expect(
      readAdminView(
        new URL(adminViewHref(view), "https://example.invalid").search,
      ),
    ).toEqual(view);
    expect(adminMarketForSection("applications", "global")).toBe("global");
    expect(readAdminView("?market=unknown")).toEqual({ page: 1 });
  });

  it("drops the international intake filter when entering analytics or blogs", () => {
    expect(adminMarketForSection("content", "global")).toBeUndefined();
    expect(adminMarketForSection("analytics", "global")).toBeUndefined();
    expect(adminMarketForSection("content", "spain")).toBe("spain");
    expect(adminMarketForSection("analytics", "spain")).toBe("spain");
    expect(readAdminView("?section=content&market=global")).toEqual({
      page: 1,
    });
    expect(readAdminView("?section=analytics&market=global")).toEqual({
      page: 1,
    });
    expect(
      parseActivationLink(
        "https://example.invalid/agency-admin?section=content&market=global",
      ),
    ).toMatchObject({
      kind: "none",
      cleanHref: "/agency-admin?section=content",
    });
    expect(
      parseActivationLink(
        "https://example.invalid/agency-admin?section=analytics&market=global",
      ),
    ).toMatchObject({
      kind: "none",
      cleanHref: "/agency-admin?section=analytics",
    });
  });
});
