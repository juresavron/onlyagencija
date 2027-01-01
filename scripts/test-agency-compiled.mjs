import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Miniflare, Log, LogLevel } from "miniflare";
import { agencyMarkets } from "../src/agency/markets.ts";
import {
  INDEXABLE_AGENCY_MARKETS,
  promotedMarkets,
} from "../src/agency/seo-release.ts";
import {
  agencyEditorialHref,
  agencyEditorialRoutes,
} from "../src/agency/editorial/paths.ts";
import {
  globalEditorialHref,
  resolveGlobalGuidePath,
} from "../src/agency/editorial/global-paths.ts";
import { GUIDE_IDS } from "../src/agency/editorial/types.ts";
import { applicationEn } from "../src/agency/locales/application-en.ts";
import { PUBLIC_APPLICATIONS_OPEN } from "../src/agency/application-release.ts";
import {
  AGENCY_METRICS,
  formatAgencyMetric,
} from "../src/agency/visual/agency-metrics.ts";
import { getAgencyProofCopy } from "../src/agency/visual/agency-proof-copy.ts";
import { getAgencyReachCopy } from "../src/agency/visual/agency-reach-copy.ts";
import { getRecruitmentCopy } from "../src/agency/visual/recruitment-copy.ts";
import {
  getTestimonialsCopy,
  TESTIMONIALS,
} from "../src/agency/visual/testimonials.ts";
import {
  getResultsCopy,
  resultStatements,
  statementAmount,
  statementPeriod,
} from "../src/agency/visual/results-copy.ts";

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
const centralOrigin = "https://onlytopagency.com";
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
  if (!active) return [];
  const peers = countries
    .filter((peer) => promotedMarkets.includes(peer.id))
    .map((peer) => ({
      locale: peer.locale,
      href: `https://${peer.directoryDomain}${page ? agencyEditorialHref(peer.id, page.kind, page.id) : "/"}`,
    }));
  if (page) {
    peers.push({
      locale: "en",
      href: centralOrigin + globalEditorialHref(page.kind, page.id),
    });
  } else {
    peers.push(
      { locale: "en", href: `${centralOrigin}/` },
      { locale: "x-default", href: `${centralOrigin}/` },
    );
  }
  return peers;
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
  assert.deepEqual(
    alternates(html),
    expectedAlternates(active && promotedMarkets.includes(market.id), page),
  );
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

const recruitmentScopePatterns = {
  argentina: /tres incorporaciones para toda Onlytop Agency/i,
  spain: /tres incorporaciones para toda Onlytop Agency/i,
  ukraine: /три місця для всієї Onlytop Agency/i,
  romania: /trei locuri pentru întreaga Onlytop Agency/i,
  portugal: /três lugares para toda a Onlytop Agency/i,
  poland: /trzy miejsca w całej Onlytop Agency/i,
  greece: /τρία νέα μοντέλα συνολικά για το πρακτορείο/i,
  "united-kingdom": /three new models across Onlytop Agency/i,
};

function checkRecruitment(html, market) {
  const section = html.match(
    /<section\b[^>]*class="[^"]*\bvisual-closing\b[^"]*"[^>]*>([\s\S]*?)<\/section>/,
  )?.[1];
  const advertised = tags(section ?? "", "div").some((tag) =>
    attribute(tag, "class")?.split(/\s+/).includes("agency-recruitment"),
  );
  if (!PUBLIC_APPLICATIONS_OPEN) {
    assert.equal(
      advertised,
      false,
      "Closed intake must not advertise openings",
    );
    return;
  }
  const copy = getRecruitmentCopy(market.id);
  assert.ok(section, `${market.id}: open recruitment is visible in SSR`);
  assert.ok(
    advertised,
    `${market.id}: opening belongs to the recruitment panel`,
  );
  assert.ok(visibleText(section).includes(copy.title));
  assert.ok(visibleText(section).includes(copy.description));
  assert.match(
    visibleText(section),
    /2026/,
    "A dated notice must not imply live availability",
  );
  assert.match(
    visibleText(section),
    recruitmentScopePatterns[market.id],
    `${market.id}: three places are agency-wide, not a country allocation`,
  );
  assert.ok(
    !/\bdata-countdown(?:\s|=)|\brole="timer"|\d{1,2}:\d{2}:\d{2}/i.test(
      section,
    ),
    `${market.id}: the approved opening is not a fabricated live countdown`,
  );
  const expectedHref = `/apply?market=${market.id}`;
  assert.ok(
    hrefs(section).some((href) => href === expectedHref || href === "/apply"),
    `${market.id}: recruitment opens the existing private application journey`,
  );
}

