import { pathToFileURL } from "node:url";
import { AGENCY_ORIGIN } from "../src/agency/domains.ts";
import { agencyMarkets } from "../src/agency/markets.ts";
import {
  agencyEditorialHref,
  agencyEditorialRoutes,
} from "../src/agency/editorial/paths.ts";
import { globalEditorialHref } from "../src/agency/editorial/global-paths.ts";

// Public-only GET probes. No credentials, submissions, private APIs or database
// introspection belong in this process. fetch retains normal TLS verification.
export const HEALTH_LIMITS = Object.freeze({
  concurrency: 4,
  requestTimeoutMs: 12_000,
  totalTimeoutMs: 90_000,
  responseBytes: 1024 * 1024,
});
const APPROVED_HOSTS = new Set([
  "onlytopagency.com",
  "onlytopagencyargentina.com",
  "onlytopagencyellada.com",
  "onlytopagencypolska.com",
  "onlytopagencyromania.com",
  "onlytopagencyukraine.com",
]);
const validXmlCodePoint = (value) =>
  [9, 10, 13].includes(value) ||
  (value >= 0x20 && value <= 0xd7ff) ||
  (value >= 0xe000 && value <= 0xfffd) ||
  (value >= 0x10000 && value <= 0x10ffff);
const xmlCharacter = (value) => {
  if (!validXmlCodePoint(value))
    throw new Error("Invalid XML character reference.");
  return String.fromCodePoint(value);
};
const unescapeXml = (value) =>
  value
    .replace(/&#x([\da-f]+);/gi, (_, code) => xmlCharacter(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => xmlCharacter(Number(code)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const attr = (tag, name) => {
  const match = tag.match(
    new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"),
  );
  return match ? unescapeXml(match[1] ?? match[2]) : undefined;
};
const cleanText = (value = "") =>
  unescapeXml(value.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};
const indexable = (headers) =>
  !/\b(?:noindex|none)\b/i.test(headers.get("x-robots-tag") ?? "");

export function healthSites() {
  const sites = [
    {
      key: "global",
      origin: AGENCY_ORIGIN,
      lang: "en",
      requiredPaths: [
        "/",
        ...agencyEditorialRoutes("united-kingdom").map(({ kind, id }) =>
          globalEditorialHref(kind, id),
        ),
      ],
    },
    ...agencyMarkets
      .filter((market) => market.directoryDomain)
      .map((market) => ({
        key: market.id,
        origin: `https://${market.directoryDomain}`,
        lang: market.locale,
        requiredPaths: [
          "/",
          ...agencyEditorialRoutes(market.id).map(({ kind, id }) =>
            agencyEditorialHref(market.id, kind, id, true),
          ),
        ],
      })),
  ];
  assert(sites.length === 6, "Review the six-site monitoring allowlist.");
  const seen = new Set();
  for (const site of sites) {
    const url = new URL(site.origin);
    assert(
      url.protocol === "https:" &&
        APPROVED_HOSTS.has(url.hostname) &&
        url.origin === site.origin &&
        !seen.has(url.hostname),
      "Only approved canonical .com sites may be monitored.",
    );
    seen.add(url.hostname);
  }
  return sites;
}

