import { describe, it, expect, vi } from "vitest";
vi.mock("@tanstack/react-start/server-entry", () => ({
  default: { fetch: vi.fn() },
}));
import worker, { isFrameworkPath } from "./server";
import { TENANTS, localizedPath, internalPath } from "./tenants";

/**
 * Guards the worker's URL canonicalization against the failure it already
 * caused once.
 *
 * A lowercase-canonicalization 301 shipped here and took every client-side
 * data fetch on all 19 domains down. TanStack Start's server functions are
 * addressed as /_serverFn/<hash>; the redirect rewrote that to /_serverfn/,
 * the handler stopped matching, and the SSR handler answered "Only HTML
 * requests are supported here" with a 500. SSR itself was untouched, so every
 * page returned a healthy 200 to curl and to Lighthouse, and broke the instant
 * a browser navigated — the pages "did not load, then worked on refresh".
 *
 * The lesson encoded here: a redirect rule at the edge sees framework traffic,
 * not just human URLs.
 */

describe("isFrameworkPath", () => {
  it("exempts the paths the client computes and expects back verbatim", () => {
    for (const p of [
      "/_serverFn/743551643374c86de93275a578db2b35",
      "/_serverFn/abc?payload=%7B%22t%22%3A1%7D",
      "/_build/entry.js",
      "/api/track",
      "/assets/index-QoFm1xjO.js",
      "/fonts/Inter-var-latin.woff2",
      "/icons/gr-192.png",
    ]) {
      expect(isFrameworkPath(new URL(`https://x${p}`).pathname), p).toBe(true);
    }
  });

  it("does not exempt real public routes", () => {
    for (const p of [
      "/",
      "/creators",
      "/best",
      "/kalyteres",
      "/dimiourgos/eva-mli",
      "/city/athina",
      "/faq",
      "/sitemap.xml",
      "/robots.txt",
    ]) {
      expect(isFrameworkPath(p), p).toBe(false);
    }
  });
});

describe("localized-slug canonicalization never touches framework paths", () => {
  // The redirect fires when localizedPath(internalPath(p)) !== p. Even with
  // the guard in place, assert the mapping itself is a no-op on these — so a
  // future refactor that drops the guard still cannot rewrite them silently.
  const FRAMEWORK = [
    "/_serverFn/743551643374c86de93275a578db2b35b8556d50ae0ec8e68b1cf27dcef3fac8",
    "/_build/entry.js",
    "/assets/index-QoFm1xjO.js",
  ];

  for (const t of Object.values(TENANTS)) {
    it(`${t.key}: leaves framework paths unchanged`, () => {
      for (const p of FRAMEWORK) {
        expect(localizedPath(t, internalPath(t, p)), `${t.key} ${p}`).toBe(p);
      }
    });
  }
});

describe("case canonicalization", () => {
  // The lowercase 301 is the rule that caused the /_serverFn outage. It is back
  // (mixed-case URLs were serving 200 duplicates), so pin BOTH halves: it must
  // fire on public routes and must never see a framework path.
  it("would rewrite mixed-case public routes", () => {
    for (const p of ["/FAQ", "/Terms", "/DMCA", "/Creators", "/City/Athina"]) {
      expect(isFrameworkPath(p), p).toBe(false);
      expect(p.toLowerCase()).not.toBe(p);
    }
  });

  it("never rewrites a framework path, whatever its case", () => {
    // /_serverFn is the exact casing that broke: the hash payload and the
    // capital F must both survive.
    for (const p of [
      "/_serverFn/743551643374c86de93275a578db2b35",
      "/_serverFn/abc?payload=%7B%22t%22%3A1%7D",
      "/_build/entry.js",
      "/assets/index-QoFm1xjO.js",
      "/icons/sct-192.png",
    ]) {
      const pathname = new URL(`https://x${p}`).pathname;
      expect(isFrameworkPath(pathname), p).toBe(true);
    }
  });

  it("is a no-op on already-canonical localized slugs", () => {
    // If any tenant ever ships an uppercase slug, the redirect would fight the
    // localized-slug rewrite. ASCII_SLUG_RE in launch-readiness already forbids
    // it; this asserts the consequence the redirect depends on.
    for (const t of Object.values(TENANTS)) {
      for (const slug of Object.values(t.routeSlugs)) {
        expect(slug.toLowerCase(), `${t.key} ${slug}`).toBe(slug);
      }
    }
  });
});

describe("canonical redirects", () => {
  it("combines www, mixed case, trailing slash and a localized slug", async () => {
    const response = await worker.fetch(
      new Request("https://www.greecefans.com/Creators/?q=Eleni"),
      {},
      {},
    );
    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe(
      "https://greecefans.com/dimiourgoi?q=Eleni",
    );
  });

  it("preserves framework path casing and the query during host redirects", async () => {
    const response = await worker.fetch(
      new Request(
        "https://www.greecefans.com/_serverFn/HashABC?payload=%7B%7D",
      ),
      {},
      {},
    );
    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe(
      "https://greecefans.com/_serverFn/HashABC?payload=%7B%7D",
    );
  });
});