function checkApplicationForm(html, market) {
  const context = market?.id ?? "global";
  const forms = tags(html, "form");
  if (!PUBLIC_APPLICATIONS_OPEN) {
    assert.equal(forms.length, 0, `${context}: closed intake has no form`);
    assert.equal(tags(html, "input").length, 0);
    return;
  }
  assert.equal(forms.length, 1, `${context}: exactly one application form`);
  assert.equal(attribute(forms[0], "action"), "/api/applications");
  assert.equal(attribute(forms[0], "method"), "post");
  const inputs = tags(html, "input");
  for (const name of ["name", "email"]) {
    const input = inputs.find((tag) => attribute(tag, "name") === name);
    assert.ok(input, `${context}: ${name} is registered`);
    assert.ok(/\brequired(?:[\s=>]|$)/.test(input));
    assert.equal(attribute(input, "value") ?? "", "");
  }
  assert.equal(
    attribute(
      inputs.find((tag) => attribute(tag, "name") === "email") ?? "",
      "type",
    ),
    "email",
  );
  const marketInput = inputs.find((tag) => attribute(tag, "name") === "market");
  assert.equal(attribute(marketInput ?? "", "type"), "hidden");
  assert.equal(attribute(marketInput ?? "", "value"), context);
  assert.ok(
    !tags(html, "select").some((tag) => attribute(tag, "name") === "market"),
    `${context}: applicants do not have to choose a market`,
  );
  assert.ok(
    !html.includes('id="application-market"'),
    `${context}: application origin is not presented as a required field`,
  );
  assert.ok(
    !/sb_secret_|service_role|access_token|refresh_token|token_hash/.test(
      visibleText(html),
    ),
    `${context}: no backend credentials are rendered in the application`,
  );
}

const originalStatementHashes = {
  "july-2022":
    "28fe4c9e58a4059a81e282bcc242034b7a7fd36abd6dbaaaa8fb39b2b6d498e8",
  "october-2025-february-2026":
    "8b1446a543116bbe275547f5ae0215bcd2d286c7016a931ee32104f641867b06",
  "june-2022-march-2023":
    "e2dca1bafeb72617951178659b3391563903986c3c482ac829f44598d23ed4f0",
};

async function checkSelectedResults(html, market, origin) {
  const section = html.match(
    /<section\b[^>]*class="agency-results"[^>]*>([\s\S]*?)<\/section>/,
  )?.[1];
  assert.ok(section, `${market.id}: supplied results render server-side`);
  const copy = getResultsCopy(market.id);
  const text = visibleText(section);
  assert.ok(text.includes(copy.title));
  assert.ok(text.includes(copy.description));
  assert.ok(text.includes(copy.note));
  const cards = [...section.matchAll(/<figure\b[^>]*>([\s\S]*?)<\/figure>/g)];
  assert.equal(
    cards.length,
    3,
    `${market.id}: three separate supplied statements`,
  );
  assert.deepEqual(
    resultStatements.map((statement) => statement.netUsd),
    [47913.68, 26656.37, 262471.41],
  );
  assert.deepEqual(
    resultStatements.map(({ from, to, monthly }) => [from, to, monthly]),
    [
      ["2022-07-01", "2022-07-31", true],
      ["2025-10-01", "2026-02-20", false],
      ["2022-06-27", "2023-03-26", false],
    ],
    "Results must retain their supplied periods rather than becoming monthly claims",
  );
  await Promise.all(
    resultStatements.map(async (statement) => {
      const card = cards.find((match) => match[1].includes(statement.src))?.[1];
      assert.ok(
        card,
        `${market.id}: ${statement.id} keeps its own source image`,
      );
      assert.ok(
        visibleText(card).includes(
          visibleText(statementAmount(statement, market.locale)),
        ),
        `${market.id}: ${statement.id} keeps its native net amount`,
      );
      assert.ok(
        visibleText(card).includes(
          visibleText(statementPeriod(statement, market.locale)),
        ),
        `${market.id}: ${statement.id} keeps its supplied period`,
      );
      assert.equal(tags(card, "img").length, 1);
      assert.equal(tags(card, "button").length, 1);
      assert.ok(card.includes('aria-haspopup="dialog"'));
      assert.ok(card.includes('class="agency-result-watermark"'));
      const image = await dispatch(origin + statement.src);
      assert.equal(image.status, 200);
      const hash = createHash("sha256")
        .update(new Uint8Array(await image.arrayBuffer()))
        .digest("hex");
      assert.equal(
        hash,
        originalStatementHashes[statement.id],
        `${market.id}: supplied statement pixels remain original`,
      );
    }),
  );
}

