import { describe, it, expect } from "vitest";
import { createClient } from "@supabase/supabase-js";
import { TENANTS } from "./index";
import {
  checkTenantData,
  checkAllTenantData,
  checkCreatorRows,
  GRANDFATHERED,
  MIN_CREATORS,
  MIN_CITIES,
  type TenantRoster,
  type CreatorRow,
} from "./data-gate";
import type { SiteConfig } from "./types";

/**
 * Two suites.
 *
 * The first exercises the gate's LOGIC against fixtures and always runs — it is
 * what stops the rules themselves rotting, and it works offline like the rest
 * of this suite.
 *
 * The second runs the gate against the real database and is skipped unless
 * SUPABASE_SERVICE_ROLE_KEY is present, so `npm test` stays offline and
 * deterministic locally while CI (which has the secret) does the real check
 * before a deploy.
 */

const roster = (p: Partial<TenantRoster> = {}): TenantRoster => ({
  visibleCreators: 20,
  citiesWithCreators: 3,
  isLive: true,
  ...p,
});

/**
 * A pre-live tenant that no launch can turn live.
 *
 * The two tests below used to reach for `TENANTS.find(t => !t.live)`. Serbia
 * was the last live:false tenant, so its launch made that undefined, the
 * non-null assertion lied, and both died on a TypeError reading `.live` rather
 * than on anything about the gate. Which half of the gate is exercised must not
 * depend on the launch calendar.
 */
const PRE_LIVE: SiteConfig = { ...TENANTS.gr, key: "zz", live: false };

describe("checkTenantData", () => {
  const ungrandfathered = Object.values(TENANTS).find(
    (t) => t.live && !GRANDFATHERED[t.key],
  )!;

  it("passes a healthy tenant that is not on the debt list", () => {
    expect(checkTenantData(ungrandfathered, roster())).toEqual([]);
  });

  it("holds a NEW country to the full documented bar", () => {
    const thin = checkTenantData(
      ungrandfathered,
      roster({ visibleCreators: MIN_CREATORS - 1 }),
    );
    expect(thin.join(" ")).toContain("needs 15");
    const narrow = checkTenantData(
      ungrandfathered,
      roster({ citiesWithCreators: MIN_CITIES - 1 }),
    );
    expect(narrow.join(" ")).toContain("needs 3");
  });

  it("lets a grandfathered tenant stay below the bar, but not fall further", () => {
    const ba = TENANTS.ba;
    const floor = GRANDFATHERED.ba;
    expect(
      checkTenantData(
        ba,
        roster({
          visibleCreators: floor.creators,
          citiesWithCreators: floor.cities,
        }),
      ),
    ).toEqual([]);
    const regressed = checkTenantData(
      ba,
      roster({
        visibleCreators: floor.creators - 1,
        citiesWithCreators: floor.cities,
      }),
    );
    expect(regressed.join(" ")).toContain("must not regress");
  });

  it("tells you to delete the debt entry once a tenant clears the bar", () => {
    const errs = checkTenantData(
      TENANTS.ba,
      roster({ visibleCreators: MIN_CREATORS, citiesWithCreators: MIN_CITIES }),
    );
    expect(errs.join(" ")).toContain("remove it from GRANDFATHERED");
  });

  it("catches a half-flipped launch in both directions", () => {
    const live = Object.values(TENANTS).find((t) => t.live)!;
    expect(
      checkTenantData(live, roster({ isLive: false })).join(" "),
    ).toContain("live mismatch");
    expect(
      checkTenantData(PRE_LIVE, roster({ isLive: true })).join(" "),
    ).toContain("live mismatch");
  });

  it("does not demand a roster from a pre-live tenant", () => {
    expect(
      checkTenantData(
        PRE_LIVE,
        roster({ visibleCreators: 0, citiesWithCreators: 0, isLive: false }),
      ),
    ).toEqual([]);
  });

  it("flags a tenant with no sites row at all", () => {
    expect(checkAllTenantData({ gr: TENANTS.gr }, {}).join(" ")).toContain(
      "no row in `sites`",
    );
  });

  it("only lists live tenants on the debt list", () => {
    // A pre-live tenant on GRANDFATHERED would silently exempt it from the full
    // bar the day it launches — the exact thing this gate exists to prevent.
    for (const key of Object.keys(GRANDFATHERED)) {
      expect(TENANTS[key], `${key} is not a tenant`).toBeDefined();
      expect(TENANTS[key].live, `${key} is on the debt list but not live`).toBe(
        true,
      );
    }
  });
});

const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

describe.skipIf(!SERVICE_KEY)("live data gate", () => {
  it("every tenant satisfies the data invariants", async () => {
    const client = createClient(
      process.env.SUPABASE_URL ?? "https://vywdpokjengptbubldns.supabase.co",
      SERVICE_KEY!,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );

    const { data: sites, error: sitesErr } = await client
      .from("sites")
      .select("id, is_live");
    if (sitesErr) throw sitesErr;
    const { data: creators, error: creatorsErr } = await client
      .from("creators")
      .select("site_id, city_slug, is_visible")
      .eq("is_visible", true);
    if (creatorsErr) throw creatorsErr;

    const counts = new Map<string, { n: number; cities: Set<string> }>();
    for (const c of creators ?? []) {
      const e = counts.get(c.site_id) ?? { n: 0, cities: new Set<string>() };
      e.n += 1;
      if (c.city_slug) e.cities.add(c.city_slug);
      counts.set(c.site_id, e);
    }

    const rosters: Record<string, TenantRoster> = {};
    for (const s of sites ?? []) {
      const e = counts.get(s.id);
      rosters[s.id] = {
        visibleCreators: e?.n ?? 0,
        citiesWithCreators: e?.cities.size ?? 0,
        isLive: s.is_live,
      };
    }

    const errs = checkAllTenantData(TENANTS, rosters);
    expect(errs, `\n${errs.join("\n")}\n`).toEqual([]);
  });

  it("every creator row is displayable", async () => {
    const client = createClient(
      process.env.SUPABASE_URL ?? "https://vywdpokjengptbubldns.supabase.co",
      SERVICE_KEY!,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    const { data, error } = await client
      .from("creators")
      .select("site_id, slug, likes, subscribers, price, price_full");
    if (error) throw error;
    const errs = checkCreatorRows(data ?? []);
    expect(errs, `\n${errs.join("\n")}\n`).toEqual([]);
  });
});

describe("checkCreatorRows", () => {
  const row = (p: Partial<CreatorRow> = {}): CreatorRow => ({
    site_id: "gr",
    slug: "eva",
    likes: "12K",
    subscribers: "3.4K",
    price: 9.99,
    price_full: null,
    ...p,
  });

  it("accepts a well-formed row", () => {
    expect(checkCreatorRows([row()])).toEqual([]);
  });

  it("rejects a bare decimal stat", () => {
    expect(checkCreatorRows([row({ likes: "8.8" })]).join(" ")).toContain(
      "bare decimal",
    );
  });

  it("rejects a lowercase suffix", () => {
    expect(checkCreatorRows([row({ likes: "182.1k" })]).join(" ")).toContain(
      "lowercase suffix",
    );
  });

  it("rejects a discount the profile cannot draw", () => {
    expect(
      checkCreatorRows([row({ price: 11, price_full: 11 })]).join(" "),
    ).toContain("claims a discount");
  });

  it("allows a real discount and a blank stat", () => {
    expect(
      checkCreatorRows([row({ price: 4, price_full: 19.99, likes: "" })]),
    ).toEqual([]);
  });
});
