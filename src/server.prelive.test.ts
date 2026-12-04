import { describe, it, expect, vi } from "vitest";
vi.mock("@tanstack/react-start/server-entry", () => ({
  default: { fetch: vi.fn() },
}));
import { applyPreLiveGate, isTenantProductionHost } from "./server";
import { TENANTS } from "./tenants";
import type { SiteConfig } from "./tenants/types";

/**
 * The pre-live gate is the only thing standing between a freshly attached
 * domain and Google. A country gets its zone routed to the worker while still
 * live:false, so if this gate stops firing it serves an empty roster publicly
 * and gets indexed that way — the exact failure the launch checklist exists to
 * prevent.
 *
 * It cannot be exercised through `wrangler dev`: the gate only applies on a
 * tenant's real production host, and localhost is never one, so a local worker
 * run proves nothing about it either way.
 *
 * WHY THE SUBJECT IS A FIXTURE AND NOT A REAL TENANT.
 * This suite used to pick its subject with `TENANTS.find(t => !t.live)`, on the
 * reasoning that hardcoding a key would break the day that country launched.
 * True, but it traded one breakage for a worse one: Serbia was the last
 * live:false tenant, and the moment it launched that `find` returned undefined,
 * a non-null assertion swore otherwise, and five tests died on a TypeError
 * instead of on anything about the gate. The vacuity check left behind for this
 * exact moment said to delete or rewrite rather than ship a suite asserting
 * nothing — rewritten, because the gate guards every future launch and needs
 * coverage precisely when no country is currently behind it.
 *
 * So the single-subject tests below run against SAMPLE, which is pre-live by
 * construction and cannot be launched out from under them. The per-tenant
 * sweeps still run over the REAL network, and are correctly empty on the
 * pre-live side while every country is live.
 */

/**
 * A pre-live tenant that no launch can turn live. Cloned from a real config so
 * it stays structurally honest, with a key that matches no tenant and a
 * .invalid domain (RFC 2606 — guaranteed never registrable, so a stray request
 * can never escape to a real host).
 */
const SAMPLE: SiteConfig = {
  ...TENANTS.gr,
  key: "zz",
  name: "PreLiveFans",
  domain: "prelive.invalid",
  siteUrl: "https://prelive.invalid",
  live: false,
};

const gate = (host: string, tenant: SiteConfig, path = "/", token?: string) => {
  const url = new URL(`https://${host}${path}`);
  return applyPreLiveGate(new Request(url.toString()), url, tenant, token);
};

const preLive = Object.values(TENANTS).filter((t) => !t.live);
const live = Object.values(TENANTS).filter((t) => t.live);

describe("pre-live gate", () => {
  it("has a pre-live subject to guard (the suite is not vacuous)", () => {
    // Replaces the old "some real tenant is pre-live" assertion, which was a
    // statement about the launch calendar rather than about the gate. What has
    // to hold is that the tests below actually exercise a gated tenant.
    expect(SAMPLE.live).toBe(false);
    expect(live.length, "no live tenants to check against").toBeGreaterThan(0);
  });

  it("blocks the sample tenant on its real domain with 503 + noindex", () => {
    for (const host of [SAMPLE.domain, `www.${SAMPLE.domain}`]) {
      const res = gate(host, SAMPLE);
      expect(res, `${host} was not gated`).not.toBeNull();
      expect(res!.status).toBe(503);
      expect(res!.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      // no-store matters as much as the status: a 503 cached by an
      // intermediary would still be serving after the launch flip.
      expect(res!.headers.get("cache-control")).toBe("no-store");
    }
  });

  it("gates every public path on the sample tenant, not just the homepage", () => {
    for (const path of ["/", "/faq", "/creators", "/sitemap.xml", "/x/y"]) {
      expect(
        gate(SAMPLE.domain, SAMPLE, path),
        `${path} leaked`,
      ).not.toBeNull();
    }
  });

  // The real pre-live set: empty while every country is live, and the sweep
  // simply registers no cases then. It is kept because a routed live:false
  // tenant is the dangerous combination, and the day one exists again this
  // checks the actual config rather than the fixture.
  it.each(preLive.map((t) => [t.key, t] as const))(
    "blocks the real pre-live tenant %s on its own domain",
    (_key, t) => {
      for (const host of [t.domain, `www.${t.domain}`]) {
        const res = gate(host, t);
        expect(res, `${host} was not gated`).not.toBeNull();
        expect(res!.status).toBe(503);
        expect(res!.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      }
    },
  );

  it.each(live.map((t) => [t.key, t] as const))(
    "never gates the live tenant %s",
    (_key, t) => {
      expect(gate(t.domain, t)).toBeNull();
      expect(gate(`www.${t.domain}`, t)).toBeNull();
    },
  );

  it("leaves /admin reachable on a pre-live domain", () => {
    expect(gate(SAMPLE.domain, SAMPLE, "/admin")).toBeNull();
    expect(gate(SAMPLE.domain, SAMPLE, "/admin/login")).toBeNull();
  });

  it("does not gate a pre-live tenant on a dev/preview host", () => {
    // workers.dev mirrors are the QA surface and are noindexed separately.
    expect(gate("fans-network.worldfans.workers.dev", SAMPLE)).toBeNull();
    expect(gate("localhost:8799", SAMPLE)).toBeNull();
  });

  it("only recognises a tenant's own apex and www as production hosts", () => {
    const d = SAMPLE.domain;
    expect(isTenantProductionHost(d, SAMPLE)).toBe(true);
    expect(isTenantProductionHost(`www.${d}`, SAMPLE)).toBe(true);
    expect(isTenantProductionHost(d.toUpperCase(), SAMPLE)).toBe(true);
    // A sibling's domain must not count, or one tenant's launch would
    // ungate another's.
    const sibling = live.find((t) => t.key !== SAMPLE.key)!;
    expect(isTenantProductionHost(sibling.domain, SAMPLE)).toBe(false);
    // A suffix match must not count either — `endsWith` would hand any
    // attacker-registered "evil-<ourdomain>" the ungated site.
    expect(isTenantProductionHost(`evil-${d}`, SAMPLE)).toBe(false);
  });

  it("opens the gate only for the exact preview token", () => {
    const url = new URL(`https://${SAMPLE.domain}/`);
    const withCookie = (cookie: string, token: string | undefined = "s3cret") =>
      applyPreLiveGate(
        new Request(url.toString(), { headers: { cookie } }),
        url,
        SAMPLE,
        token,
      );
    expect(withCookie("fn_preview=s3cret")).toBeNull();
    expect(withCookie("fn_preview=wrong")).not.toBeNull();
    // No token configured at all → the cookie must not be a bypass.
    expect(withCookie("fn_preview=", undefined)).not.toBeNull();
  });
});