function checkNeutralGlobalLinks(html, path) {
  const links = hrefs(html);
  if (path !== "/apply" || !PUBLIC_APPLICATIONS_OPEN)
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

function checkTestimonials(html, market) {
  const section = html.match(
    /<section\b[^>]*class="agency-testimonials"[^>]*>([\s\S]*?)<\/section>/,
  )?.[1];
  assert.ok(section, `${market.id}: supplied testimonials render server-side`);
  const copy = getTestimonialsCopy(market.id);
  const quotes = [
    ...section.matchAll(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/g),
  ];
  const attributions = [
    ...section.matchAll(/<cite\b[^>]*>([\s\S]*?)<\/cite>/g),
  ];
  assert.equal(quotes.length, 5, `${market.id}: all five supplied statements`);
  assert.deepEqual(
    attributions.map((match) => visibleText(match[1])),
    TESTIMONIALS.map((item) => item.initials),
    `${market.id}: public attribution contains initials only`,
  );
  TESTIMONIALS.forEach((item, index) => {
    assert.equal(visibleText(quotes[index][1]), copy.quotes[item.id]);
  });
  assert.ok(section.includes('href="/agency/photos/COURSE_ASSETS.html"'));
  if (copy.translationNote) {
    assert.ok(visibleText(section).includes(copy.translationNote));
  }
  assert.ok(
    !/"(?:Review|AggregateRating)"/.test(JSON.stringify(entities(html))),
    `${market.id}: no invented review ratings or structured endorsements`,
  );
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
          attribute(link, "href") ===
          (promotedMarkets.includes(target.id)
            ? `https://${target.directoryDomain}/`
            : `${centralOrigin}/markets/${target.id}`),
      ),
      `${market.id}: ${target.id} uses the confirmed market destination`,
    );
  }
  const current = links.filter(
    (link) => attribute(link, "aria-current") === "page",
  );
  assert.equal(current.length, 1);
  assert.equal(
    attribute(current[0], "href"),
    promotedMarkets.includes(market.id)
      ? `https://${market.directoryDomain}/`
      : `${centralOrigin}/markets/${market.id}`,
  );
  assert.ok(!section.includes("germany"));
}

