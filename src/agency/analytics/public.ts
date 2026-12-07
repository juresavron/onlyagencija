import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { resolveAgencyHost } from "../hosts";
import { agencyLocaleMarket } from "../locale";
import { resolveEditorialPath } from "../editorial/paths";
import { resolveGlobalGuidePath } from "../editorial/global-paths";
import { EDITORIAL_SERVICE_IDS } from "../editorial/types";
import { INDEXABLE_AGENCY_MARKETS } from "../seo-release";
import { resolveBlogPath } from "../blog/paths";
import { isOnlyworldReferrerHost } from "./onlyworld-sources";
import type {
  AnalyticsPage,
  AnalyticsSource,
  AnalyticsInput,
} from "./contracts";

export function analyticsPageFor(url: URL): AnalyticsPage | undefined {
  const host = resolveAgencyHost(url.hostname);
  if (
    !host ||
    (host.kind === "country" &&
      !INDEXABLE_AGENCY_MARKETS.includes(host.market.id))
  )
    return undefined;
  const path = url.pathname;
  const blogMarket =
    host.kind === "country"
      ? host.market.id
      : (agencyLocaleMarket(host, path, "")?.id ?? "global");
  const blog = resolveBlogPath(
    blogMarket as Parameters<typeof resolveBlogPath>[0],
    path,
  );
  if (blog) return blog.slug ? `blog:${blog.slug}` : "insights";
  if (host.kind === "country") {
    if (path === "/" || path === `/markets/${host.market.id}`) return "home";
    const editorial = resolveEditorialPath(host.market.id, path);
    if (editorial?.kind === "blog") return "guides";
    if (editorial?.kind === "services") return "services";
    if (editorial?.kind === "article")
      return `guide:${editorial.id}` as AnalyticsPage;
    if (editorial?.kind === "service")
      return `service:${editorial.id}` as AnalyticsPage;
    return undefined;
  }
  const staticPages: Record<string, AnalyticsPage> = {
    "/": "home",
    "/services": "services",
    "/approach": "approach",
    "/markets": "markets",
    "/apply": "apply",
    "/privacy": "privacy",
    "/terms": "terms",
  };
  if (staticPages[path]) return staticPages[path];
  const market = agencyLocaleMarket(host, path, "");
  if (market) {
    if (path === `/markets/${market.id}`) return "home";
    const editorial = resolveEditorialPath(market.id, path);
    if (editorial?.kind === "blog") return "guides";
    if (editorial?.kind === "services") return "services";
    if (editorial?.kind === "article")
      return `guide:${editorial.id}` as AnalyticsPage;
    if (editorial?.kind === "service")
      return `service:${editorial.id}` as AnalyticsPage;
  }
  const global = resolveGlobalGuidePath(path);
  if (global?.kind === "blog") return "guides";
  if (global?.id) return `guide:${global.id}`;
  const service = EDITORIAL_SERVICE_IDS.find(
    (id) => path === `/services/${id}`,
  );
  return service ? `service:${service}` : undefined;
}

export function analyticsSourceFor(referrer: string): AnalyticsSource {
  if (!referrer) return "direct";
  let hostname: string;
  try {
    const parsed = new URL(referrer);
    if (!["http:", "https:"].includes(parsed.protocol)) return "other";
    hostname = parsed.hostname.toLowerCase();
  } catch {
    return "other";
  }
  if (resolveAgencyHost(hostname)) return "internal";
  if (isOnlyworldReferrerHost(hostname)) return "onlyworld";
  const matches = (domains: string[]) =>
    domains.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
    );
  if (
    matches([
      "google.com",
      "google.es",
      "google.com.ar",
      "google.pt",
      "google.pl",
      "google.gr",
      "google.ro",
      "google.co.uk",
    ])
  )
    return "google";
  if (matches(["bing.com"])) return "bing";
  if (matches(["duckduckgo.com"])) return "duckduckgo";
  if (matches(["instagram.com"])) return "instagram";
  if (matches(["facebook.com", "fb.com"])) return "facebook";
  if (matches(["tiktok.com"])) return "tiktok";
  if (matches(["youtube.com", "youtu.be"])) return "youtube";
  if (matches(["x.com", "twitter.com", "t.co"])) return "x";
  if (matches(["telegram.org", "t.me"])) return "telegram";
  if (matches(["reddit.com"])) return "reddit";
  return "other";
}

export function agencyAnalyticsPayload(
  url: URL,
  referrer: string,
): AnalyticsInput | undefined {
  const page = analyticsPageFor(url);
  if (!page) return undefined;
  const host = resolveAgencyHost(url.hostname)!;
  const market = agencyLocaleMarket(host, url.pathname, url.search)?.id;
  return {
    page,
    source: analyticsSourceFor(referrer),
    ...(market ? { market: market as AnalyticsInput["market"] } : {}),
  };
}

export function trackingAllowed(
  navigator_: {
    doNotTrack?: string | null;
    globalPrivacyControl?: boolean;
    userAgent?: string;
  },
  dnt?: string | null,
) {
  return (
    navigator_.doNotTrack !== "1" &&
    dnt !== "1" &&
    navigator_.globalPrivacyControl !== true &&
    !/bot|crawler|spider|headless|preview|lighthouse|pagespeed|facebookexternalhit|slurp/i.test(
      navigator_.userAgent ?? "",
    )
  );
}

/** Count only known public pages. No storage, identifiers, form values or URLs. */
export function AgencyPageViewTracking() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const last = useRef<string | null>(null);
  useEffect(() => {
    if (
      last.current === pathname ||
      !trackingAllowed(
        navigator,
        (window as Window & { doNotTrack?: string }).doNotTrack,
      )
    )
      return;
    last.current = pathname;
    const payload = agencyAnalyticsPayload(
      new URL(window.location.href),
      document.referrer,
    );
    if (!payload) return;
    void fetch("/api/agency-events", {
      method: "POST",
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      referrerPolicy: "no-referrer",
      keepalive: true,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => undefined);
  }, [pathname]);
  return null;
}
