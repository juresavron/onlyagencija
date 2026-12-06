import { describe, expect, it } from "vitest";
import { agencyMarkets } from "../markets";
import {
  demoBackHref,
  demoContextHref,
  inferDemoContext,
  inferDemoMarket,
} from "./demo-context";

const globalHost = "onlytop-agency.worldfans.workers.dev";

describe("demo enquiry navigation context", () => {
  it.each(agencyMarkets)(
    "keeps $label and the selected service through apply and back",
    (market) => {
      const context = inferDemoContext(
        `?market=${market.id}&service=content&email=private@example.invalid&utm_source=test`,
        globalHost,
      );
      const apply = demoContextHref("/demo/apply", context);
      expect(apply).toBe(`/demo/apply?market=${market.id}&service=content`);
      const applicationContext = inferDemoContext(
        apply.split("?")[1],
        globalHost,
      );
      expect(demoBackHref(applicationContext)).toBe(
        `/demo?market=${market.id}&service=content`,
      );
    },
  );

  it("retains service while the market is inferred from a country source page", () => {
    const demo = inferDemoContext(
      "?service=content&name=Private+Person",
      "agency.test",
      "https://agency.test/markets/greece?email=private@example.invalid",
    );
    expect(demo).toEqual({ market: "greece", service: "content" });
    const applyHref = demoContextHref("/demo/apply", demo, "operations");
    expect(applyHref).toBe("/demo/apply?market=greece&service=operations");
    const application = inferDemoContext(
      applyHref.split("?")[1],
      "agency.test",
    );
    expect(demoBackHref(application)).toBe(
      "/demo?market=greece&service=operations",
    );
  });

  it.each(agencyMarkets.filter((market) => market.directoryDomain))(
    "carries the known $label domain into enquiry links without a selector",
    (market) => {
      const context = inferDemoContext(
        "?service=strategy",
        `WWW.${market.directoryDomain?.toUpperCase()}.`,
      );
      expect(context).toEqual({ market: market.id, service: "strategy" });
      expect(demoContextHref("/demo/apply", context)).toBe(
        `/demo/apply?market=${market.id}&service=strategy`,
      );
    },
  );

  it("keeps direct global visits unknown while preserving a valid service", () => {
    expect(inferDemoContext("", globalHost)).toEqual({});
    expect(inferDemoContext("?service=content", globalHost)).toEqual({
      service: "content",
    });
    expect(
      demoContextHref(
        "/demo/apply",
        inferDemoContext("?service=content", globalHost),
      ),
    ).toBe("/demo/apply?service=content");
    expect(inferDemoMarket("", globalHost)).toBeUndefined();
  });

  it("does not invent a UK country domain or accept Germany", () => {
    expect(inferDemoContext("", "onlytopuk.eu")).toEqual({});
    expect(
      inferDemoContext("?market=germany&service=unknown", globalHost),
    ).toEqual({});
    expect(
      demoContextHref("/demo/apply", "?market=germany&service=unknown"),
    ).toBe("/demo/apply");
  });

  it("prefers current explicit context over host and referrer context", () => {
    expect(
      inferDemoContext(
        "?market=spain&service=content",
        "onlytopagencyromania.com",
        "https://onlytopagencyellada.com/demo?service=operations",
      ),
    ).toEqual({ market: "spain", service: "content" });
  });

  it("uses the current country host before a referring country", () => {
    expect(
      inferDemoContext(
        "",
        "onlytopagencyromania.com",
        "https://onlytopagencyellada.com/markets/greece?service=operations",
      ),
    ).toEqual({ market: "romania", service: "operations" });
  });

  it("recognizes trusted country and demo referrers, including www aliases", () => {
    expect(
      inferDemoContext(
        "",
        "www.agency.test",
        "https://agency.test/directory/romania?service=content",
      ),
    ).toEqual({ market: "romania", service: "content" });
    expect(
      inferDemoContext(
        "",
        "agency.test",
        "https://agency.test/demo?market=ukraine&service=operations",
      ),
    ).toEqual({ market: "ukraine", service: "operations" });
    expect(
      inferDemoContext(
        "",
        globalHost,
        "https://www.onlytopagencyargentina.com/demo?service=strategy",
      ),
    ).toEqual({ market: "argentina", service: "strategy" });
  });

  it("uses a source country page/domain ahead of a conflicting source query", () => {
    expect(
      inferDemoContext(
        "",
        "agency.test",
        "https://agency.test/markets/greece?market=spain&service=content",
      ),
    ).toEqual({ market: "greece", service: "content" });
    expect(
      inferDemoContext(
        "",
        globalHost,
        "https://onlytopagencyromania.com/markets/greece?market=spain&service=content",
      ),
    ).toEqual({ market: "romania", service: "content" });
  });

  it.each([
    "https://unrelated.test/markets/greece?service=content",
    "https://onlytopagencyargentina.com.unrelated.test/demo?market=spain&service=content",
    "ftp://agency.test/markets/greece?service=content",
    "javascript:alert(1)",
    "not-a-url",
    "",
  ])("ignores unrelated or malformed source %s", (source) => {
    expect(inferDemoContext("", "agency.test", source)).toEqual({});
  });

  it("never copies applicant data or tracking into navigation", () => {
    const search =
      "?market=spain&service=content&name=Private&email=private@example.invalid&profile=https://example.test/private&goals=private&returnTo=https://unrelated.test&utm_source=private";
    expect(demoContextHref("/demo", search)).toBe(
      "/demo?market=spain&service=content",
    );
    expect(
      demoContextHref(
        "/demo/apply",
        inferDemoContext(
          "",
          "agency.test",
          `https://agency.test/demo${search}`,
        ),
      ),
    ).toBe("/demo/apply?market=spain&service=content");
  });

  it("validates typed context and service overrides as strictly as query data", () => {
    expect(
      demoContextHref("/demo/apply", { market: "germany", service: "unknown" }),
    ).toBe("/demo/apply");
    expect(
      demoContextHref(
        "/demo/apply",
        { market: "spain", service: "content" },
        "operations",
      ),
    ).toBe("/demo/apply?market=spain&service=operations");
    expect(
      demoContextHref(
        "/demo/apply",
        "?market=spain&service=content",
        "unknown",
      ),
    ).toBe("/demo/apply?market=spain");
  });

  it("sanitizes a custom demo return link and retains omitted inferred context", () => {
    const context = { market: "greece", service: "operations" };
    expect(demoBackHref(context, "/demo?email=private@example.invalid")).toBe(
      "/demo?market=greece&service=operations",
    );
    expect(
      demoBackHref(
        context,
        "/demo?market=portugal&service=content&name=Private#notes",
      ),
    ).toBe("/demo?market=portugal&service=content");
  });

  it.each([
    "https://unrelated.test/demo?market=spain",
    "//unrelated.test/demo?market=spain",
    "/demo/apply?market=spain",
    "javascript:alert(1)",
  ])("keeps back navigation within the demo for %s", (requested) => {
    expect(
      demoBackHref({ market: "greece", service: "content" }, requested),
    ).toBe("/demo?market=greece&service=content");
  });
});