async function checkGlobalGuidePage(catalog, page) {
  const path = globalEditorialHref(page.kind, page.id);
  assert.ok(
    path?.startsWith("/guides"),
    "Global guide URLs must retain their neutral route contract",
  );
  assert.deepEqual(
    resolveGlobalGuidePath(path),
    page,
    "Public slugs resolve to the original guide identity",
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
    meta(html, "robots").startsWith("index, follow") &&
      !response.headers.has("x-robots-tag"),
    `${path}: purchased English resources are indexable`,
  );
  assert.deepEqual(
    alternates(html),
    expectedAlternates(true, page),
    `${path}: English resources only link to equivalent available destinations`,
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
      visibleText(applicationPanel).includes(
        PUBLIC_APPLICATIONS_OPEN
          ? getRecruitmentCopy("united-kingdom").description
          : catalog.labels.applicationNote,
      ),
      `${path}: the current application availability is explained`,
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
    checkTestimonials(html, market);
    checkMarketFootprint(html, market);
    checkRecruitment(html, market);
    await checkSelectedResults(html, market, origin);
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

    assert.deepEqual(
      alternates(html),
      expectedAlternates(active && promotedMarkets.includes(market.id)),
    );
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
    // External networking is blocked: the CMS has no published fixture here,
    // so the noindexed collection must stay out of this source-only sitemap.
    const expectedPaths = [
      "/",
      ...routes.map((page) =>
        agencyEditorialHref(market.id, page.kind, page.id),
      ),
    ];
    assert.equal(new Set(expectedPaths).size, 17);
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
      `PASS ${market.id}: ${1 + routes.length} compiled native source pages, ${expectedPaths.length} sitemap entries, page canonicals/entities, reciprocal alternates, release policy, crawlers and redirects.`,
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
    assert.equal(globalPaths.length, GUIDE_IDS.length + 1);
    const previewPath = globalPaths[1];
    const preview = await dispatch(
      `https://onlytop-agency.worldfans.workers.dev${previewPath}`,
    );
    assert.equal(preview.status, 200);
    const previewHtml = await preview.text();
    assert.ok(meta(previewHtml, "robots").includes("noindex"));
    assert.ok(preview.headers.get("x-robots-tag")?.includes("noindex"));
    assert.equal(canonical(previewHtml), centralOrigin + previewPath);
    const application = await dispatch(`${centralOrigin}/apply`);
    assert.equal(application.status, 200);
    const applicationHtml = await application.text();
    checkNeutralGlobalLinks(applicationHtml, "/apply");
    checkApplicationForm(applicationHtml);
    if (!PUBLIC_APPLICATIONS_OPEN) {
      assert.ok(hrefs(applicationHtml).includes("/services"));
      assert.ok(
        visibleText(applicationHtml).includes(applicationEn.applicationsClosed),
        "Global application status explains that intake remains closed",
      );
    }
    assert.ok(application.headers.get("x-robots-tag")?.includes("noindex"));
    assert.ok(application.headers.get("cache-control")?.includes("no-store"));
    assert.equal(canonical(applicationHtml), `${centralOrigin}/apply`);
    assert.deepEqual(alternates(applicationHtml), []);
    for (const market of agencyMarkets) {
      const application = await dispatch(
        `${centralOrigin}/apply?market=${market.id}`,
      );
      assert.equal(application.status, 200);
      const html = await application.text();
      assert.equal(
        attribute(tags(html, "html")[0] ?? "", "lang"),
        market.locale,
      );
      assert.equal(canonical(html), `${centralOrigin}/apply`);
      assert.deepEqual(alternates(html), []);
      assert.ok(application.headers.get("x-robots-tag")?.includes("noindex"));
      assert.ok(application.headers.get("cache-control")?.includes("no-store"));
      checkApplicationForm(html, market);
    }
    for (const [market, path] of [
      [
        agencyMarkets.find((market) => market.id === "united-kingdom"),
        "/markets/united-kingdom",
      ],
      [agencyMarkets.find((market) => market.id === "united-kingdom"), "/"],
    ]) {
      const homepage = await dispatch(centralOrigin + path);
      assert.equal(homepage.status, 200);
      const homepageHtml = await homepage.text();
      assert.deepEqual(
        alternates(homepageHtml),
        expectedAlternates(path === "/"),
      );
      checkRecruitment(homepageHtml, market);
      checkTestimonials(homepageHtml, market);
      await checkSelectedResults(homepageHtml, market, centralOrigin);
    }
    const readAttempt = await dispatch(`${centralOrigin}/api/applications`);
    assert.equal(
      readAttempt.status,
      405,
      "Public application data cannot be read",
    );
    assert.equal(readAttempt.headers.get("allow"), "POST");
    const invalidApplication = await mf.dispatchFetch(
      `${centralOrigin}/api/applications`,
      {
        method: "POST",
        headers: { origin: centralOrigin, "content-type": "application/json" },
        body: "{}",
      },
    );
    assert.equal(
      invalidApplication.status,
      PUBLIC_APPLICATIONS_OPEN ? 400 : 503,
      "The intake route follows the release gate and rejects invalid data before persistence",
    );
    assert.ok(
      invalidApplication.headers.get("cache-control")?.includes("no-store"),
    );
    if (PUBLIC_APPLICATIONS_OPEN) {
      const rejection = await invalidApplication.json();
      assert.ok(rejection.fields?.name && rejection.fields?.email);
    }
    console.log(
      `PASS applications: global and all 8 native contexts follow the ${PUBLIC_APPLICATIONS_OPEN ? "open" : "closed"} intake policy; canonical/noindex, context isolation, private API reads and invalid-payload rejection pass without persistence.`,
    );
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
      `PASS global: all ${globalPaths.length} compiled English guide pages, neutral links/status context, self-canonicals/indexable main domain, reciprocal released hreflang, and ${isolationChecks} country-host isolation checks.`,
    );

    const adminPage = await dispatch(`${centralOrigin}/admin`);
    const oldAdmin = await dispatch(
      `${centralOrigin}/agency-admin?section=content`,
    );
    assert.equal(oldAdmin.status, 301);
    assert.equal(
      oldAdmin.headers.get("location"),
      `${centralOrigin}/admin?section=content`,
    );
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
      "/admin/orders",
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
      for (const path of [
        "/admin",
        "/agency-admin",
        "/api/agency-admin/session",
      ])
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
      : `All ${countries.reduce((total, market) => total + 1 + agencyEditorialRoutes(market.id).length, 0)} compiled country agency pages and ${GUIDE_IDS.length + 1} neutral global guide pages passed without external network access.`,
  );
} finally {
  await mf.dispose();
}
