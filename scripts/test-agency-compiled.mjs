import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Miniflare, Log, LogLevel } from "miniflare";
import { agencyMarkets } from "../src/agency/markets.ts";
import { INDEXABLE_AGENCY_MARKETS } from "../src/agency/seo-release.ts";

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

    const alternates = tags(html, "link").filter(
      (tag) =>
        attribute(tag, "rel") === "alternate" && attribute(tag, "hrefLang"),
    );
    assert.equal(
      alternates.length,
      active
        ? countries.filter((peer) => INDEXABLE_AGENCY_MARKETS.includes(peer.id))
            .length
        : 0,
    );
    const entities = [
      ...html.matchAll(
        /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
      ),
    ].map((match) => JSON.parse(match[1]));
    assert.ok(
      entities.some(
        (entity) =>
          entity["@type"] === "Organization" &&
          entity["@id"] === `${centralOrigin}/#organization`,
      ),
    );
    assert.ok(
      entities.some(
        (entity) =>
          entity["@type"] === "WebSite" &&
          entity.url === `${origin}/` &&
          entity.inLanguage === locale.locale,
      ),
    );
    assert.ok(
      entities.some(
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
    assert.deepEqual(locations, active ? [`${origin}/`] : []);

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
      `PASS ${market.id}: compiled HTTPS SSR, native metadata/entities, release policy, crawlers and redirects.`,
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
      : "All seven compiled country agency checks passed without external network access.",
  );
} finally {
  await mf.dispose();
}
