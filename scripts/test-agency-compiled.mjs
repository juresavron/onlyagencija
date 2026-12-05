import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Miniflare, Log, LogLevel } from "miniflare";
import { agencyMarkets } from "../src/agency/markets.ts";
import { INDEXABLE_AGENCY_MARKETS } from "../src/agency/seo-release.ts";
import {
  agencyEditorialHref,
  agencyEditorialRoutes,
} from "../src/agency/editorial/paths.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const artifactDirectory = resolve(root, "dist/server");
const config = JSON.parse(
  readFileSync(resolve(artifactDirectory, "wrangler.json"), "utf8"),
);
assert.equal(
  config.name,
  "onlytop-agency",
  "QA must use the dedicated agency artifact",
);
assert.equal(config.vars?.ONLYAGENCIJA_DEPLOYMENT, "agency");
const centralOrigin = "https://onlytop-agency.worldfans.workers.dev";
const countries = agencyMarkets.filter((market) => market.directoryDomain);
const probe = process.argv.includes("--probe");
assert.ok(
  process.argv.slice(2).every((argument) => argument === "--probe"),
  "Usage: node scripts/test-agency-compiled.mjs [--probe]",
);
const outbound = [];
const entrypoint = resolve(artifactDirectory, config.main);
const modules = [
  entrypoint,
  ...readdirSync(artifactDirectory, { recursive: true })
    .filter((name) => /\.m?js$/.test(name))
    .map((name) => resolve(artifactDirectory, name))
    .filter((path) => path !== entrypoint),
].map((path) => ({ type: "ESModule", path }));

const mf = new Miniflare({
  name: config.name,
  rootPath: artifactDirectory,
  // Start's route manifest uses dynamic imports. Register the actual compiled
  // modules explicitly instead of asking Miniflare to infer their specifiers.
  modules,
  modulesRoot: artifactDirectory,
  compatibilityDate: config.compatibility_date,
  compatibilityFlags: config.compatibility_flags,
  // Use only public bindings from the artifact. Never load .env, Wrangler
  // credentials, production secrets or a remote Cloudflare environment.
  bindings: {
    ONLYAGENCIJA_DEPLOYMENT: config.vars.ONLYAGENCIJA_DEPLOYMENT,
    ONLYAGENCIJA_SUPABASE_URL: config.vars.ONLYAGENCIJA_SUPABASE_URL,
  },
  assets: {
    directory: resolve(artifactDirectory, config.assets.directory),
    routerConfig: { has_user_worker: true },
    ...(config.assets.binding ? { binding: config.assets.binding } : {}),
  },
  cf: false,
  port: 0,
  log: new Log(LogLevel.ERROR),
  outboundService(request) {
    outbound.push(new URL(request.url).origin);
    return new Response("External networking is blocked in compiled QA", {
      status: 502,
    });
  },
});

const attribute = (tag, name) =>
  tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1];
const decode = (text = "") =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const tags = (html, name) =>
  html.match(new RegExp(`<${name}\\b[^>]*>`, "g")) ?? [];
const meta = (html, name) =>
  decode(
    attribute(
      tags(html, "meta").find(
        (tag) =>
          attribute(tag, "name") === name ||
          attribute(tag, "property") === name,
      ) ?? "",
      "content",
    ),
  );
const canonical = (html) =>
  decode(
    attribute(
      tags(html, "link").find((tag) => attribute(tag, "rel") === "canonical") ??
        "",
      "href",
    ),
  );
const title = (html) =>
  decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1]);
