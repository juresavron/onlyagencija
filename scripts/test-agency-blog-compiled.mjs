import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { GUIDE_IDS } from "../src/agency/editorial/types.ts";
import { agencyMarkets } from "../src/agency/markets.ts";
import {
  INDEXABLE_AGENCY_MARKETS,
  promotedMarkets,
} from "../src/agency/seo-release.ts";
import { Miniflare, Log, LogLevel } from "miniflare";

// Every upstream response is an isolated fixture. No env files, native
// credentials, invitations, real accounts, production data or network access.
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const directory = resolve(root, "dist/server");
const config = JSON.parse(
  readFileSync(resolve(directory, "wrangler.json"), "utf8"),
);
assert.equal(config.name, "onlytop-agency");
assert.equal(config.vars?.ONLYAGENCIJA_DEPLOYMENT, "agency");
const central = "https://onlytopagency.com";
const supabase = "https://twdsyvypmqyjsrxjrzih.supabase.co";
const fakeSecret = "sb_secret_compiled_blog_fixture_only";
const privateMarker = "PRIVATE_CMS_DRAFT_DO_NOT_SERIALIZE";
const publishedAt = "2026-12-01T10:00:00.000Z";
const updatedAt = "2026-12-03T11:00:00.000Z";
const futureAt = new Date(Date.now() + 365 * 86400000).toISOString();
const docs = JSON.parse(
  readFileSync(resolve(root, "content/agency-blog-launch.json"), "utf8"),
);
assert.equal(docs.length, 7);
const countries = agencyMarkets
  .filter(
    (market) =>
      market.directoryDomain &&
      INDEXABLE_AGENCY_MARKETS.includes(market.id) &&
      docs.some((doc) => doc.market === market.id),
  )
  .map((market) => [market.id, market.directoryDomain, market.locale]);
const rows = docs.map((document, index) => ({
  id: `11111111-1111-4111-8111-${String(index).padStart(12, "0")}`,
  market: document.market,
  slug: document.slug,
  draft: { ...document, title: privateMarker },
  published: document,
  published_at: publishedAt,
  published_updated_at: updatedAt,
  revision: 3,
  published_revision: 2,
}));
rows.push({
  ...rows.find((row) => row.market === "spain"),
  slug: "private-draft-fixture",
  published: null,
  published_at: null,
  published_updated_at: null,
});
rows.push({
  ...rows.find((row) => row.market === "spain"),
  slug: "future-fixture",
  published: {
    ...docs.find((doc) => doc.market === "spain"),
    slug: "future-fixture",
  },
  published_at: futureAt,
  published_updated_at: futureAt,
});
let outage = false;
const outbound = [],
  unexpected = [],
  checks = [];
