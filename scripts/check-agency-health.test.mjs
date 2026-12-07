import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  checkAgencyHealth,
  healthSites,
  sitemapLocations,
  validatePublicResponse,
  HEALTH_LIMITS,
} from "./check-agency-health.mjs";

const sites = healthSites();
const main = sites.find((site) => site.key === "global");
const headers = (type, extras = {}) =>
  new Headers({ "content-type": type, ...extras });
const home = (site) =>
  `<!doctype html><html lang="${site.lang}"><head><title>Onlytop Agency test fixture</title><link href="${site.origin}/" rel="canonical"><meta content="index, follow" name="robots"></head><body><main><h1>OnlyFans agency fixture</h1></main></body></html>`;
const robots = (site) =>
  `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /agency-admin\nSitemap: ${site.origin}/sitemap.xml\n`;
const xml = (site, paths = site.requiredPaths) =>
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${site.origin}${path}</loc></url>`).join("")}</urlset>`;

function responder(overrides = {}) {
  const requests = [];
  let active = 0;
  let peak = 0;
  return {
    requests,
    peak: () => peak,
    fetcher: async (input, init) => {
      const url = new URL(input);
      requests.push({ url: url.href, init });
      active++;
      peak = Math.max(peak, active);
      try {
        await new Promise((resolve) => setTimeout(resolve, 1));
        const site = sites.find(
          (candidate) =>
            new URL(candidate.origin).hostname ===
            url.hostname.replace(/^www\./, ""),
        );
        assert.ok(site, "No unapproved host is contacted.");
        const kind = url.hostname.startsWith("www.")
          ? "www"
          : url.pathname === "/robots.txt"
            ? "robots"
            : url.pathname === "/sitemap.xml"
              ? "sitemap"
              : "home";
        if (overrides[kind]) return overrides[kind](site);
        if (kind === "www")
          return new Response(null, {
            status: 301,
            headers: { location: `${site.origin}/` },
          });
        return new Response(
          kind === "home"
            ? home(site)
            : kind === "robots"
              ? robots(site)
              : xml(site),
          {
            headers: headers(
              kind === "home"
                ? "text/html"
                : kind === "robots"
                  ? "text/plain"
                  : "application/xml",
            ),
          },
        );
      } finally {
        active--;
      }
    },
  };
}

test("all six approved sites receive bounded credential-free public GET probes", async () => {
  const mock = responder();
  const report = await checkAgencyHealth({ fetcher: mock.fetcher });
  assert.equal(report.ok, true);
  assert.equal(report.sites, 6);
  assert.equal(report.checks, 24);
  assert.ok(mock.peak() <= HEALTH_LIMITS.concurrency);
  for (const { url, init } of mock.requests) {
    assert.equal(new URL(url).protocol, "https:");
    assert.equal(init.method, "GET");
    assert.equal(init.redirect, "manual");
    assert.equal(init.credentials, "omit");
    assert.ok(init.signal instanceof AbortSignal);
    assert.equal(new Headers(init.headers).has("authorization"), false);
    assert.equal(new Headers(init.headers).has("cookie"), false);
    assert.ok(
      ["/", "/robots.txt", "/sitemap.xml"].includes(new URL(url).pathname),
    );
    assert.equal(new URL(url).search, "");
    assert.ok(!new URL(url).hostname.endsWith(".eu"));
  }
});

test("well-formed app sitemap XML retains source routes and optional published articles", () => {
  const paths = [...main.requiredPaths, "/insights", "/insights/test-article"];
  assert.equal(
    validatePublicResponse(
      main,
      "sitemap",
      200,
      headers("application/xml"),
      xml(main, paths),
    ).urls,
    paths.length,
  );
  assert.deepEqual(
    sitemapLocations(xml(main)),
    main.requiredPaths.map((path) => `${main.origin}${path}`),
  );
});

for (const [label, body] of [
  [
    "mismatched nesting",
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${main.origin}/</url></loc></urlset>`,
  ],
  [
    "DTD",
    `<!DOCTYPE urlset SYSTEM "https://example.invalid/external"><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`,
  ],
  ["undeclared entities", xml(main).replace("/</loc>", "/&private;</loc>")],
  ["HTML success page", "<html><body>Unavailable</body></html>"],
  [
    "invalid declaration",
    xml(main).replace('version="1.0"', 'version="invalid"'),
  ],
  ["duplicate attribute", xml(main).replace("<url>", '<url a="1" a="2">')],
  ["invalid numeric reference", xml(main).replace("<url>", '<url a="&#0;">')],
  [
    "raw opening bracket in attribute",
    xml(main).replace("<url>", '<url a="<">'),
  ],
  [
    "empty sitemap",
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`,
  ],
])
  test(`rejects ${label} rather than passing on a 200 response`, () => {
    assert.throws(() => sitemapLocations(body));
  });

for (const [label, paths] of [
  ["missing source route", main.requiredPaths.slice(1)],
  ["private application", [...main.requiredPaths, "/apply"]],
  ["inherited private admin", [...main.requiredPaths, "/admin"]],
  ["private withdrawal", [...main.requiredPaths, "/application/withdraw"]],
  ["encoded private route", [...main.requiredPaths, "/%61pply"]],
  ["internal market page", [...main.requiredPaths, "/markets/spain"]],
  ["query-bearing URL", [...main.requiredPaths, "/?private=value"]],
  ["empty journal index", [...main.requiredPaths, "/insights"]],
  [
    "article without collection",
    [...main.requiredPaths, "/insights/test-article"],
  ],
  ["duplicate canonical", [...main.requiredPaths, "/"]],
])
  test(`rejects sitemap ${label}`, () => {
    assert.throws(() =>
      validatePublicResponse(
        main,
        "sitemap",
        200,
        headers("application/xml"),
        xml(main, paths),
      ),
    );
  });

