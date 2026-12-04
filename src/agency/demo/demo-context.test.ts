import { describe, expect, it } from "vitest";
import { demoContextHref, inferDemoMarket } from "./demo-context";

describe("demo enquiry page context", () => {
  it("keeps supported context between the country page, enquiry and back link", () => {
    const href = demoContextHref(
      "/demo/apply",
      "?market=spain&email=private@example.com&utm_source=test",
      "content",
    );
    expect(href).toBe("/demo/apply?market=spain&service=content");
    expect(demoContextHref("/demo", href.split("?")[1])).toBe(
      "/demo?market=spain&service=content",
    );
  });
  it("does not invent a country for the global page or accept unsupported values", () => {
    expect(
      demoContextHref("/demo/apply", "?market=germany&service=unknown"),
    ).toBe("/demo/apply");
    expect(
      inferDemoMarket("", "onlytop-agency.worldfans.workers.dev"),
    ).toBeUndefined();
  });
  it("recognises the country domain and an explicit page context", () => {
    expect(inferDemoMarket("", "www.onlytopportugal.eu")?.id).toBe("portugal");
    expect(
      inferDemoMarket("?market=spain", "onlytop-agency.worldfans.workers.dev")
        ?.id,
    ).toBe("spain");
  });
  it("uses a known source page without treating an unrelated referrer as context", () => {
    expect(
      inferDemoMarket("", "agency.test", "https://agency.test/markets/greece")
        ?.id,
    ).toBe("greece");
    expect(
      inferDemoMarket(
        "",
        "agency.test",
        "https://unrelated.test/markets/greece",
      ),
    ).toBeUndefined();
    expect(inferDemoMarket("", "agency.test", "not-a-url")).toBeUndefined();
  });
});
