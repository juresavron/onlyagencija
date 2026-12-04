import { describe, it, expect } from "vitest";
import {
  applicationBrief,
  marketApplicationHref,
  selectedSupport,
  supportPlanHref,
} from "./support-plan";

describe("support plan to application", () => {
  it("carries selected services and stage into an editable brief", () => {
    const href = supportPlanHref(["content", "operations"], "building");
    const query = new URL(href, "https://example.invalid").searchParams;
    expect(applicationBrief(query)).toContain(
      "Building a consistent creator business",
    );
    expect(applicationBrief(query)).toContain(
      "Content planning, Operations & workflow",
    );
  });
  it("accepts a single service from a detail-page application link", () => {
    expect(
      applicationBrief(new URLSearchParams("service=community")),
    ).toContain("Audience & subscriber experience");
  });
  it("preserves both the market and service from a country service enquiry", () => {
    const href = marketApplicationHref("spain", { serviceId: "strategy" });
    const url = new URL(href, "https://example.invalid");
    expect(url.pathname).toBe("/apply");
    expect(url.hash).toBe("");
    expect(url.searchParams.get("market")).toBe("spain");
    expect(url.searchParams.get("service")).toBe("strategy");
    expect(applicationBrief(url.searchParams)).toContain("Brand & strategy");
  });
  it("distinguishes a directory listing application from an agency enquiry", () => {
    const href = marketApplicationHref("greece", { intent: "directory" });
    const query = new URL(href, "https://example.invalid").searchParams;
    expect(query.get("market")).toBe("greece");
    expect(query.get("intent")).toBe("directory");
    expect(applicationBrief(query)).toBe(
      "I'd like to be considered for a creator-directory listing.",
    );
    expect(applicationBrief(new URLSearchParams("intent=untrusted-text"))).toBe(
      "",
    );
  });
  it("keeps directory interest alongside a valid multi-service plan and stage", () => {
    const query = new URLSearchParams(
      "intent=directory&services=content,operations&stage=established",
    );
    const brief = applicationBrief(query);
    expect(brief).toContain("creator-directory listing");
    expect(brief).toContain("Developing an established presence");
    expect(brief).toContain("Content planning, Operations & workflow");
  });
  it("does not carry unknown markets or services into the application", () => {
    expect(
      marketApplicationHref("not-a-market", { serviceId: "unknown" }),
    ).toBe("/apply");
    expect(marketApplicationHref("poland", { serviceId: "unknown" })).toBe(
      "/apply?market=poland",
    );
  });
  it("ignores unknown or duplicate values rather than inventing services", () => {
    expect(
      selectedSupport(["unknown", "content", "content"]).map((item) => item.id),
    ).toEqual(["content"]);
    expect(supportPlanHref(["unknown"], "invented")).toBe("/apply");
    expect(
      applicationBrief(new URLSearchParams("service=unknown&stage=invented")),
    ).toBe("");
  });
});
