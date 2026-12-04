// Shared helpers for tracking edge functions (track-event).
// Keep this module dependency-free except for the Supabase client.
import {
  createClient,
  type SupabaseClient,
} from "https://esm.sh/@supabase/supabase-js@2.45.0";

// ---------------------------------------------------------------------------
// Dynamic per-site origin allowlist.
//
// The network is multi-tenant: allowed origins are the domains in the `sites`
// table (www-insensitive), loaded through the service-role client and cached
// in-module for ~5 minutes. Adding a country never requires redeploying this
// function. Unknown origins are rejected by the callers (no ACAO echo, no
// site_id → no insert).
// ---------------------------------------------------------------------------
const SITE_CACHE_TTL_MS = 5 * 60 * 1000;
let siteIdByHost = new Map<string, string>();
let siteCacheExpires = 0;
let siteCacheInflight: Promise<Map<string, string>> | null = null;

/** hostname (lowercase, no port, no leading www.) -> site id. Lazily refreshed. */
export async function getSiteHostMap(): Promise<Map<string, string>> {
  if (Date.now() < siteCacheExpires && siteIdByHost.size > 0)
    return siteIdByHost;
  if (siteCacheInflight) return siteCacheInflight;
  const client = getServiceClient();
  if (!client) return siteIdByHost; // stale (possibly empty) beats crashing
  siteCacheInflight = (async () => {
    try {
      const { data, error } = await client.from("sites").select("id, domain");
      if (!error && data && data.length > 0) {
        const m = new Map<string, string>();
        for (const s of data as Array<{ id: string; domain: string }>) {
          m.set(
            String(s.domain)
              .toLowerCase()
              .replace(/^www\./, ""),
            String(s.id),
          );
        }
        siteIdByHost = m;
        siteCacheExpires = Date.now() + SITE_CACHE_TTL_MS;
      } else if (error) {
        logError("tracking", "sites_load_failed", {
          code: error.code,
          message: error.message,
        });
      }
    } catch (e) {
      logError("tracking", "sites_load_threw", {
        message: (e as Error)?.message,
      });
    } finally {
      siteCacheInflight = null;
    }
    return siteIdByHost;
  })();
  return siteCacheInflight;
}

export type ResolvedSite = { siteId: string; origin: string };

/**
 * Resolve the tenant site for a request Origin header. Matching is
 * www-insensitive on the hostname; the ORIGINAL origin string is echoed back
 * in CORS headers. Returns null for missing/unknown origins — callers reject.
 */
export async function resolveSiteFromOrigin(
  origin: string | null,
): Promise<ResolvedSite | null> {
  if (!origin) return null;
  let hostname: string;
  try {
    hostname = new URL(origin).hostname.toLowerCase();
  } catch {
    return null;
  }
  const map = await getSiteHostMap();
  const siteId = map.get(hostname.replace(/^www\./, ""));
  return siteId ? { siteId, origin } : null;
}

/**
 * CORS headers echoing a VALIDATED origin. Pass null for rejected/unknown
 * origins — no Access-Control-Allow-Origin is emitted, so browsers block the
 * response.
 */
export function corsHeadersFor(
  allowedOrigin: string | null,
): Record<string, string> {
  return {
    ...(allowedOrigin ? { "Access-Control-Allow-Origin": allowedOrigin } : {}),
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

export const json = (
  body: unknown,
  status = 200,
  cors: Record<string, string> = corsHeadersFor(null),
) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "content-type": "application/json" },
  });

export function str(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  if (!t) return null;
  return t.slice(0, max);
}

export function bool(v: unknown): boolean {
  return v === true;
}

// Shared validators for the tracking edge functions. Kept here so all three
// functions stay in lock-step.
export const SLUG_RE = /^[a-z0-9-]{1,80}$/;
export const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function parseEventId(v: unknown): string | null {
  const s = str(v, 64);
  return s && UUID_RE.test(s) ? s : null;
}

const BOT_RE =
  /bot|crawler|spider|crawling|lighthouse|headless|preview|twitterbot|facebookexternalhit|whatsapp|discordbot|telegrambot|slackbot|applebot|petalbot|yandex|bingpreview|ahrefs|semrush|mj12|dotbot|pingdom|gtmetrix|chrome-lighthouse/i;

export function isBotUA(ua: string | null): boolean {
  if (!ua) return false;
  return BOT_RE.test(ua);
}

function isPrivateIp(ip: string): boolean {
  if (!ip) return true;
  if (ip === "::1" || ip === "127.0.0.1" || ip.startsWith("::ffff:127."))
    return true;
  if (ip.startsWith("10.") || ip.startsWith("192.168.")) return true;
  if (ip.startsWith("172.")) {
    const second = parseInt(ip.split(".")[1] || "0", 10);
    if (second >= 16 && second <= 31) return true;
  }
  if (ip.startsWith("fc") || ip.startsWith("fd") || ip.startsWith("fe80"))
    return true;
  return false;
}