const entrypoint = resolve(directory, config.main);
const modules = [
  entrypoint,
  ...readdirSync(directory, { recursive: true })
    .filter((name) => /\.m?js$/.test(name))
    .map((name) => resolve(directory, name))
    .filter((path) => path !== entrypoint),
].map((path) => ({ type: "ESModule", path }));
const mf = new Miniflare({
  name: config.name,
  rootPath: directory,
  modules,
  modulesRoot: directory,
  compatibilityDate: config.compatibility_date,
  compatibilityFlags: config.compatibility_flags,
  bindings: {
    ONLYAGENCIJA_DEPLOYMENT: "agency",
    ONLYAGENCIJA_SUPABASE_URL: supabase,
    ONLYAGENCIJA_SUPABASE_SECRET_KEY: fakeSecret,
  },
  assets: {
    directory: resolve(directory, config.assets.directory),
    routerConfig: { has_user_worker: true },
    ...(config.assets.binding ? { binding: config.assets.binding } : {}),
  },
  cf: false,
  port: 0,
  log: new Log(LogLevel.ERROR),
  outboundService(request) {
    const url = new URL(request.url);
    outbound.push({ path: url.pathname, method: request.method });
    if (
      url.origin !== supabase ||
      request.method !== "GET" ||
      request.headers.get("apikey") !== fakeSecret
    ) {
      unexpected.push({ path: url.pathname, method: request.method });
      return Response.json({ code: "fixture_boundary" }, { status: 502 });
    }
    if (url.pathname === "/auth/v1/user")
      return Response.json({
        id: "33333333-3333-4333-8333-333333333333",
        email: "fixture@example.invalid",
        app_metadata: { onlytop_agency_admin: false },
        user_metadata: { onlytop_agency_admin: true },
      });
    if (url.pathname !== "/rest/v1/onlyagencija_blog_posts") {
      unexpected.push({ path: url.pathname });
      return Response.json({}, { status: 502 });
    }
    if (outage)
      return Response.json({ code: "fixture_outage" }, { status: 503 });
    const select = url.searchParams.get("select") ?? "";
    if (
      select.includes("draft") ||
      url.searchParams.get("published") !== "not.is.null"
    ) {
      unexpected.push({
        path: url.pathname,
        reason: "public query selected private data",
      });
      return Response.json({}, { status: 502 });
    }
    const cutoff = url.searchParams.get("published_at");
    assert.ok(
      cutoff?.startsWith("lte."),
      "Public reads must exclude future publications",
    );
    let found = rows.filter(
      (row) =>
        row.published !== null &&
        Date.parse(row.published_at) <= Date.parse(cutoff.slice(4)),
    );
    const market = url.searchParams.get("market");
    if (market) {
      assert.ok(market.startsWith("eq."));
      found = found.filter((row) => row.market === market.slice(3));
    }
    const slug = url.searchParams.get("slug");
    if (slug) {
      assert.ok(slug.startsWith("eq."));
      found = found.filter((row) => row.slug === slug.slice(3));
    }
    const offset = Number(url.searchParams.get("offset") ?? 0),
      limit = Number(url.searchParams.get("limit") ?? 100);
    found = found.slice(offset, offset + limit);
    if (select.includes("title:published->>title"))
      return Response.json(
        found.map((row) => ({
          market: row.market,
          slug: row.slug,
          title: row.published.title,
          description: row.published.description,
          excerpt: row.published.excerpt,
          translation_key: row.published.translationKey ?? null,
          published_at: row.published_at,
          published_updated_at: row.published_updated_at,
        })),
      );
    assert.equal(
      select,
      "market,slug,published,published_at,published_updated_at",
    );
    return Response.json(
      found.map(
        ({ market, slug, published, published_at, published_updated_at }) => ({
          market,
          slug,
          published,
          published_at,
          published_updated_at,
        }),
      ),
    );
  },
});

const decode = (value = "") =>
  value
    .replace(/&#(x[0-9a-f]+|[0-9]+);/gi, (_, number) =>
      String.fromCodePoint(
        number[0].toLowerCase() === "x"
          ? parseInt(number.slice(1), 16)
          : Number(number),
      ),
    )
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const attr = (tag, name) =>
  decode(tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1] ?? "");
const tags = (html, name) =>
  html.match(new RegExp(`<${name}\\b[^>]*>`, "g")) ?? [];
const meta = (html, name) =>
  attr(
    tags(html, "meta").find(
      (tag) => attr(tag, "name") === name || attr(tag, "property") === name,
    ) ?? "",
    "content",
  );
const canonical = (html) =>
  attr(
    tags(html, "link").find((tag) => attr(tag, "rel") === "canonical") ?? "",
    "href",
  );
const title = (html) =>
  decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1]);