test("rejects retired or foreign sitemap hosts", () => {
  for (const replacement of [
    "https://onlytopargentina.eu",
    "https://example.invalid",
    "http://onlytopagency.com",
  ])
    assert.throws(() =>
      validatePublicResponse(
        main,
        "sitemap",
        200,
        headers("application/xml"),
        xml(main).replace(main.origin, replacement),
      ),
    );
});

test("homepage checks detect wrong language, canonical, duplicate H1 and indexing blocks", () => {
  const good = home(main);
  for (const broken of [
    good.replace('lang="en"', 'lang="pl-PL"'),
    good.replace(`${main.origin}/`, "https://onlytopspain.eu/"),
    good.replace("</main>", "<h1>Second heading</h1></main>"),
    good.replace('content="index, follow"', 'content="noindex, nofollow"'),
  ])
    assert.throws(() =>
      validatePublicResponse(main, "home", 200, headers("text/html"), broken),
    );
  assert.throws(() =>
    validatePublicResponse(
      main,
      "home",
      200,
      headers("text/html", { "x-robots-tag": "noindex" }),
      good,
    ),
  );
  assert.throws(() =>
    validatePublicResponse(main, "home", 503, headers("text/html"), good),
  );
});

test("robots validates its own sitemap and public group, allowing explicit bot-only exclusions", () => {
  const good = `${robots(main)}\nUser-agent: ExampleBot\nDisallow: /\n`;
  assert.doesNotThrow(() =>
    validatePublicResponse(main, "robots", 200, headers("text/plain"), good),
  );
  assert.throws(() =>
    validatePublicResponse(
      main,
      "robots",
      200,
      headers("text/plain"),
      robots(main).replace("Allow: /", "Disallow: /"),
    ),
  );
  assert.throws(() =>
    validatePublicResponse(
      main,
      "robots",
      200,
      headers("text/plain"),
      robots(main).replace(main.origin, "https://example.invalid"),
    ),
  );
  assert.throws(() =>
    validatePublicResponse(
      main,
      "robots",
      200,
      headers("text/plain"),
      `${robots(main)}Sitemap: https://onlytopargentina.eu/sitemap.xml\n`,
    ),
  );
});

test("www may only permanently redirect to its own secure apex", () => {
  assert.doesNotThrow(() =>
    validatePublicResponse(
      main,
      "www",
      308,
      new Headers({ location: `${main.origin}/` }),
      "",
    ),
  );
  for (const location of [
    "https://example.invalid/",
    "http://onlytopagency.com/",
    "https://onlytopagency.com/apply",
    "https://onlytopagency.com/?token=private",
  ])
    assert.throws(() =>
      validatePublicResponse(main, "www", 301, new Headers({ location }), ""),
    );
  assert.throws(() =>
    validatePublicResponse(
      main,
      "www",
      302,
      new Headers({ location: `${main.origin}/` }),
      "",
    ),
  );
});

test("oversized public responses fail and the body is cancelled", async () => {
  let cancelled = 0;
  const mock = responder({
    home: () =>
      new Response(
        new ReadableStream({
          cancel() {
            cancelled++;
          },
        }),
        { headers: headers("text/html", { "content-length": "9999999" }) },
      ),
  });
  const report = await checkAgencyHealth({ fetcher: mock.fetcher });
  assert.equal(report.ok, false);
  assert.equal(
    report.results.filter((result) => !result.ok && result.check === "home")
      .length,
    6,
  );
  assert.equal(cancelled, 6);
});

test("streamed responses without a length header are bounded and cancelled", async () => {
  let cancelled = 0;
  const mock = responder({
    home: () =>
      new Response(
        new ReadableStream({
          pull(controller) {
            controller.enqueue(new Uint8Array(512));
          },
          cancel() {
            cancelled++;
          },
        }),
        { headers: headers("text/html") },
      ),
  });
  const report = await checkAgencyHealth({
    fetcher: mock.fetcher,
    maximumBytes: 1024,
  });
  assert.equal(report.ok, false);
  assert.equal(cancelled, 6);
  assert.ok(
    report.results
      .filter((result) => result.check === "home")
      .every(
        (result) => result.error === "Public response exceeds the byte limit.",
      ),
  );
});

test("the overall deadline prevents later work from starting", async () => {
  let clock = 0;
  let calls = 0;
  const report = await checkAgencyHealth({
    now: () => (clock += 10),
    totalMs: 1,
    fetcher: async () => {
      calls++;
      throw Error("must not run");
    },
  });
  assert.equal(calls, 0);
  assert.equal(report.ok, false);
  assert.equal(report.results.length, 24);
});

test("slow requests receive abort signals and produce a failing receipt", async () => {
  const report = await checkAgencyHealth({
    timeoutMs: 2,
    fetcher: async (_url, init) =>
      new Promise((_resolve, reject) => {
        const keeper = setTimeout(
          () => reject(Error("timeout did not abort")),
          100,
        );
        init.signal.addEventListener(
          "abort",
          () => {
            clearTimeout(keeper);
            reject(init.signal.reason);
          },
          { once: true },
        );
      }),
  });
  assert.equal(report.ok, false);
  assert.ok(
    report.results.every(
      (result) => result.error === "Public request timed out.",
    ),
  );
});