const dispatch = (url) => mf.dispatchFetch(url, { redirect: "manual" });
const entities = (html) =>
  [
    ...html.matchAll(
      /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ].map((match) => JSON.parse(match[1]));
const alternates = (html) =>
  tags(html, "link")
    .filter(
      (tag) =>
        attribute(tag, "rel") === "alternate" && attribute(tag, "hrefLang"),
    )
    .map((tag) => ({
      locale: attribute(tag, "hrefLang"),
      href: decode(attribute(tag, "href")),
    }));

function expectedAlternates(active, page) {
  return active
    ? countries
        .filter((peer) => INDEXABLE_AGENCY_MARKETS.includes(peer.id))
        .map((peer) => ({
          locale: peer.locale,
          href: `https://${peer.directoryDomain}${page ? agencyEditorialHref(peer.id, page.kind, page.id) : "/"}`,
        }))
    : [];
}

async function checkEditorialPage(market, locale, catalog, page, active) {
  const origin = `https://${market.directoryDomain}`;
  const path = agencyEditorialHref(market.id, page.kind, page.id);
  const internal = agencyEditorialHref(market.id, page.kind, page.id, false);
  assert.ok(path && internal, `${market.id}: registered editorial URLs`);
  const content =
    page.kind === "blog"
      ? catalog.blog
      : page.kind === "services"
        ? catalog.services
        : page.kind === "article"
          ? catalog.guides.find((guide) => guide.id === page.id)
          : catalog.servicePages.find((service) => service.id === page.id);
  assert.ok(content, `${market.id}: actual editorial content`);
  const canonicalUrl = origin + path;
  const response = await dispatch(`${canonicalUrl}?utm_source=compiled-qa`);
  assert.equal(
    response.status,
    200,
    `${market.id} ${path}: native page renders on its own host`,
  );
  const html = await response.text();
  assert.equal(attribute(tags(html, "html")[0] ?? "", "lang"), locale.locale);
  assert.equal(title(html), `${content.title} | Onlytop Agency`);
  assert.equal(meta(html, "description"), content.description);
  assert.equal(meta(html, "og:url"), canonicalUrl);
  assert.equal(meta(html, "og:locale"), locale.locale.replace("-", "_"));
  assert.equal(
    meta(html, "og:type"),
    page.kind === "article" ? "article" : "website",
  );
  assert.equal(canonical(html), canonicalUrl);
  assert.equal(
    tags(html, "link").filter((tag) => attribute(tag, "rel") === "canonical")
      .length,
    1,
  );
  assert.equal(
    tags(html, "meta").filter((tag) => attribute(tag, "name") === "description")
      .length,
    1,
  );
  const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
  assert.equal(headings.length, 1);
  assert.equal(decode(headings[0][1].replace(/<[^>]*>/g, "")), content.title);
  assert.equal(response.headers.has("x-robots-tag"), !active);
  assert.ok(
    active
      ? meta(html, "robots").startsWith("index, follow")
      : meta(html, "robots").includes("noindex"),
  );
  assert.deepEqual(alternates(html), expectedAlternates(active, page));
  const schemas = entities(html);
  assert.ok(
    schemas.some(
      (entity) =>
        entity["@type"] === "Organization" &&
        entity["@id"] === `${centralOrigin}/#organization`,
    ),
  );
  assert.ok(
    schemas.some(
      (entity) => entity["@type"] === "WebSite" && entity.url === `${origin}/`,
    ),
  );
  const breadcrumbs = schemas.find(
    (entity) => entity["@type"] === "BreadcrumbList",
  );
  assert.ok(breadcrumbs);
  assert.equal(breadcrumbs.itemListElement.at(-1).item, canonicalUrl);
  if (page.kind === "article") {
    const article = schemas.find((entity) => entity["@type"] === "Article");
    assert.ok(article);
    assert.equal(article.headline, content.title);
    assert.deepEqual(article.author, {
      "@id": `${centralOrigin}/#organization`,
    });
    assert.equal(article.url, canonicalUrl);
  } else if (page.kind === "service") {
    const service = schemas.find((entity) => entity["@type"] === "Service");
    assert.ok(service);
    assert.equal(service.url, canonicalUrl);
    assert.deepEqual(
      service.serviceOutput.map((output) => output.name),
      content.outputs,
    );
    assert.ok(service.description.includes(content.executionBoundary));
  }
  assert.ok(
    !/"(?:datePublished|dateModified|reviewedBy|aggregateRating|review|offers|address)"/.test(
      JSON.stringify(schemas),
    ),
  );
  const alias = await dispatch(
    `http://www.${market.directoryDomain}${internal}`,
  );
  assert.equal(alias.status, 301);
  assert.equal(alias.headers.get("location"), canonicalUrl);
  assert.ok(alias.headers.get("x-robots-tag")?.includes("noindex"));
}

try {
  if (probe)
    console.log(
      "Artifact harness probe only; native-content and release assertions are skipped.",
    );
  for (const market of countries) {
    const origin = `https://${market.directoryDomain}`;
    const response = await dispatch(`${origin}/`);
    assert.equal(
      response.status,
      200,
      `${market.id}: HTTPS root must render directly`,
    );
    const html = await response.text();
    if (probe) {
      console.log(
        `${market.id}: HTTP ${response.status}; lang=${attribute(tags(html, "html")[0] ?? "", "lang")}; title=${title(html)}`,
      );
      continue;
    }
    // Import each type-only native catalog directly; the executable artifact,
    // not Vite's development server, performs every request and SSR render.
    const { default: locale } = await import(
      pathToFileURL(resolve(root, `src/agency/locales/${market.id}.ts`)).href
    );
    const active = INDEXABLE_AGENCY_MARKETS.includes(market.id);
    assert.equal(
      attribute(tags(html, "html")[0] ?? "", "lang"),
      locale.locale,
      `${market.id}: HTML language`,
    );
    assert.equal(
      title(html),
      locale.title,
      `${market.id}: native title without child override`,
    );
    assert.equal(
      meta(html, "description"),
      locale.description,
      `${market.id}: native description`,
    );
    assert.equal(meta(html, "og:locale"), locale.locale.replace("-", "_"));
    assert.equal(meta(html, "og:title"), locale.title);
    assert.equal(meta(html, "og:url"), `${origin}/`);
    assert.equal(canonical(html), `${origin}/`);
    const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
    assert.equal(
      headings.length,
      1,
      `${market.id}: exactly one primary heading`,
    );
    assert.equal(
      decode(headings[0][1].replace(/<[^>]*>/g, "")),
      locale.hero.title,
      `${market.id}: native H1 content`,
    );
    // The production country experience must retain the photographic design,
    // rather than silently falling back to the former text-only SEO template.
    const images = tags(html, "img");
    const photoSources = images
      .map((tag) => attribute(tag, "src"))
      .filter((src) => src?.startsWith("/agency/photos/"));
    const mediaSources = images
      .map((tag) => attribute(tag, "src"))
      .filter((src) => src?.startsWith("/agency/press/"));
    assert.ok(
      new Set(photoSources).size >= 4,
      `${market.id}: real photographic composition in SSR`,
    );
    assert.ok(
      new Set(mediaSources).size >= 2,
      `${market.id}: sourced magazine marks in SSR`,
    );
    for (const tag of images) {
      assert.ok(
        attribute(tag, "width") && attribute(tag, "height"),
        `${market.id}: intrinsic image dimensions`,
      );
    }
    for (const source of new Set([...photoSources, ...mediaSources])) {
      const asset = await dispatch(`${origin}${source}`);
      assert.equal(
        asset.status,
        200,
        `${market.id}: published image ${source}`,
      );
      assert.ok(
        asset.headers.get("content-type")?.startsWith("image/"),
        `${market.id}: actual image response ${source}`,
      );
      assert.ok(
        (await asset.arrayBuffer()).byteLength > 100,
        `${market.id}: nonempty image ${source}`,
      );
    }
    assert.equal(
      tags(html, "link").filter((tag) => attribute(tag, "rel") === "canonical")
        .length,
      1,
    );
    assert.equal(
      tags(html, "meta").filter(
        (tag) => attribute(tag, "name") === "description",
      ).length,
      1,
    );
    for (const link of tags(html, "link")) {
      const path = attribute(link, "href");
      if (attribute(link, "as") !== "font" || !path?.startsWith("/fonts/"))
        continue;
      const font = await dispatch(`${origin}${path}`);
      assert.equal(font.status, 200, `${market.id}: self-hosted ${path}`);
      const bytes = new Uint8Array(await font.arrayBuffer());
      assert.equal(
        new TextDecoder().decode(bytes.slice(0, 4)),
        "wOF2",
        `${market.id}: actual WOFF2 font bytes`,
      );
    }
    assert.equal(
      response.headers.has("x-robots-tag"),
      !active,
      `${market.id}: release header`,
    );
    assert.ok(
      active
        ? meta(html, "robots").startsWith("index, follow")
        : meta(html, "robots").includes("noindex"),
    );

    assert.deepEqual(alternates(html), expectedAlternates(active));
    const schemas = entities(html);
    assert.ok(
      schemas.some(
        (entity) =>
          entity["@type"] === "Organization" &&
          entity["@id"] === `${centralOrigin}/#organization`,
      ),
    );
    assert.ok(
      schemas.some(
        (entity) =>
          entity["@type"] === "WebSite" &&
          entity.url === `${origin}/` &&
          entity.inLanguage === locale.locale,
      ),
    );
    assert.ok(
      schemas.some(
        (entity) =>
          entity["@type"] === "Service" &&
          entity.provider?.["@id"] === `${centralOrigin}/#organization`,
      ),
    );

    const robots = await dispatch(`${origin}/robots.txt`);
    const policy = await robots.text();
    assert.equal(robots.status, 200);
    assert.ok(policy.includes("Allow: /"));
    assert.ok(
      !/^Disallow:\s*\/$/m.test(policy),
      "Country noindex must remain crawlable",
    );
    assert.equal(policy.includes(`Sitemap: ${origin}/sitemap.xml`), active);
    const sitemap = await dispatch(`${origin}/sitemap.xml`);
    const locations = [
      ...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g),
    ].map((match) => match[1]);
    const routes = agencyEditorialRoutes(market.id);
    const expectedPaths = [
      "/",
      ...routes.map((page) =>
        agencyEditorialHref(market.id, page.kind, page.id),
      ),
    ];
    assert.equal(new Set(expectedPaths).size, 12);
    assert.deepEqual(
      locations,
      active ? expectedPaths.map((path) => origin + path) : [],
    );
    const { default: catalog } = await import(
      pathToFileURL(resolve(root, `src/agency/editorial/packs/${market.id}.ts`))
        .href
    );
    for (const page of routes)
      await checkEditorialPage(market, locale, catalog, page, active);
    for (const kind of ["blog", "services"]) {
      const missing = await dispatch(
        `${origin}${agencyEditorialHref(market.id, kind)}/unknown`,
      );
      assert.equal(missing.status, 404);
      assert.ok(missing.headers.get("x-robots-tag")?.includes("noindex"));
    }

    for (const entry of [
      `http://${market.directoryDomain}/`,
      `http://www.${market.directoryDomain}/markets/${market.id}`,
    ]) {
      const redirect = await dispatch(entry);
      assert.equal(redirect.status, 301);
      assert.equal(redirect.headers.get("location"), `${origin}/`);
      assert.ok(redirect.headers.get("x-robots-tag")?.includes("noindex"));
    }
    const application = await dispatch(
      `${origin}/apply?email=qa@example.invalid`,
    );
    assert.equal(application.status, 302);
    assert.equal(
      application.headers.get("location"),
      `${centralOrigin}/apply?market=${market.id}`,
    );
    const missing = await dispatch(`${origin}/does-not-exist`);
    assert.equal(missing.status, 404);
    assert.ok(missing.headers.get("x-robots-tag")?.includes("noindex"));
    console.log(
      `PASS ${market.id}: all 12 compiled native pages, page canonicals/entities, reciprocal alternates, release policy, crawlers and redirects.`,
    );
  }
  // The UK has content but no country domain. Its central preview must stay
  // native, self-canonical and noindexed without an invented destination.
  if (!probe) {
    const { default: ukCatalog } = await import(
      pathToFileURL(
        resolve(root, "src/agency/editorial/packs/united-kingdom.ts"),
      ).href
    );
    const ukPath = agencyEditorialHref(
      "united-kingdom",
      "article",
      "fees",
      false,
    );
    const uk = await dispatch(centralOrigin + ukPath);
    assert.equal(uk.status, 200);
    const ukHtml = await uk.text();
    assert.equal(attribute(tags(ukHtml, "html")[0] ?? "", "lang"), "en-GB");
    assert.equal(
      title(ukHtml),
      `${ukCatalog.guides.find((guide) => guide.id === "fees").title} | Onlytop Agency`,
    );
    assert.equal(canonical(ukHtml), centralOrigin + ukPath);
    assert.ok(uk.headers.get("x-robots-tag")?.includes("noindex"));
    assert.deepEqual(alternates(ukHtml), []);
  }
  assert.deepEqual(
    outbound,
    [],
    "Agency rendering must not depend on external APIs or directory data",
  );
  console.log(
    probe
      ? "Compiled HTTPS harness probe completed."
      : "All 84 compiled country agency pages passed without external network access.",
  );
} finally {
  await mf.dispose();
}