const visible = (html) =>
  decode(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<[^>]*>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
const normalize = (value) => value.replace(/\s+/g, " ").trim();
const entities = (html) =>
  [
    ...html.matchAll(
      /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ].map((match) => JSON.parse(match[1]));
const dispatch = (url, init = {}) =>
  mf.dispatchFetch(url, { redirect: "manual", ...init });
const noSecrets = (html) => {
  for (const forbidden of [
    fakeSecret,
    privateMarker,
    '"draft"',
    '"published_revision"',
    '"updated_by"',
  ])
    assert.ok(
      !html.includes(forbidden),
      `Private fixture value was rendered: ${forbidden === fakeSecret ? "server secret" : forbidden}`,
    );
};
async function check(label, run) {
  await run();
  checks.push(label);
}
try {
  const expectedAlternates = [
    ["global", new URL(central).hostname, "en-GB"],
    ...countries.filter(([id]) => promotedMarkets.includes(id)),
  ].map(([market, domain, locale]) => ({
    locale,
    href: `https://${domain}/insights/${docs.find((doc) => doc.market === market).slug}`,
  }));
  for (const [market, domain, locale] of [
    ...countries,
    ["global", new URL(central).hostname, "en-GB"],
  ]) {
    const document = docs.find((doc) => doc.market === market);
    assert.ok(document);
    const origin = `https://${domain}`,
      url = `${origin}/insights/${document.slug}`;
    await check(
      `${market}: article SSR, head, published hydration data`,
      async () => {
        const response = await dispatch(url),
          html = await response.text();
        assert.equal(response.status, 200);
        assert.equal(attr(tags(html, "html")[0], "lang"), locale);
        assert.equal(title(html), `${document.title} | Onlytop Agency`);
        assert.equal(meta(html, "description"), document.description);
        assert.equal(canonical(html), url);
        assert.equal(meta(html, "og:url"), url);
        assert.equal(meta(html, "og:type"), "article");
        assert.equal(tags(html, "h1").length, 1);
        assert.ok(visible(html).includes(normalize(document.excerpt)));
        for (const section of document.sections) {
          assert.ok(visible(html).includes(normalize(section.heading)));
          for (const paragraph of section.paragraphs)
            assert.ok(visible(html).includes(normalize(paragraph)));
        }
        const schemas = entities(html),
          article = schemas.find((entity) => entity["@type"] === "Article");
        assert.ok(article);
        assert.equal(article.datePublished, publishedAt);
        assert.equal(article.dateModified, updatedAt);
        assert.equal(article.inLanguage, locale);
        const organization = schemas.find(
          (entity) => entity["@id"] === article.author["@id"],
        );
        assert.ok(organization);
        assert.equal(organization["@type"], "Organization");
        assert.equal(organization.name, "Onlytop Agency");
        assert.equal(article.publisher["@id"], organization["@id"]);
        const alternates = tags(html, "link")
          .filter((tag) => attr(tag, "rel") === "alternate")
          .map((tag) => ({
            locale: attr(tag, "hreflang"),
            href: attr(tag, "href"),
          }));
        assert.deepEqual(
          alternates,
          market === "global" || promotedMarkets.includes(market)
            ? expectedAlternates
            : [],
        );
        assert.ok(meta(html, "robots").startsWith("index, follow"));
        assert.equal(response.headers.has("x-robots-tag"), false);
        assert.ok(
          html.includes("publishedAt"),
          "Article loader data is serialized for hydration",
        );
        assert.ok(html.includes(document.slug));
        noSecrets(html);
      },
    );
    await check(`${market}: collection SSR and published API`, async () => {
      const response = await dispatch(origin + "/insights"),
        html = await response.text();
      assert.equal(response.status, 200);
      assert.equal(canonical(html), origin + "/insights");
      assert.ok(visible(html).includes(normalize(document.title)));
      const { default: catalog } = await import(
        pathToFileURL(
          resolve(
            root,
            `src/agency/editorial/packs/${market === "global" ? "united-kingdom" : market}.ts`,
          ),
        ).href
      );
      assert.equal(catalog.guides.length, GUIDE_IDS.length);
      for (const guide of catalog.guides)
        assert.ok(
          visible(html).includes(normalize(guide.title)),
          `${market}: blog index bridges every source guide`,
        );
      noSecrets(html);
      const api = await dispatch(
          `${origin}/api/agency-blog?market=${market}&slug=${document.slug}`,
        ),
        data = await api.json();
      assert.equal(api.status, 200);
      assert.equal(data.market, market);
      assert.equal(data.post.title, document.title);
      assert.equal(data.post.updatedAt, updatedAt);
      assert.ok(api.headers.get("cache-control")?.includes("no-store"));
      noSecrets(JSON.stringify(data));
    });
    await check(`${market}: dynamic published sitemap entries`, async () => {
      const response = await dispatch(origin + "/sitemap.xml"),
        xml = await response.text();
      assert.equal(response.status, 200);
      const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
        decode(match[1]),
      );
      assert.ok(urls.includes(origin + "/insights"));
      assert.ok(urls.includes(url));
      assert.ok(urls.every((value) => value.startsWith(origin + "/")));
      assert.ok(xml.includes(`<lastmod>${updatedAt}</lastmod>`));
      assert.ok(!/private-draft-fixture|future-fixture/.test(xml));
    });
  }
  for (const [market, locale] of [
    ["spain", "es-ES"],
    ["portugal", "pt-PT"],
    ["ukraine", "uk-UA"],
    ["united-kingdom", "en-GB"],
  ])
    await check(
      `${market}: staged central collection remains noindex`,
      async () => {
        const url = `${central}/markets/${market}/insights`,
          response = await dispatch(url),
          html = await response.text();
        assert.equal(response.status, 200);
        assert.equal(attr(tags(html, "html")[0], "lang"), locale);
        assert.equal(canonical(html), url);
        assert.ok(meta(html, "robots").includes("noindex"));
        assert.ok(response.headers.get("x-robots-tag")?.includes("noindex"));
        assert.equal(
          tags(html, "link").filter((tag) => attr(tag, "rel") === "alternate")
            .length,
          0,
        );
        noSecrets(html);
      },
    );
  for (const slug of [
    "private-draft-fixture",
    "future-fixture",
    "does-not-exist",
  ])
    await check(`${slug}: invisible in SSR and public API`, async () => {
      for (const url of [
        `https://onlytopagencyargentina.com/insights/${slug}`,
        `https://onlytopagencyargentina.com/api/agency-blog?slug=${slug}`,
      ]) {
        const response = await dispatch(url);
        assert.equal(response.status, 404);
        noSecrets(await response.text());
      }
    });
  await check("country hostname fixes public article market", async () => {
    const before = outbound.length;
    const response = await dispatch(
      "https://onlytopagencyargentina.com/api/agency-blog?market=poland",
    );
    assert.equal(response.status, 400);
    assert.equal(outbound.length, before);
    const foreign = docs.find((doc) => doc.market === "poland");
    const cross = await dispatch(
      `https://onlytopagencyargentina.com/markets/poland/insights/${foreign.slug}`,
    );
    assert.equal(cross.status, 404);
    noSecrets(await cross.text());
  });
  await check(
    "unavailable database produces 503, not empty content or false 404",
    async () => {
      outage = true;
      try {
        for (const path of [
          "/insights",
          `/insights/${docs.find((doc) => doc.market === "argentina").slug}`,
          "/api/agency-blog",
        ]) {
          const response = await dispatch(
            "https://onlytopagencyargentina.com" + path,
          );
          assert.equal(response.status, 503);
          noSecrets(await response.text());
        }
      } finally {
        outage = false;
      }
    },
  );
  await check(
    "new content and analytics namespaces require an admin session",
    async () => {
      const before = outbound.length;
      for (const path of [
        "/content",
        "/content/11111111-1111-4111-8111-111111111111",
        "/analytics",
        "/applications",
      ]) {
        const response = await dispatch(central + "/api/agency-admin" + path);
        assert.equal(response.status, 401);
        assert.equal((await response.json()).code, "unauthorized");
      }
      const response = await dispatch(central + "/api/agency-admin/content", {
        method: "POST",
        headers: {
          origin: central,
          "content-type": "application/json",
          "sec-fetch-site": "same-origin",
        },
        body: "{}",
      });
      assert.equal(response.status, 401);
      const update = await dispatch(
        central +
          "/api/agency-admin/content/11111111-1111-4111-8111-111111111111",
        {
          method: "PUT",
          headers: {
            origin: central,
            "content-type": "application/json",
            "sec-fetch-site": "same-origin",
          },
          body: JSON.stringify({ expectedRevision: 0, document: docs[0] }),
        },
      );
      assert.equal(
        update.status,
        401,
        "The real PUT route must reach Auth, not an HTML-only method fallback",
      );
      assert.equal((await update.json()).code, "unauthorized");
      assert.equal(
        outbound.length,
        before,
        "Anonymous requests must not reach any backend",
      );
    },
  );
  await check(
    "client metadata cannot confer admin publishing access",
    async () => {
      const before = outbound.length;
      const response = await dispatch(central + "/api/agency-admin/content", {
        headers: { cookie: "__Host-onlytop_agency_admin=fixture.denied.token" },
      });
      assert.equal(response.status, 403);
      assert.equal((await response.json()).code, "forbidden");
      assert.deepEqual(outbound.slice(before), [
        { path: "/auth/v1/user", method: "GET" },
      ]);
    },
  );
  assert.deepEqual(
    unexpected,
    [],
    "An upstream request escaped the isolated fixtures",
  );
  console.log(
    JSON.stringify({
      passed: checks.length,
      checks,
      fixtureArticles: docs.length,
      nativeLocales: countries.length,
      externalNetworkBlocked: true,
      upstreamRequestsMocked: outbound.length,
      productionMutations: 0,
    }),
  );
} finally {
  await mf.dispose();
}
