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
import { globalEditorialHref } from "../src/agency/editorial/global-paths.ts";
import { GUIDE_IDS } from "../src/agency/editorial/types.ts";
import { applicationEn } from "../src/agency/locales/application-en.ts";
import {
  AGENCY_METRICS,
  formatAgencyMetric,
} from "../src/agency/visual/agency-metrics.ts";
import { getAgencyProofCopy } from "../src/agency/visual/agency-proof-copy.ts";
import { getAgencyReachCopy } from "../src/agency/visual/agency-reach-copy.ts";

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

const visibleText = (html) =>
  decode(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]*>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
const hrefs = (html) =>
  tags(html, "a")
    .map((tag) => attribute(tag, "href"))
    .filter(Boolean)
    .map(decode);

function checkNeutralGlobalLinks(html, path) {
  const links = hrefs(html);
  assert.ok(
    links.includes(globalEditorialHref("blog")),
    `${path}: global guide discovery remains available`,
  );
  for (const href of links) {
    const url = new URL(href, centralOrigin);
    assert.ok(
      !url.pathname.startsWith("/markets/") && !url.searchParams.has("market"),
      `${path}: neutral link must not assign a country: ${href}`,
    );
  }
  const brand = tags(html, "a").find((tag) =>
    attribute(tag, "class")?.split(/\s+/).includes("agency-header-brand"),
  );
  assert.equal(
    attribute(brand ?? "", "href"),
    "/",
    `${path}: global wordmark returns to the global homepage`,
  );
  return links;
}

function checkCompanyMetrics(html, market) {
  const copy = getAgencyProofCopy(market.id);
  const section = html.match(
    /<section\b[^>]*class="agency-metrics"[^>]*>([\s\S]*?)<\/section>/,
  )?.[1];
  assert.ok(section, `${market.id}: company figures render server-side`);
  assert.ok(visibleText(section).includes(copy.title));
  assert.ok(visibleText(section).includes(copy.reportedNote));
  const labels = [...section.matchAll(/<dt\b[^>]*>([\s\S]*?)<\/dt>/g)];
  const values = [...section.matchAll(/<dd\b[^>]*>([\s\S]*?)<\/dd>/g)];
  assert.equal(labels.length, 4, `${market.id}: four named company measures`);
  assert.equal(values.length, 4);
  AGENCY_METRICS.forEach((metric, index) => {
    assert.equal(visibleText(labels[index][1]), copy.labels[metric.id]);
    assert.equal(
      decode(values[index][1].replace(/<[^>]*>/g, "")),
      `${formatAgencyMetric(metric, market.locale)}${metric.atLeast ? "+" : ""}`,
      `${market.id}: exact agency figure with native grouping and qualifier`,
    );
  });
  assert.equal(tags(section, "a").length, 0);
  assert.equal(tags(section, "button").length, 0);
  assert.ok(
    !/"(?:numberOfEmployees|aggregateRating|ratingValue)"/.test(
      JSON.stringify(entities(html)),
    ),
    `${market.id}: company-reported figures are not promoted into verified proof`,
  );
  assert.ok(
    html.indexOf('class="agency-metrics"') < html.indexOf('id="services"'),
    `${market.id}: agency figures precede service details`,
  );
  assert.ok(
    html.indexOf('class="visual-guide-grid"') <
      html.indexOf('class="visual-media"'),
    `${market.id}: external platform reporting stays in the resource context`,
  );
}

function checkMarketFootprint(html, market) {
  const copy = getAgencyReachCopy(market.id);
  const section = html.match(
    /<section\b[^>]*class="agency-reach"[^>]*>([\s\S]*?)<\/section>/,
  )?.[1];
  assert.ok(section, `${market.id}: market footprint renders server-side`);
  assert.ok(visibleText(section).includes(copy.title));
  const links = tags(section, "a");
  assert.equal(links.length, agencyMarkets.length);
  for (const target of agencyMarkets) {
    assert.ok(visibleText(section).includes(copy.marketLabels[target.id]));
    assert.ok(
      links.some(
        (link) =>
          attribute(link, "href") === `${centralOrigin}/markets/${target.id}`,
      ),
      `${market.id}: ${target.id} uses the working central market context`,
    );
  }
  const current = links.filter(
    (link) => attribute(link, "aria-current") === "page",
  );
  assert.equal(current.length, 1);
  assert.equal(
    attribute(current[0], "href"),
    `${centralOrigin}/markets/${market.id}`,
  );
  assert.ok(!section.includes("germany"));
}

