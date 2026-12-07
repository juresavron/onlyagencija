import { describe, expect, it, vi } from "vitest";
import { handleAgencyEvent, pruneAgencyAnalytics } from "./collector.server";
import { handleAgencyAnalytics } from "./server";
import {
  agencyAnalyticsPayload,
  analyticsPageFor,
  analyticsSourceFor,
  trackingAllowed,
} from "./public";
import { GUIDE_IDS } from "../editorial/types";
import { agencyEditorialHref } from "../editorial/paths";
import { globalEditorialHref } from "../editorial/global-paths";
import { agencyMarkets } from "../markets";
import { INDEXABLE_AGENCY_MARKETS } from "../seo-release";
import { analyticsInput, analyticsPageLabel } from "./contracts";
import { TENANTS } from "../../tenants";
import { ONLYWORLD_REFERRAL_DOMAINS } from "./onlyworld-sources";

const origin = "https://onlytop-agency.worldfans.workers.dev";
const configuration = {
  url: "https://twdsyvypmqyjsrxjrzih.supabase.co",
  secretKey: "sb_secret_test_fixture",
};
const payload = { page: "home", source: "google" };
function request(
  body: unknown = payload,
  init: RequestInit = {},
  target = origin,
) {
  return new Request(`${target}/api/agency-events`, {
    method: "POST",
    body: JSON.stringify(body),
    ...init,
    headers: {
      origin: target,
      "content-type": "application/json",
      ...init.headers,
    },
  });
}
const api = () =>
  vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 204 }));

describe("anonymous page counters", () => {
  it.each(GUIDE_IDS)(
    "accepts registered %s guide counters without URLs or free text",
    async (id) => {
      const fetch = api();
      const response = await handleAgencyEvent(
        request({ page: `guide:${id}`, source: "direct" }),
        { configuration, fetch },
      );
      expect(response.status).toBe(204);
      expect(JSON.parse(fetch.mock.calls[0][1]!.body as string)).toMatchObject({
        p_page: `guide:${id}`,
      });
    },
  );
  it("sends only allowlisted dimensions to the pinned Onlyagency RPC", async () => {
    const fetch = api();
    expect(
      (await handleAgencyEvent(request(), { configuration, fetch })).status,
    ).toBe(204);
    expect(fetch).toHaveBeenCalledTimes(1);
    const [url, init] = fetch.mock.calls[0];
    expect(url).toBe(
      `${configuration.url}/rest/v1/rpc/onlyagencija_record_pageview`,
    );
    expect(JSON.parse(init!.body as string)).toEqual({
      p_site: "global",
      p_market: "global",
      p_page: "home",
      p_source: "google",
    });
    expect(init).toMatchObject({
      method: "POST",
      cache: "no-store",
      redirect: "error",
    });
    expect(new Headers(init!.headers).get("authorization")).toBeNull();
    expect(init!.signal).toBeInstanceOf(AbortSignal);
  });
  it("binds native site and market to the actual host, overriding caller market", async () => {
    const fetch = api();
    expect(
      (
        await handleAgencyEvent(
          request(
            { ...payload, market: "poland" },
            {},
            "https://onlytopagencyargentina.com",
          ),
          { configuration, fetch },
        )
      ).status,
    ).toBe(204);
    expect(JSON.parse(fetch.mock.calls[0][1]!.body as string)).toMatchObject({
      p_site: "argentina",
      p_market: "argentina",
    });
  });
  it("accepts the released Ukraine homepage and binds its native market", async () => {
    const fetch = api();
    const target = "https://onlytopagencyukraine.com";
    expect(analyticsPageFor(new URL(target))).toBe("home");
    const response = await handleAgencyEvent(
      request({ ...payload, market: "poland" }, {}, target),
      { configuration, fetch },
    );
    expect(response.status).toBe(204);
    expect(JSON.parse(fetch.mock.calls[0][1]!.body as string)).toMatchObject({
      p_site: "ukraine",
      p_market: "ukraine",
      p_page: "home",
    });
  });
  for (const [label, body, init, target, status] of [
    [
      "foreign origin",
      payload,
      { headers: { origin: "https://evil.invalid" } },
      origin,
      403,
    ],
    ["missing origin", payload, { headers: { origin: "" } }, origin, 403],
    [
      "cross-site",
      payload,
      { headers: { "sec-fetch-site": "cross-site" } },
      origin,
      403,
    ],
    ["unknown host", payload, {}, "https://evil.invalid", 404],
    ["unconfigured host", payload, {}, "https://onlytopagencyespana.com", 404],
    ["HTTP", payload, {}, origin.replace("https:", "http:"), 403],
    ["private page", { ...payload, page: "agency-admin" }, {}, origin, 400],
    [
      "free text source",
      { ...payload, source: "person@example.invalid" },
      {},
      origin,
      400,
    ],
    [
      "unexpected identifier",
      { ...payload, visitorId: "private" },
      {},
      origin,
      400,
    ],
    [
      "unexpected URL",
      { ...payload, url: "/apply?email=private" },
      {},
      origin,
      400,
    ],
    [
      "text body",
      payload,
      { headers: { "content-type": "text/plain" } },
      origin,
      415,
    ],
    [
      "oversized actual body",
      { ...payload, extra: "x".repeat(2200) },
      {},
      origin,
      413,
    ],
    [
      "oversized declared body",
      payload,
      { headers: { "content-length": "2049" } },
      origin,
      413,
    ],
    ["DNT", payload, { headers: { dnt: "1" } }, origin, 204],
    ["GPC", payload, { headers: { "sec-gpc": "1" } }, origin, 204],
    ["bot", payload, { headers: { "user-agent": "Googlebot" } }, origin, 204],
  ] as const)
    it(`${label} performs no backend call`, async () => {
      const fetch = api();
      const response = await handleAgencyEvent(request(body, init, target), {
        configuration,
        fetch,
      });
      expect(response.status).toBe(status);
      expect(fetch).not.toHaveBeenCalled();
      expect(await response.text()).toBe("");
      expect(response.headers.get("cache-control")).toBe("no-store");
    });
  it("does not contact an inherited or redirected project", async () => {
    const fetch = api();
    expect(
      (
        await handleAgencyEvent(request(), {
          configuration: { ...configuration, url: "https://fans.supabase.co" },
          fetch,
        })
      ).status,
    ).toBe(503);
    expect(fetch).not.toHaveBeenCalled();
  });
  it("prunes using one bounded, private RPC with no stored request data", async () => {
    const fetch = api();
    await pruneAgencyAnalytics({ configuration, fetch });
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0][0]).toBe(
      `${configuration.url}/rest/v1/rpc/onlyagencija_prune_analytics`,
    );
    expect(fetch.mock.calls[0][1]).toMatchObject({
      method: "POST",
      body: "{}",
      redirect: "error",
    });
  });
});