// Parse the app's small sitemap XML subset without a DTD, entity expansion or
// external parser/networking. Enforce well-formed nesting and sitemap elements,
// rather than accepting a 200 HTML error page or a few matching <loc> strings.
export function sitemapLocations(source) {
  const xml = source.replace(/^\uFEFF/, "").trim();
  assert(
    [...xml].every((character) => validXmlCodePoint(character.codePointAt(0))),
    "Invalid XML characters.",
  );
  assert(
    !/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[\da-f]+;)/i.test(xml),
    "Invalid XML entity.",
  );
  // Validate numeric references in every attribute/text node before parsing;
  // even ignored metadata must not contain forbidden XML characters.
  for (const [reference] of xml.matchAll(/&#(?:x[\da-f]+|\d+);/gi))
    unescapeXml(reference);
  const tokens =
    xml.match(/<\?xml[\s\S]*?\?>|<!--[\s\S]*?-->|<[^>]+>|[^<]+/g) ?? [];
  assert(tokens.join("") === xml, "Malformed sitemap XML.");
  const stack = [];
  const leaves = new Set(["loc", "lastmod", "changefreq", "priority"]);
  const locations = [];
  let roots = 0;
  let leafText = "";
  let seenLoc = false;
  let declaration = false;
  for (const token of tokens) {
    if (token.startsWith("<?xml")) {
      assert(
        !roots &&
          !stack.length &&
          !declaration &&
          /^<\?xml\s+version\s*=\s*(?:"1\.0"|'1\.0')(?:\s+encoding\s*=\s*(?:"UTF-8"|'UTF-8'))?(?:\s+standalone\s*=\s*(?:"(?:yes|no)"|'(?:yes|no)'))?\s*\?>$/i.test(
            token,
          ),
        "Invalid XML declaration.",
      );
      declaration = true;
      continue;
    }
    if (token.startsWith("<!--")) {
      assert(!token.slice(4, -3).includes("--"), "Invalid XML comment.");
      continue;
    }
    if (!token.startsWith("<")) {
      if (leaves.has(stack.at(-1))) leafText += token;
      else assert(!token.trim(), "Unexpected sitemap text.");
      continue;
    }
    const match = token.match(/^<(\/)?([A-Za-z_][\w:.-]*)([\s\S]*?)(\/?)>$/);
    assert(match, "Malformed XML tag.");
    const [, closing, name, attributes, selfClosing] = match;
    if (closing) {
      assert(
        !attributes.trim() && !selfClosing && stack.pop() === name,
        "Mismatched sitemap tags.",
      );
      if (leaves.has(name)) {
        const value = unescapeXml(leafText.trim());
        if (name === "loc") {
          assert(value && !seenLoc, "Each sitemap URL needs one location.");
          locations.push(value);
          seenLoc = true;
        } else if (name === "lastmod")
          assert(Number.isFinite(Date.parse(value)), "Invalid sitemap date.");
        else if (name === "priority")
          assert(
            value && Number(value) >= 0 && Number(value) <= 1,
            "Invalid sitemap priority.",
          );
        else if (name === "changefreq")
          assert(
            [
              "always",
              "hourly",
              "daily",
              "weekly",
              "monthly",
              "yearly",
              "never",
            ].includes(value),
            "Invalid sitemap frequency.",
          );
      }
      if (name === "url") assert(seenLoc, "Missing sitemap location.");
      continue;
    }
    const names = new Set();
    const rest = attributes.replace(
      /\s+([A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g,
      (_, name, doubleQuoted, singleQuoted) => {
        assert(!names.has(name), "Duplicate XML attribute.");
        assert(
          !(doubleQuoted ?? singleQuoted).includes("<"),
          "Invalid XML attribute.",
        );
        names.add(name);
        return "";
      },
    );
    assert(
      !rest.trim() && !selfClosing,
      "Invalid sitemap attributes or empty element.",
    );
    const parent = stack.at(-1);
    if (name === "urlset") {
      assert(!parent && roots++ === 0, "Invalid sitemap root.");
      assert(
        attr(token, "xmlns") === "http://www.sitemaps.org/schemas/sitemap/0.9",
        "Invalid sitemap namespace.",
      );
    } else if (name === "url") {
      assert(parent === "urlset", "Invalid sitemap URL nesting.");
      seenLoc = false;
    } else
      assert(
        leaves.has(name) && parent === "url",
        "Unexpected sitemap element.",
      );
    stack.push(name);
    leafText = "";
  }
  assert(
    roots === 1 && !stack.length && locations.length,
    "Incomplete sitemap XML.",
  );
  return locations;
}

function nonpublic(path) {
  let decoded;
  try {
    decoded = decodeURIComponent(path);
  } catch {
    return true;
  }
  return (
    /^\/(?:api|admin|agency-admin|apply|privacy|terms|demo|application)(?:\/|$)/i.test(
      decoded,
    ) || /^\/markets\//i.test(decoded)
  );
}
export function validatePublicResponse(site, kind, status, headers, body) {
  const type = headers.get("content-type") ?? "";
  if (kind === "www") {
    assert([301, 308].includes(status), "www must permanently redirect.");
    const target = new URL(
      headers.get("location") ?? "",
      `https://www.${new URL(site.origin).hostname}/`,
    );
    assert(
      target.href === `${site.origin}/`,
      "www redirect must target its approved HTTPS apex.",
    );
    return { target: target.href };
  }
  assert(status === 200, "Expected HTTP 200.");
  assert(indexable(headers), "Public crawler/page response is noindexed.");
  if (kind === "home") {
    assert(type.includes("text/html"), "Homepage must be HTML.");
    const html = body.match(/<html\b[^>]*>/i)?.[0] ?? "";
    const lang = attr(html, "lang")?.toLowerCase();
    assert(
      lang === site.lang.toLowerCase(),
      "Homepage language does not match its site.",
    );
    const title = cleanText(
      body.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1],
    );
    const headings = [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(
      (match) => cleanText(match[1]),
    );
    assert(
      title.includes("Onlytop") &&
        headings.length === 1 &&
        /OnlyFans/i.test(headings[0]),
      "Missing agency title or single native H1.",
    );
    const canonicals = [...body.matchAll(/<link\b[^>]*>/gi)]
      .map((match) => match[0])
      .filter((tag) => attr(tag, "rel") === "canonical")
      .map((tag) => attr(tag, "href"));
    assert(
      canonicals.length === 1 && canonicals[0] === `${site.origin}/`,
      "Homepage canonical is not its HTTPS apex.",
    );
    for (const [tag] of body.matchAll(/<meta\b[^>]*>/gi))
      if (attr(tag, "name")?.toLowerCase() === "robots")
        assert(
          !/\b(?:noindex|none)\b/i.test(attr(tag, "content") ?? ""),
          "Homepage meta robots blocks indexing.",
        );
    return { lang, title, h1: headings[0] };
  }
  if (kind === "robots") {
    assert(type.includes("text/plain"), "Robots must be plain text.");
    const declarations = body
      .split(/\r?\n/)
      .map((line) => line.replace(/#.*/, "").trim())
      .filter((line) => /^sitemap\s*:/i.test(line))
      .map((line) => line.replace(/^sitemap\s*:\s*/i, ""));
    assert(
      declarations.length === 1 &&
        declarations[0] === `${site.origin}/sitemap.xml`,
      "Robots sitemap does not match its site.",
    );
    let agents = [],
      directives = false;
    for (const raw of body.split(/\r?\n/)) {
      const line = raw.replace(/#.*/, "").trim();
      const match = line.match(/^([^:]+):\s*(.*)$/);
      if (!match) continue;
      const key = match[1].toLowerCase(),
        value = match[2].trim();
      if (key === "user-agent") {
        if (directives) agents = [];
        agents.push(value.toLowerCase());
        directives = false;
      } else {
        directives = true;
        assert(
          !(agents.includes("*") && key === "disallow" && value === "/"),
          "Robots blocks public crawling.",
        );
      }
    }
    return { sitemap: `${site.origin}/sitemap.xml` };
  }
  assert(
    kind === "sitemap" && /(?:application|text)\/xml/.test(type),
    "Sitemap must be XML.",
  );
  const locations = sitemapLocations(body);
  const paths = new Set();
  for (const location of locations) {
    const url = new URL(location);
    assert(
      url.origin === site.origin &&
        !url.search &&
        !url.hash &&
        !url.username &&
        !url.password &&
        !nonpublic(url.pathname),
      "Sitemap contains a foreign, retired or nonpublic URL.",
    );
    assert(!paths.has(url.pathname), "Sitemap contains duplicate URLs.");
    paths.add(url.pathname);
  }
  assert(
    site.requiredPaths.every((path) => paths.has(path)),
    "Sitemap omits a public source route.",
  );
  const article = [...paths].some((path) => /^\/insights\/[^/]+$/.test(path));
  assert(
    !paths.has("/insights") || article,
    "An empty journal index must stay out of the sitemap.",
  );
  assert(
    !article || paths.has("/insights"),
    "Published articles need their journal index.",
  );
  return { urls: locations.length };
}

async function boundedText(response, maximum) {
  const declared = Number(response.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maximum) {
    await response.body?.cancel();
    throw new Error("Public response exceeds the byte limit.");
  }
  const reader = response.body?.getReader();
  if (!reader) return "";
  const parts = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      assert(size <= maximum, "Public response exceeds the byte limit.");
      parts.push(value);
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const part of parts) {
    bytes.set(part, offset);
    offset += part.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export async function checkAgencyHealth({
  fetcher = globalThis.fetch,
  now = Date.now,
  timeoutMs = HEALTH_LIMITS.requestTimeoutMs,
  totalMs = HEALTH_LIMITS.totalTimeoutMs,
  maximumBytes = HEALTH_LIMITS.responseBytes,
} = {}) {
  const sites = healthSites();
  const jobs = sites.flatMap((site) =>
    ["home", "robots", "sitemap", "www"].map((kind) => ({
      site,
      kind,
      url:
        kind === "www"
          ? `https://www.${new URL(site.origin).hostname}/`
          : `${site.origin}${kind === "home" ? "/" : `/${kind === "robots" ? "robots.txt" : "sitemap.xml"}`}`,
    })),
  );
  const deadline = now() + Math.min(totalMs, HEALTH_LIMITS.totalTimeoutMs);
  const results = new Array(jobs.length);
  let cursor = 0;
  async function worker() {
    while (cursor < jobs.length) {
      const index = cursor++,
        { site, kind, url } = jobs[index];
      const started = now();
      try {
        const remaining = deadline - started;
        assert(remaining > 0, "Public health check deadline reached.");
        const response = await fetcher(url, {
          method: "GET",
          redirect: "manual",
          credentials: "omit",
          signal: AbortSignal.timeout(
            Math.max(
              1,
              Math.min(timeoutMs, HEALTH_LIMITS.requestTimeoutMs, remaining),
            ),
          ),
          headers: {
            accept:
              kind === "home"
                ? "text/html"
                : kind === "sitemap"
                  ? "application/xml"
                  : "text/plain",
            "user-agent": "Onlytop-Public-Health/1.0",
          },
        });
        const text =
          kind === "www"
            ? ""
            : await boundedText(
                response,
                Math.min(maximumBytes, HEALTH_LIMITS.responseBytes),
              );
        if (kind === "www") await response.body?.cancel();
        const detail = validatePublicResponse(
          site,
          kind,
          response.status,
          response.headers,
          text,
        );
        results[index] = {
          site: site.key,
          check: kind,
          ok: true,
          status: response.status,
          elapsedMs: now() - started,
          ...detail,
        };
      } catch (error) {
        results[index] = {
          site: site.key,
          check: kind,
          ok: false,
          elapsedMs: now() - started,
          error:
            error?.name === "TimeoutError" || error?.name === "AbortError"
              ? "Public request timed out."
              : error instanceof Error
                ? error.message
                : "Public check failed.",
        };
      }
    }
  }
  await Promise.all(Array.from({ length: HEALTH_LIMITS.concurrency }, worker));
  return {
    ok: results.every((result) => result.ok),
    sites: sites.length,
    checks: results.length,
    getOnly: true,
    authenticated: false,
    results,
  };
}

async function main() {
  assert(
    process.argv.slice(2).length === 0,
    "Usage: node scripts/check-agency-health.mjs",
  );
  const report = await checkAgencyHealth();
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) process.exitCode = 1;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().catch((error) => {
    console.error(
      error instanceof Error ? error.message : "Public health check failed.",
    );
    process.exitCode = 1;
  });
