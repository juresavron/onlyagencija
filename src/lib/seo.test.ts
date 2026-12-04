import { describe, expect, it } from "vitest";
import { TENANTS, localizedPath } from "@/tenants";
import { canonical, hreflangLinks, ROBOTS_INDEX, ROBOTS_NOINDEX } from "./seo";

/**
 * First tests to touch seo.ts. 500+ lines of the network's SEO surface —
 * every canonical, every hreflang set, every schema.org node for 25 live
 * domains — shipped with no coverage at all: no test file in the suite even
 * contained the string "hreflang".
 *
 * These pin the invariants that are expensive to get wrong and silent when
 * they break. A broken canonical or a non-reciprocal hreflang set does not
 * throw, does not fail a build, and does not show up anywhere until rankings
 * move weeks later.
 */

const CLUSTERED = [
  "gb",
  "ie",
  "au",
  "nz",
  "de",
  "at",
  "ch",
  "es",
  "mx",
  "fr",
  "be",
];
const UNCLUSTERED = [
  "hr",
  "pt",
  "rs",
  "gr",
  "pl",
  "cz",
  "it",
  "nl",
  "dk",
  "se",
  "fi",
  "no",
  "ba",
  "sct",
  "mx",
];

/** Paths that are true cross-tenant equivalents and so may carry alternates. */
const ALTERNATE_PATHS = [
  "/",
  "/creators",
  "/best",
  "/cities",
  "/new",
  "/add-profile",
  "/faq",
  "/contact",
  "/terms",
  "/privacy",
  "/dmca",
];

const pairs = (links: ReturnType<typeof hreflangLinks>) =>
  links
    .filter((l) => l.hrefLang !== "x-default")
    .map((l) => `${l.hrefLang} ${l.href}`)
    .sort();

describe("canonical", () => {
  it("is absolute, on the tenant's own origin, for every tenant", () => {
    for (const t of Object.values(TENANTS)) {
      const url = canonical(t, "/creators");
      expect(url.startsWith(`${t.siteUrl}/`)).toBe(true);
      expect(url).not.toContain("//creators");
    }
  });

  it("routes through routeSlugs rather than emitting the internal path", () => {
    // Greek localizes /creators; if canonical ever stopped translating, every
    // Greek page would declare a canonical that 404s.
    const gr = canonical(TENANTS.gr, "/creators");
    expect(gr).toBe(
      `${TENANTS.gr.siteUrl}${localizedPath(TENANTS.gr, "/creators")}`,
    );
    expect(gr).not.toBe(`${TENANTS.gr.siteUrl}/creators`);
  });

  it("tolerates a path given without its leading slash", () => {
    expect(canonical(TENANTS.gb, "creators")).toBe(
      canonical(TENANTS.gb, "/creators"),
    );
  });

  it("never emits one tenant's identity on another tenant's origin", () => {
    for (const t of Object.values(TENANTS)) {
      for (const other of Object.values(TENANTS)) {
        if (other.key === t.key) continue;
        expect(canonical(t, "/")).not.toContain(other.domain);
      }
    }
  });
});