describe("privacy-preserving public instrumentation", () => {
  it("maps and labels all ten guides across global and every released native site", () => {
    expect(GUIDE_IDS).toHaveLength(10);
    for (const id of GUIDE_IDS) {
      const page = `guide:${id}`;
      expect(analyticsInput.safeParse({ page, source: "direct" }).success).toBe(
        true,
      );
      expect(analyticsPageLabel(page)).not.toBe("Public page");
      expect(
        analyticsPageFor(new URL(globalEditorialHref("article", id)!, origin)),
      ).toBe(page);
      for (const market of agencyMarkets.filter((item) =>
        INDEXABLE_AGENCY_MARKETS.includes(item.id),
      )) {
        const path = agencyEditorialHref(market.id, "article", id)!;
        expect(
          agencyAnalyticsPayload(
            new URL(path, `https://${market.directoryDomain}`),
            "",
          ),
        ).toEqual({ page, source: "direct", market: market.id });
      }
    }
    expect(
      analyticsInput.safeParse({ page: "guide:unregistered", source: "direct" })
        .success,
    ).toBe(false);
  });
  it("never admits private, demo, unknown, inherited or unconfigured pages", () => {
    for (const path of [
      "/agency-admin",
      "/admin",
      "/apply/receipt",
      "/application/withdraw",
      "/api/applications",
      "/demo",
      "/unknown/person@example.invalid",
      "/creators",
      "/guides/person@example.invalid",
    ])
      expect(analyticsPageFor(new URL(path, origin))).toBeUndefined();
    expect(
      analyticsPageFor(new URL("https://onlytopagencyespana.com/")),
    ).toBeUndefined();
  });
  it("converts known native/global content to fixed page IDs without URLs or queries", () => {
    expect(
      agencyAnalyticsPayload(
        new URL(
          `${origin}/apply?market=argentina&email=private@example.invalid#OA-private`,
        ),
        "https://google.com/search?q=private",
      ),
    ).toEqual({ page: "apply", source: "google", market: "argentina" });
    expect(
      agencyAnalyticsPayload(
        new URL(
          "https://onlytopagencyargentina.com/guias/contrato-agencia-onlyfans",
        ),
        "",
      ),
    ).toEqual({
      page: "guide:contracts",
      source: "direct",
      market: "argentina",
    });
    expect(analyticsPageFor(new URL(`${origin}/guides/fees`))).toBe(
      "guide:fees",
    );
  });
  it("maps public CMS article routes to slug keys without admin or URL data", () => {
    expect(agencyAnalyticsPayload(new URL(`${origin}/insights`), "")).toEqual({
      page: "insights",
      source: "direct",
    });
    expect(
      agencyAnalyticsPayload(
        new URL(`${origin}/insights/public-launch?token=private#secret`),
        "",
      ),
    ).toEqual({ page: "blog:public-launch", source: "direct" });
    expect(
      agencyAnalyticsPayload(
        new URL("https://onlytopagencyargentina.com/insights/articulo-publico"),
        "",
      ),
    ).toEqual({
      page: "blog:articulo-publico",
      source: "direct",
      market: "argentina",
    });
    expect(
      agencyAnalyticsPayload(
        new URL(`${origin}/markets/poland/insights/publiczny-artykul`),
        "",
      ),
    ).toEqual({
      page: "blog:publiczny-artykul",
      source: "direct",
      market: "poland",
    });
    expect(
      analyticsPageFor(new URL(`${origin}/insights/private@example.invalid`)),
    ).toBeUndefined();
    expect(
      analyticsPageFor(new URL(`${origin}/agency-admin/insights/private-slug`)),
    ).toBeUndefined();
  });
  it("recognizes every exact Onlyworld apex and www host without sharing referrer details", () => {
    expect([...ONLYWORLD_REFERRAL_DOMAINS].sort()).toEqual(
      Object.values(TENANTS)
        .map((tenant) => tenant.domain)
        .sort(),
    );
    for (const domain of ONLYWORLD_REFERRAL_DOMAINS) {
      for (const hostname of [domain, `www.${domain}`, domain.toUpperCase()]) {
        const referrer = `https://${hostname}/profile/private?email=private#secret`;
        expect(analyticsSourceFor(referrer)).toBe("onlyworld");
        expect(
          agencyAnalyticsPayload(new URL(`${origin}/apply`), referrer),
        ).toEqual({
          page: "apply",
          source: "onlyworld",
        });
      }
      for (const hostname of [
        `${domain}.evil.invalid`,
        `not-${domain}`,
        `private.${domain}`,
        `www.www.${domain}`,
      ])
        expect(analyticsSourceFor(`https://${hostname}/`)).toBe("other");
    }
    expect(analyticsSourceFor("javascript://greecefans.com/")).toBe("other");
    expect(analyticsSourceFor("")).toBe("direct");
  });
  it("never stores arbitrary referrers, subdomains or social/search query strings", () => {
    expect(
      analyticsSourceFor(
        "https://person.secret.example.invalid/profile?email=private",
      ),
    ).toBe("other");
    expect(
      analyticsSourceFor("https://instagram.com/creator?token=private"),
    ).toBe("instagram");
    expect(analyticsSourceFor("https://google.com.evil.invalid/search")).toBe(
      "other",
    );
    expect(analyticsSourceFor("https://onlytopagencyargentina.com/")).toBe(
      "internal",
    );
  });
  it("honours browser privacy signals without reading or writing identifiers", () => {
    expect(trackingAllowed({ globalPrivacyControl: true })).toBe(false);
    expect(trackingAllowed({ doNotTrack: "1" })).toBe(false);
    expect(trackingAllowed({}, "1")).toBe(false);
    expect(trackingAllowed({ userAgent: "HeadlessChrome" })).toBe(false);
    expect(trackingAllowed({ userAgent: "Browser" })).toBe(true);
  });
});

