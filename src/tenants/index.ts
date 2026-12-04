import type { SiteConfig } from "./types";
import { gr } from "./gr";
import { ba } from "./ba";
import { rs } from "./rs";
import { hr } from "./hr";
import { it } from "./it";
import { gb } from "./gb";
import { ie } from "./ie";
import { sct } from "./sct";
import { de } from "./de";
import { at } from "./at";
import { ch } from "./ch";
import { es } from "./es";
import { mx } from "./mx";
import { fr } from "./fr";
import { pl } from "./pl";
import { nl } from "./nl";
import { cz } from "./cz";
import { dk } from "./dk";
import { fi } from "./fi";
import { pt } from "./pt";
import { au } from "./au";
import { nz } from "./nz";
import { no } from "./no";
import { se } from "./se";
import { be } from "./be";

export type { SiteConfig, InternalRouteKey } from "./types";

/** All tenants, keyed by tenant key. Adding a country = adding one entry. */
export const TENANTS: Record<string, SiteConfig> = {
  gr,
  ba,
  rs,
  hr,
  it,
  gb,
  ie,
  sct,
  de,
  at,
  ch,
  es,
  mx,
  fr,
  pl,
  nl,
  cz,
  dk,
  fi,
  pt,
  au,
  nz,
  no,
  se,
  be,
};

/**
 * The tenant that development / preview hosts resolve to. Production hosts
 * must match a tenant domain exactly — there is deliberately NO production
 * fallback: a misconfigured domain silently rendering another tenant's
 * canonicals would be the worst available bug, so unknown hosts get null
 * (callers respond 404).
 */
export const DEV_TENANT: SiteConfig = gr;

const DEV_HOST_PATTERNS: RegExp[] = [
  /^localhost(:\d+)?$/i,
  /^127\.0\.0\.1(:\d+)?$/i,
  /\.workers\.dev$/i,
  /\.netlify\.app$/i,
];

const byHost = new Map<string, SiteConfig>();
for (const t of Object.values(TENANTS)) {
  byHost.set(t.domain, t);
  byHost.set(`www.${t.domain}`, t);
}

/**
 * Resolve the tenant for a request Host header (or client hostname).
 * Returns null for unknown production hosts — the caller must 404.
 */
export function resolveTenant(
  host: string | null | undefined,
): SiteConfig | null {
  if (!host) return null;
  const h = host.trim().toLowerCase();
  const bare = h.replace(/:\d+$/, "");
  const exact = byHost.get(bare) ?? byHost.get(h);
  if (exact) return exact;
  if (DEV_HOST_PATTERNS.some((re) => re.test(h))) return DEV_TENANT;
  return null;
}

const routeEntries = new WeakMap<object, [string, string][]>();
function entriesFor(tenant: SiteConfig): [string, string][] {
  let entries = routeEntries.get(tenant.routeSlugs);
  if (!entries) {
    entries = Object.entries(tenant.routeSlugs);
    routeEntries.set(tenant.routeSlugs, entries);
  }
  return entries;
}

/** Map an internal route path to the tenant's localized public path. */
export function localizedPath(
  tenant: SiteConfig,
  internalPath: string,
): string {
  if (internalPath === "/") return "/";
  for (const [key, slug] of entriesFor(tenant)) {
    if (key === "/") continue;
    if (internalPath === key) return slug;
    if (internalPath.startsWith(`${key}/`))
      return slug + internalPath.slice(key.length);
  }
  return internalPath;
}

/** Map a tenant-localized public path back to the internal route path. */
export function internalPath(tenant: SiteConfig, publicPath: string): string {
  if (publicPath === "/") return "/";
  for (const [key, slug] of entriesFor(tenant)) {
    if (slug === "/") continue;
    if (publicPath === slug) return key;
    if (publicPath.startsWith(`${slug}/`))
      return key + publicPath.slice(slug.length);
  }
  return publicPath;
}
