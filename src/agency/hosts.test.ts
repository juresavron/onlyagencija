import { describe, expect, it } from "vitest";
import { TENANTS } from "../tenants";
import { agencyMarkets, getMarket } from "./markets";
import {
  AGENCY_ORIGIN,
  countryAgencyRedirect,
  resolveAgencyHost,
  rewriteAgencyUrl,
} from "./hosts";

const countryMarkets = agencyMarkets.filter((market) => market.directoryDomain);

describe("Onlytop agency host registry", () => {
  it("has exactly five purchased country hosts and leaves unpurchased markets internal", () => {
    expect(countryMarkets).toHaveLength(5);
    for (const id of ["spain", "portugal", "united-kingdom"])
      expect(getMarket(id)?.directoryDomain).toBeNull();
    expect(getMarket("united-kingdom")?.directoryDomain).toBeNull();
    expect(resolveAgencyHost("onlytopuk.eu")).toBeUndefined();
    expect(resolveAgencyHost("onlytopunitedkingdom.eu")).toBeUndefined();
  });

  it.each(countryMarkets)(
    "resolves the $label apex and www alias to the same agency market",
    (market) => {
      for (const hostname of [
        market.directoryDomain!,
        `www.${market.directoryDomain}`,
        `WWW.${market.directoryDomain?.toUpperCase()}.`,
      ]) {
        const host = resolveAgencyHost(hostname);
        expect(host?.kind).toBe("country");
        if (host?.kind === "country") {
          expect(host.market.id).toBe(market.id);
          expect(host.canonicalHostname).toBe(market.directoryDomain);
        }
      }
    },
  );

  it("does not claim any of Onlyworld's 25 tenant domains", () => {
    expect(Object.values(TENANTS)).toHaveLength(25);
    for (const tenant of Object.values(TENANTS)) {
      expect(resolveAgencyHost(tenant.domain)).toBeUndefined();
      expect(resolveAgencyHost(`www.${tenant.domain}`)).toBeUndefined();
    }
  });

  it.each([
    "onlytop.eu",
    "onlytopargentina.eu",
    "onlytopspain.eu",
    "onlytopukraine.eu",
    "onlytopromania.eu",
    "onlytopportugal.eu",
    "onlytoppoland.eu",
    "onlytopgreece.eu",
    "unrelated.test",
    "other.example.workers.dev",
    "onlytop-agency.example.workers.dev.attacker.test",
    "onlytopspain.eu.attacker.test",
  ])("does not resolve an unrelated host: %s", (hostname) => {
    expect(resolveAgencyHost(hostname)).toBeUndefined();
  });

  it("recognizes the existing central Worker and development hosts", () => {
    for (const hostname of [
      "onlytopagency.com",
      "www.onlytopagency.com",
      "onlytop-agency.worldfans.workers.dev",
      "localhost",
      "127.0.0.1",
    ])
      expect(resolveAgencyHost(hostname)?.kind).toBe("agency");
  });
});

describe("country agency homepage rewrites", () => {
  it.each(countryMarkets)(
    "maps $label root to its own agency offer in both directions",
    (market) => {
      const publicUrl = new URL(
        `https://${market.directoryDomain}/?service=content#support`,
      );
      const original = publicUrl.href;
      const internal = rewriteAgencyUrl(publicUrl, "input");
      expect(internal?.pathname).toBe(`/markets/${market.id}`);
      expect(internal?.search).toBe("?service=content");
      expect(internal?.hash).toBe("#support");
      expect(publicUrl.href).toBe(original);
      expect(rewriteAgencyUrl(internal!, "output")?.href).toBe(original);
    },
  );

  it("does not rewrite a foreign market or any central agency route", () => {
    expect(
      rewriteAgencyUrl(
        new URL("https://onlytopagencyargentina.com/markets/spain"),
        "output",
      ),
    ).toBeUndefined();
    expect(
      rewriteAgencyUrl(new URL(`${AGENCY_ORIGIN}/`), "input"),
    ).toBeUndefined();
    expect(
      rewriteAgencyUrl(new URL(`${AGENCY_ORIGIN}/demo`), "output"),
    ).toBeUndefined();
    expect(
      rewriteAgencyUrl(new URL("https://greecefans.com/"), "input"),
    ).toBeUndefined();
  });
});

describe("central agency navigation from country sites", () => {
  const argentina = getMarket("argentina")!;

  it("supplies the known country for the header application without guessing a service", () => {
    expect(
      countryAgencyRedirect(
        new URL("https://onlytopagencyargentina.com/apply"),
        argentina,
      )?.href,
    ).toBe(`${AGENCY_ORIGIN}/apply?market=argentina`);
  });

  it("keeps directory-listing intent and valid support context while removing private/tracking data", () => {
    const incoming = new URL(
      "https://onlytopagencyargentina.com/apply?market=spain&service=content&services=content,operations,unknown&stage=building&intent=directory&email=private@example.invalid&name=Private&utm_source=test&returnTo=https://attacker.test",
    );
    expect(countryAgencyRedirect(incoming, argentina)?.href).toBe(
      `${AGENCY_ORIGIN}/apply?market=argentina&service=content&services=content%2Coperations&stage=building&intent=directory`,
    );
  });

  it.each([
    "/services",
    "/services/content",
    "/approach",
    "/demo",
    "/demo/apply",
    "/privacy",
    "/terms",
  ])("sends %s to the central agency with the country context", (pathname) => {
    expect(
      countryAgencyRedirect(
        new URL(
          `https://onlytopagencyargentina.com${pathname}?service=content`,
        ),
        argentina,
      )?.href,
    ).toBe(`${AGENCY_ORIGIN}${pathname}?market=argentina&service=content`);
  });

  it("respects a deliberate agency market switch without serving it on the wrong host", () => {
    expect(
      countryAgencyRedirect(
        new URL("https://onlytopagencyargentina.com/markets/spain"),
        argentina,
      )?.href,
    ).toBe(`${AGENCY_ORIGIN}/markets/spain?market=spain`);
  });

  it.each([
    "/directory",
    "/directory/argentina",
    "/directory/spain",
    "/markets/germany",
    "/services/unknown",
    "/admin",
    "/api/applications",
    "/creators",
    "/_serverFn/test",
  ])("never routes %s as a local country agency page", (pathname) => {
    expect(
      countryAgencyRedirect(
        new URL(`https://onlytopagencyargentina.com${pathname}`),
        argentina,
      ),
    ).toBeUndefined();
  });
});