export function clientIp(req: Request): string | null {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  return (
    req.headers.get("cf-connecting-ip") || req.headers.get("x-real-ip") || null
  );
}

export type Geo = {
  country: string | null;
  country_name: string | null;
  city: string | null;
  source: GeoSource;
};
export type GeoSource =
  | "client_hint"
  | "cf"
  | "vercel"
  | "header"
  | "ipapi"
  | "ipapi_cache"
  | "unknown"
  | "none";

const ISO2_RE = /^[A-Z]{2}$/;

/** Normalize a 2-letter ISO country code from arbitrary input. */
function normalizeCountry(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const u = v.trim().toUpperCase();
  if (!u || u === "XX") return null;
  return ISO2_RE.test(u) ? u : null;
}

/**
 * Small in-process LRU around ipapi.co keyed by IP /24 (v4) or /48 (v6).
 * Keeps the free tier from getting hammered when many visitors from the
 * same network hit tracking endpoints back-to-back. Cold-starts empty,
 * which is fine — the goal is absorbing spikes, not durable caching.
 */
const IPAPI_CACHE_MAX = 500;
const IPAPI_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const ipapiCache = new Map<string, { value: Geo; expires: number }>();

function ipPrefix(ip: string): string {
  if (ip.includes(":")) {
    // IPv6 → first 3 hextets (~/48)
    return ip.split(":").slice(0, 3).join(":");
  }
  // IPv4 → first 3 octets (/24)
  return ip.split(".").slice(0, 3).join(".");
}

function cacheGet(ip: string): Geo | null {
  const key = ipPrefix(ip);
  const entry = ipapiCache.get(key);
  if (!entry) return null;
  if (entry.expires < Date.now()) {
    ipapiCache.delete(key);
    return null;
  }
  // Touch for LRU ordering.
  ipapiCache.delete(key);
  ipapiCache.set(key, entry);
  return { ...entry.value, source: "ipapi_cache" };
}

function cacheSet(ip: string, value: Geo) {
  const key = ipPrefix(ip);
  if (ipapiCache.size >= IPAPI_CACHE_MAX) {
    const oldest = ipapiCache.keys().next().value;
    if (oldest) ipapiCache.delete(oldest);
  }
  ipapiCache.set(key, { value, expires: Date.now() + IPAPI_CACHE_TTL_MS });
}

/**
 * Resolve geolocation for the request.
 *
 * Resolution order:
 *   1. `clientCountry` — SSR-resolved, forwarded by the client. This is the
 *      primary source: the SSR worker has cf-ipcountry; *.supabase.co does not.
 *   2. `cf-ipcountry` header on this request (rarely present, but free).
 *   3. ipapi.co cache hit by IP /24 prefix.
 *   4. ipapi.co live lookup (1.5s timeout, free-tier).
 */
export async function resolveGeo(
  req: Request,
  withCity = false,
  clientCountry?: string | null,
): Promise<Geo> {
  const hinted = normalizeCountry(clientCountry);
  if (hinted)
    return {
      country: hinted,
      country_name: null,
      city: null,
      source: "client_hint",
    };

  const cfCountry = normalizeCountry(req.headers.get("cf-ipcountry"));
  if (cfCountry)
    return { country: cfCountry, country_name: null, city: null, source: "cf" };

  const ip = clientIp(req);
  if (!ip || isPrivateIp(ip))
    return { country: null, country_name: null, city: null, source: "none" };

  const cached = cacheGet(ip);
  if (cached) return cached;

  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 1500);
    const url = withCity
      ? `https://ipapi.co/${encodeURIComponent(ip)}/json/`
      : `https://ipapi.co/${encodeURIComponent(ip)}/country/`;
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { "User-Agent": "FansNetwork/1.0" },
    });
    clearTimeout(t);
    if (!res.ok)
      return { country: null, country_name: null, city: null, source: "none" };
    if (!withCity) {
      const code = normalizeCountry(await res.text());
      if (!code)
        return {
          country: null,
          country_name: null,
          city: null,
          source: "none",
        };
      const value: Geo = {
        country: code,
        country_name: null,
        city: null,
        source: "ipapi",
      };
      cacheSet(ip, value);
      return value;
    }
    const j = (await res.json()) as {
      country_code?: string;
      country_name?: string;
      city?: string;
      error?: boolean;
    };
    if (j.error)
      return { country: null, country_name: null, city: null, source: "none" };
    const value: Geo = {
      country: normalizeCountry(j.country_code),
      country_name: j.country_name ?? null,
      city: j.city ?? null,
      source: "ipapi",
    };
    cacheSet(ip, value);
    return value;
  } catch {
    return { country: null, country_name: null, city: null, source: "none" };
  }
}