async function checkGlobalGuidePage(catalog, page) {
  const path = globalEditorialHref(page.kind, page.id);
  assert.equal(
    path,
    page.kind === "blog" ? "/guides" : `/guides/${page.id}`,
    "Global guide URLs must retain their neutral route contract",
  );
  const content =
    page.kind === "blog"
      ? catalog.blog
      : catalog.guides.find((guide) => guide.id === page.id);
  assert.ok(content, `${path}: shared English content exists`);
  const canonicalUrl = centralOrigin + path;
  const response = await dispatch(`${canonicalUrl}?utm_source=compiled-qa`);
  assert.equal(response.status, 200, `${path}: compiled global guide renders`);
  const html = await response.text();
  assert.match(
    attribute(tags(html, "html")[0] ?? "", "lang") ?? "",
    /^en(?:-|$)/,
    `${path}: shared content renders in English`,
  );
  assert.equal(title(html), `${content.title} | Onlytop Agency`);
  assert.equal(meta(html, "description"), content.description);
  assert.equal(canonical(html), canonicalUrl);
  assert.equal(meta(html, "og:url"), canonicalUrl);
  assert.equal(
    meta(html, "og:type"),
    page.kind === "article" ? "article" : "website",
  );
  assert.equal(
    tags(html, "link").filter((tag) => attribute(tag, "rel") === "canonical")
      .length,
    1,
    `${path}: exactly one canonical`,
  );
  assert.equal(
    tags(html, "meta").filter((tag) => attribute(tag, "name") === "description")
      .length,
    1,
    `${path}: exactly one description`,
  );
  assert.ok(
    meta(html, "robots").includes("noindex") &&
      response.headers.get("x-robots-tag")?.includes("noindex"),
    `${path}: central resources remain noindexed`,
  );
  assert.deepEqual(
    alternates(html),
    [],
    `${path}: neutral English reading must not claim country equivalents`,
  );
  const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
  assert.equal(headings.length, 1, `${path}: one primary heading`);
  assert.equal(visibleText(headings[0][1]), content.title);
  const text = visibleText(html);
  const links = checkNeutralGlobalLinks(html, path);
  assert.ok(
    tags(html, "a").some(
      (tag) =>
        attribute(tag, "href") === globalEditorialHref("blog") &&
        attribute(tag, "aria-current") === "page",
    ),
    `${path}: the global Guides navigation is active`,
  );
  if (page.kind === "blog") {
    assert.ok(text.includes(content.description));
    for (const id of GUIDE_IDS) {
      const guide = catalog.guides.find((item) => item.id === id);
      assert.ok(guide, `${path}: each guide has shared English content`);
      assert.ok(text.includes(guide.title));
      assert.ok(text.includes(guide.description));
      assert.ok(
        links.includes(globalEditorialHref("article", id)),
        `${path}: ${id} opens its neutral article`,
      );
    }
  } else {
    assert.ok(text.includes(content.lead), `${path}: shared English lead`);
    for (const section of content.sections) {
      assert.ok(text.includes(section.heading), `${path}: section heading`);
      for (const paragraph of section.paragraphs)
        assert.ok(
          text.includes(paragraph),
          `${path}: actual English body copy`,
        );
    }
    for (const item of content.checklist)
      assert.ok(text.includes(item), `${path}: actual English checklist`);
    for (const id of content.relatedGuides)
      assert.ok(
        links.includes(globalEditorialHref("article", id)),
        `${path}: related guide ${id} remains neutral`,
      );
    for (const id of content.relatedServices)
      assert.ok(
        links.includes(globalEditorialHref("service", id)),
        `${path}: related service ${id} remains neutral`,
      );
    const applicationPanel = html.match(
      /<aside\b[^>]*class="[^"]*\bagency-editorial-application\b[^"]*"[^>]*>([\s\S]*?)<\/aside>/,
    )?.[1];
    assert.ok(applicationPanel, `${path}: application status is explicit`);
    assert.ok(
      visibleText(applicationPanel).includes(catalog.labels.applicationNote),
      `${path}: closed applications are explained`,
    );
    assert.deepEqual(
      hrefs(applicationPanel),
      ["/apply"],
      `${path}: application status does not invent a UK market`,
    );
  }
  return path;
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
    checkCompanyMetrics(html, market);
    checkMarketFootprint(html, market);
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

    // Sharing the English reading pack must not turn a global visitor into a
    // UK enquiry. Exercise the actual SSR artifact and its rendered links.
    const globalGuidePages = [
      { kind: "blog" },
      ...GUIDE_IDS.map((id) => ({ kind: "article", id })),
    ];
    const globalPaths = [];
    for (const page of globalGuidePages)
      globalPaths.push(await checkGlobalGuidePage(ukCatalog, page));
    assert.equal(globalPaths.length, 6);
    const application = await dispatch(`${centralOrigin}/apply`);
    assert.equal(application.status, 200);
    const applicationHtml = await application.text();
    checkNeutralGlobalLinks(applicationHtml, "/apply");
    assert.ok(hrefs(applicationHtml).includes("/services"));
    assert.equal(tags(applicationHtml, "form").length, 0);
    assert.equal(tags(applicationHtml, "input").length, 0);
    assert.ok(
      visibleText(applicationHtml).includes(applicationEn.applicationsClosed),
      "Global application status explains that intake remains closed",
    );
    assert.ok(application.headers.get("x-robots-tag")?.includes("noindex"));
    let isolationChecks = 0;
    for (const market of countries) {
      for (const path of globalPaths) {
        const rejected = await dispatch(
          `https://${market.directoryDomain}${path}`,
        );
        assert.equal(
          rejected.status,
          404,
          `${market.id}: global ${path} must not escape the native route set`,
        );
        assert.ok(rejected.headers.get("x-robots-tag")?.includes("noindex"));
        isolationChecks++;
      }
    }
    console.log(
      `PASS global: all 6 compiled English guide pages, neutral links/status context, self-canonicals/noindex, no country hreflang, and ${isolationChecks} country-host isolation checks.`,
    );

    const adminPage = await dispatch(`${centralOrigin}/agency-admin`);
    assert.equal(adminPage.status, 200, "Dedicated admin page is registered");
    const adminHtml = await adminPage.text();
    assert.equal(title(adminHtml), "Agency admin | Onlytop Agency");
    assert.ok(adminPage.headers.get("x-robots-tag")?.includes("noindex"));
    assert.ok(adminPage.headers.get("cache-control")?.includes("no-store"));
    assert.equal(adminPage.headers.get("referrer-policy"), "no-referrer");

    // Missing sessions must be rejected before credentials or external data
    // are consulted. This harness deliberately has no private Auth binding.
    const privatePaths = [
      "/session",
      "/applications",
      "/applications/11111111-1111-4111-8111-111111111111",
      "/applications/11111111-1111-4111-8111-111111111111/photos/22222222-2222-4222-8222-222222222222",
    ];
    for (const path of privatePaths) {
      const response = await dispatch(
        `${centralOrigin}/api/agency-admin${path}`,
      );
      assert.equal(response.status, 401, `Unauthenticated admin ${path}`);
      assert.ok(response.headers.get("cache-control")?.includes("no-store"));
      assert.equal(response.headers.get("referrer-policy"), "no-referrer");
      assert.equal((await response.json()).code, "unauthorized");
    }
    const crossSite = await mf.dispatchFetch(
      `${centralOrigin}/api/agency-admin/login`,
      {
        method: "POST",
        headers: {
          origin: "https://unrelated.example",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          email: "mock@example.invalid",
          password: "unused",
        }),
      },
    );
    assert.equal(crossSite.status, 403);
    assert.equal(crossSite.headers.has("set-cookie"), false);

    for (const path of [
      "/admin",
      "/%61dmin",
      "/%5fserverFn/private",
      "/%61pi/creators",
    ])
      assert.equal(
        (await dispatch(centralOrigin + path)).status,
        404,
        `Inherited/encoded route stays unavailable: ${path}`,
      );
    for (const market of countries)
      for (const path of ["/agency-admin", "/api/agency-admin/session"])
        assert.equal(
          (await dispatch(`https://${market.directoryDomain}${path}`)).status,
          404,
          `${market.id}: dedicated admin remains central-only`,
        );
    console.log(
      "PASS admin: private central page/API registration, authorization before external access, no-store/noindex/referrer, cross-site cookie safety, encoded legacy isolation and country-host exclusion.",
    );
  }
  assert.deepEqual(
    outbound,
    [],
    "Agency rendering must not depend on external APIs or directory data",
  );
  console.log(
    probe
      ? "Compiled HTTPS harness probe completed."
      : "All 84 compiled country agency pages and 6 neutral global guide pages passed without external network access.",
  );
} finally {
  await mf.dispose();
}