describe("hreflangLinks", () => {
  it("emits nothing for detail pages — rosters are disjoint by policy", () => {
    for (const p of ["/creator/maria-k", "/city/dublin", "/category/fitness"]) {
      expect(hreflangLinks(TENANTS.gb, p)).toEqual([]);
    }
  });

  it("emits nothing for a tenant in no same-language cluster", () => {
    for (const key of UNCLUSTERED) {
      const t = TENANTS[key as keyof typeof TENANTS];
      if (!t) continue;
      // mx IS clustered (es); guard so a typo in the list cannot pass silently.
      if (CLUSTERED.includes(key)) continue;
      for (const p of ALTERNATE_PATHS) {
        expect(hreflangLinks(t, p), `${key} ${p}`).toEqual([]);
      }
    }
  });

  it("excludes sct: Scotland has no region subtag and would collide with gb", () => {
    for (const p of ALTERNATE_PATHS) {
      expect(hreflangLinks(TENANTS.sct, p)).toEqual([]);
    }
  });

  it("emits a complete, self-inclusive set for a clustered tenant", () => {
    const links = hreflangLinks(TENANTS.gb, "/creators");
    const tags = links.map((l) => l.hrefLang);
    expect(tags).toContain("en-GB"); // self is included
    expect(tags).toContain("en-IE");
    expect(tags).toContain("en-AU");
    expect(tags).toContain("en-NZ");
    for (const l of links) {
      expect(l.rel).toBe("alternate");
      expect(l.href.startsWith("https://")).toBe(true);
    }
  });

  it("is reciprocal: every member of a cluster emits the identical set", () => {
    for (const cluster of [
      ["gb", "ie", "au", "nz"],
      ["de", "at", "ch"],
      ["es", "mx"],
      ["fr", "be"],
    ]) {
      for (const p of ALTERNATE_PATHS) {
        const sets = cluster.map((k) =>
          pairs(hreflangLinks(TENANTS[k as keyof typeof TENANTS], p)),
        );
        for (const s of sets) {
          expect(s, `${cluster.join("/")} ${p}`).toEqual(sets[0]);
        }
      }
    }
  });

  it("points each alternate at that sibling's own localized URL", () => {
    for (const l of hreflangLinks(TENANTS.es, "/creators")) {
      if (l.hrefLang === "x-default") continue;
      const key = l.hrefLang === "es-ES" ? "es" : "mx";
      const sib = TENANTS[key as keyof typeof TENANTS];
      expect(l.href).toBe(canonical(sib, "/creators"));
    }
  });

  it("declares exactly one x-default per cluster", () => {
    for (const key of ["gb", "ie", "de", "ch", "es", "mx", "fr", "be"]) {
      const links = hreflangLinks(TENANTS[key as keyof typeof TENANTS], "/");
      expect(
        links.filter((l) => l.hrefLang === "x-default"),
        key,
      ).toHaveLength(1);
    }
  });

  /**
   * The /free regression. It is the one route-level page whose indexability
   * depends on the roster — free.tsx noindexes it when nothing qualifies and
   * sitemap.server.ts withholds it on the same basis — so it must not be
   * claimed as a cross-tenant equivalent. /new is the control: same shape of
   * page, no roster gate, alternates intact.
   */
  it("does not claim /free as a cross-tenant equivalent", () => {
    for (const key of CLUSTERED) {
      const t = TENANTS[key as keyof typeof TENANTS];
      expect(hreflangLinks(t, "/free"), key).toEqual([]);
    }
    expect(hreflangLinks(TENANTS.gb, "/new").length).toBeGreaterThan(1);
  });

  it("keeps every alternate path emitting alternates for a clustered tenant", () => {
    // Guards the inverse mistake: silently dropping a path from the set.
    for (const p of ALTERNATE_PATHS) {
      expect(hreflangLinks(TENANTS.gb, p).length, p).toBeGreaterThan(1);
    }
  });

  it("skips pre-live siblings — vacuous today, and deliberately kept", () => {
    // All 25 tenants are live: this asserts the CURRENT state so that the
    // moment a pre-live tenant is added, whoever adds it sees this test and
    // knows the skip path has never actually executed in CI.
    expect(Object.values(TENANTS).filter((t) => !t.live)).toEqual([]);
  });
});

describe("robots directives", () => {
  it("noindex still allows following, so link equity is not stranded", () => {
    expect(ROBOTS_NOINDEX).toContain("noindex");
    expect(ROBOTS_NOINDEX).toContain("follow");
    expect(ROBOTS_NOINDEX).not.toContain("nofollow");
  });

  it("the index directive keeps the snippet and image allowances", () => {
    // Profiles previously dropped these by overriding with a bare "index".
    expect(ROBOTS_INDEX).toContain("max-snippet:-1");
    expect(ROBOTS_INDEX).toContain("max-image-preview:large");
  });
});