let cached: SupabaseClient | null = null;
export function getServiceClient(): SupabaseClient | null {
  if (cached) return cached;
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) {
    console.error("tracking: missing SUPABASE_URL/SUPABASE_SERVICE_ROLE_KEY");
    return null;
  }
  cached = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cached;
}

/** Drop preview/editor traffic from production rows unless explicitly disabled. */
export function shouldDropPreview(): boolean {
  return Deno.env.get("DROP_PREVIEW_ANALYTICS") !== "0";
}

// MUST stay a superset of the client's Source union (analytics-client.ts).
// A missing entry silently flattens a correctly-detected source to "other"
// at ingest — that bug shipped once (brave/ai/email/etc.), don't repeat it.
const ALLOWED_SOURCES = new Set([
  "tiktok",
  "instagram",
  "facebook",
  "youtube",
  "twitter",
  "telegram",
  "snapchat",
  "linkedin",
  "pinterest",
  "reddit",
  "whatsapp",
  "google",
  "bing",
  "duckduckgo",
  "yandex",
  "ecosia",
  "kagi",
  "brave",
  "startpage",
  "qwant",
  "email",
  "ai",
  "direct",
  "internal",
  "referral",
  "preview",
  "other",
]);

// Mirrors UTM_ALIASES in src/lib/analytics-client.ts. Defense-in-depth: if any
// caller (or a regressed client) ships a raw alias like `ig`, normalise it
// server-side instead of bucketing it as `other`.
const SOURCE_ALIASES: Record<string, string> = {
  ig: "instagram",
  insta: "instagram",
  "instagram-stories": "instagram",
  fb: "facebook",
  fb_ad: "facebook",
  fbads: "facebook",
  meta: "facebook",
  "facebook-ads": "facebook",
  messenger: "facebook",
  msgr: "facebook",
  tt: "tiktok",
  tiktok_ads: "tiktok",
  "tiktok-ads": "tiktok",
  yt: "youtube",
  x: "twitter",
  t: "twitter",
  tg: "telegram",
  gads: "google",
  gad: "google",
  google_ads: "google",
  "google-ads": "google",
  adwords: "google",
  msads: "bing",
  ddg: "duckduckgo",
};

export function normalizeSource(v: unknown): string | null {
  const s = str(v, 32);
  if (!s) return null;
  const k = s.toLowerCase().trim();
  if (ALLOWED_SOURCES.has(k)) return k;
  const aliased = SOURCE_ALIASES[k];
  if (aliased) return aliased;
  return "other";
}

/** Structured drop-reason logger. Same shape as success logs for easy querying. */
export function logDrop(
  fn: string,
  reason: string,
  extra: Record<string, unknown> = {},
) {
  try {
    console.log(JSON.stringify({ fn, dropped: reason, ...extra }));
  } catch {
    /* ignore */
  }
}

/**
 * Structured ERROR logger. Use for unexpected failures we want surfaced in
 * Supabase Edge logs (so we can later alert on `"severity":"ERROR"`).
 */
export function logError(
  fn: string,
  code: string,
  extra: Record<string, unknown> = {},
) {
  try {
    console.error(
      JSON.stringify({
        severity: "ERROR",
        fn,
        code,
        ts: new Date().toISOString(),
        ...extra,
      }),
    );
  } catch {
    /* ignore */
  }
}

/** Structured WARN logger for recoverable anomalies. */
export function logWarn(
  fn: string,
  code: string,
  extra: Record<string, unknown> = {},
) {
  try {
    console.warn(
      JSON.stringify({
        severity: "WARN",
        fn,
        code,
        ts: new Date().toISOString(),
        ...extra,
      }),
    );
  } catch {
    /* ignore */
  }
}
// HMAC-SHA256 hex signature verification. Used by track-gate (and any future
// signed public endpoint) to authenticate payloads from the SSR worker.
function hexToBytes(hex: string): Uint8Array {
  const clean = hex.toLowerCase().replace(/[^0-9a-f]/g, "");
  if (clean.length % 2 !== 0) return new Uint8Array();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++)
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  return out;
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function verifyHmacSha256Hex(
  secret: string,
  body: string,
  headerHex: string | null,
): Promise<boolean> {
  if (!headerHex) return false;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(body),
  );
  const expectedHex = Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return timingSafeEqual(hexToBytes(expectedHex), hexToBytes(headerHex));
}