describe("authenticated analytics dispatch", () => {
  it("ignores unrelated routes and rejects unsafe filters before sending", async () => {
    const send = vi.fn();
    expect(
      await handleAgencyAnalytics(
        new Request(`${origin}/api/agency-admin/session`),
        { send, userId: "verified-owner" },
      ),
    ).toBeUndefined();
    for (const query of [
      "days=1",
      "days=7&days=30",
      "days=90&email=private",
      "market=unknown",
      "site=fans",
    ])
      expect(
        (await handleAgencyAnalytics(
          new Request(`${origin}/api/agency-admin/analytics?${query}`),
          { send, userId: "verified-owner" },
        ))!.status,
      ).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });
  it("never returns fake zero metrics on backend failure", async () => {
    const send = vi.fn().mockResolvedValue(new Response(null, { status: 503 }));
    const response = await handleAgencyAnalytics(
      new Request(`${origin}/api/agency-admin/analytics?days=7`),
      { send, userId: "verified-owner" },
    );
    expect(response!.status).toBe(503);
    expect(await response!.json()).toMatchObject({ code: "unavailable" });
    expect(response!.headers.get("cache-control")).toContain("private");
    expect(send.mock.calls[0][0]).toBe(
      "/rest/v1/rpc/onlyagencija_analytics_summary",
    );
  });
});
