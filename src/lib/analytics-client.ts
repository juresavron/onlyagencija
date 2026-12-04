// Shared client-side analytics utilities: visitor IDs, source resolution,
// and a robust transport that survives navigation.
//
// Source attribution model (refactored):
//   1. URL suffix (creator profile /<slug>/ig — internal route
//      /creator/$slug/{-$src}, public path localized per tenant) → writes a
//      long-lived per-visitor PIN
//      in localStorage. Pin wins over every other signal until replaced by
//      another suffix or expires (90 days).
//   2. Otherwise resolveSource() runs per event: utm → click-id → preview →
//      referrer host (social/search/ai/email) → "referral" → "direct".

import { isBrowser } from "@/lib/env";
import {
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
} from "@/integrations/supabase/_shared";

const VISITOR_KEY = "oh_vid";
const PIN_KEY = "oh_src_pin";
const PIN_TTL_MS = 90 * 24 * 60 * 60 * 1000;

const BOT_RE =
  /bot|crawler|spider|crawling|preview|lighthouse|headless|twitterbot|facebookexternalhit|whatsapp|discordbot|telegrambot|slackbot|applebot|petalbot|yandex|bingpreview|ahrefs|semrush|mj12|dotbot|pingdom|gtmetrix/i;

// Non-production hosts whose traffic is stamped is_preview (kept out of
// production analytics): local dev and workers.dev dark-QA deployments.
const PREVIEW_HOST_RE = /^localhost$|^127\.0\.0\.1$|\.workers\.dev$/i;

const SOCIAL_HOSTS: Array<[RegExp, string]> = [
  [/(^|\.)tiktok\.com$/i, "tiktok"],
  [/(^|\.)instagram\.com$/i, "instagram"],
  [
    /^l\.instagram\.com$|^lm?\.facebook\.com$|^l\.messenger\.com$/i,
    "instagram",
  ],
  [/(^|\.)facebook\.com$/i, "facebook"],
  [/(^|\.)youtube\.com$|^youtu\.be$/i, "youtube"],
  [/(^|\.)twitter\.com$|^t\.co$|(^|\.)x\.com$/i, "twitter"],
  [/(^|\.)t\.me$|telegram/i, "telegram"],
  [/(^|\.)snapchat\.com$/i, "snapchat"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$/i, "linkedin"],
  [/(^|\.)pinterest\.[a-z.]+$/i, "pinterest"],
  [/(^|\.)reddit\.com$|^redd\.it$/i, "reddit"],
  [/(^|\.)whatsapp\.com$|^wa\.me$/i, "whatsapp"],
];

const SEARCH_HOSTS: Array<[RegExp, string]> = [
  [/(^|\.)google\./i, "google"],
  [/(^|\.)bing\.com$/i, "bing"],
  [/(^|\.)duckduckgo\.com$/i, "duckduckgo"],
  [/(^|\.)yandex\./i, "yandex"],
  [/(^|\.)ecosia\.org$/i, "ecosia"],
  [/(^|\.)kagi\.com$/i, "kagi"],
  [/(^|\.)startpage\.com$/i, "startpage"],
  [/(^|\.)search\.brave\.com$|(^|\.)brave\.com$/i, "brave"],
  [/(^|\.)qwant\.com$/i, "qwant"],
];

const AI_HOSTS: Array<[RegExp, string]> = [
  [/(^|\.)chat\.openai\.com$|(^|\.)chatgpt\.com$/i, "ai"],
  [/(^|\.)perplexity\.ai$/i, "ai"],
  [/(^|\.)gemini\.google\.com$/i, "ai"],
  [/(^|\.)claude\.ai$/i, "ai"],
  [/(^|\.)copilot\.microsoft\.com$/i, "ai"],
];

const EMAIL_HOSTS: Array<[RegExp, string]> = [
  [/(^|\.)mail\.google\.com$/i, "email"],
  [
    /(^|\.)outlook\.live\.com$|(^|\.)outlook\.office\.com$|(^|\.)outlook\.office365\.com$/i,
    "email",
  ],
  [/(^|\.)mail\.yahoo\.com$/i, "email"],
  [/(^|\.)mail\.proton\.me$|(^|\.)protonmail\.com$/i, "email"],
];

export type Source =
  | "tiktok"
  | "instagram"
  | "facebook"
  | "youtube"
  | "twitter"
  | "telegram"
  | "snapchat"
  | "linkedin"
  | "pinterest"
  | "reddit"
  | "whatsapp"
  | "google"
  | "bing"
  | "duckduckgo"
  | "yandex"
  | "ecosia"
  | "kagi"
  | "brave"
  | "startpage"
  | "qwant"
  | "email"
  | "ai"
  | "direct"
  | "referral"
  | "preview"
  | "other";

/**
 * Common UTM aliases used by link-in-bio tools, ad managers, and shorteners.
 * Maps a raw `utm_source` value (lowercased) to a canonical Source.
 */
const UTM_ALIASES: Record<string, Source> = {
  ig: "instagram",
  insta: "instagram",
  instagram: "instagram",
  "instagram-stories": "instagram",
  threads: "instagram",
  fb: "facebook",
  facebook: "facebook",
  fb_ad: "facebook",
  fbads: "facebook",
  meta: "facebook",
  "facebook-ads": "facebook",
  messenger: "facebook",
  msgr: "facebook",
  tt: "tiktok",
  tiktok: "tiktok",
  tiktok_ads: "tiktok",
  "tiktok-ads": "tiktok",
  yt: "youtube",
  youtube: "youtube",
  x: "twitter",
  twitter: "twitter",
  t: "twitter",
  tg: "telegram",
  telegram: "telegram",
  sc: "snapchat",
  snap: "snapchat",
  snapchat: "snapchat",
  li: "linkedin",
  linkedin: "linkedin",
  "linkedin-ads": "linkedin",
  pin: "pinterest",
  pinterest: "pinterest",
  reddit: "reddit",
  rd: "reddit",
  wa: "whatsapp",
  whatsapp: "whatsapp",
  google: "google",
  gads: "google",
  gad: "google",
  google_ads: "google",
  "google-ads": "google",
  adwords: "google",
  bing: "bing",
  msads: "bing",
  duckduckgo: "duckduckgo",
  ddg: "duckduckgo",
  yandex: "yandex",
  ecosia: "ecosia",
  kagi: "kagi",
  brave: "brave",
  startpage: "startpage",
  qwant: "qwant",
  email: "email",
  newsletter: "email",
  mailchimp: "email",
  klaviyo: "email",
  chatgpt: "ai",
  openai: "ai",
  perplexity: "ai",
  gemini: "ai",
  claude: "ai",
};

/** Click-id query params injected by ad/social platforms. Order = priority. */
const CLICK_ID_TO_SOURCE: ReadonlyArray<readonly [string, Source]> = [
  ["fbclid", "facebook"],
  ["igshid", "instagram"],
  ["ig_sh", "instagram"],
  ["ttclid", "tiktok"],
  ["gclid", "google"],
  ["gad_source", "google"],
  ["msclkid", "bing"],
  ["twclid", "twitter"],
];

/** Read all known click-id params and return the first matching Source. */
export function inferSourceFromClickIds(
  params: URLSearchParams,
): Source | null {
  for (const [k, s] of CLICK_ID_TO_SOURCE) if (params.has(k)) return s;
  return null;
}

export type Attribution = {
  source: Source;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  landingPath: string | null;
  referrer: string | null;
  isPreview: boolean;
};

export function isBot(): boolean {
  if (!isBrowser()) return true;
  if ((navigator as Navigator & { webdriver?: boolean }).webdriver) return true;
  return BOT_RE.test(navigator.userAgent || "");
}

function uuid(): string {
  try {
    if (
      typeof crypto !== "undefined" &&
      typeof crypto.randomUUID === "function"
    ) {
      return crypto.randomUUID();
    }
  } catch {
    /* ignore */
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/** Mint a unique UUID per event, used for tracing / analytics correlation. */
export function newEventId(): string {
  return uuid();
}

// In-memory fallback visitor id, minted once per page session when
// localStorage is unavailable (Safari private / storage-blocked) so a single
// visitor reuses one stable id instead of a fresh uuid() on every call.
let memoryVisitorId: string | null = null;

export function getVisitorId(): string {
  if (!isBrowser()) return "";
  try {
    let v = localStorage.getItem(VISITOR_KEY);
    if (!v) {
      v = uuid();
      localStorage.setItem(VISITOR_KEY, v);
    }
    return v;
  } catch {
    if (!memoryVisitorId) memoryVisitorId = uuid();
    return memoryVisitorId;
  }
}

function parseHost(raw: string | null | undefined): string | null {
  if (!raw) return null;
  try {
    return new URL(raw).hostname.toLowerCase();
  } catch {
    return null;
  }
}

/** A host is a preview/dev origin (traffic marked is_preview)? */
export function isPreviewHost(host: string | null): boolean {
  if (!host) return false;
  return PREVIEW_HOST_RE.test(host);
}

/**
 * Per-visitor source pin. Written ONLY when a visitor lands via a creator
 * profile /<slug>/<code> suffix. Once written it overrides every other
 * signal for 90 days, across tabs, sessions, and creator pages.
 */
type Pin = { source: Source; ts: number };

function readPin(): Pin | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(PIN_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Pin;
    if (!p?.source || !p?.ts) return null;
    if (Date.now() - p.ts > PIN_TTL_MS) {
      localStorage.removeItem(PIN_KEY);
      return null;
    }
    return p;
  } catch {
    return null;
  }
}

export function pinSource(source: Source): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(
      PIN_KEY,
      JSON.stringify({ source, ts: Date.now() } satisfies Pin),
    );
  } catch {
    /* ignore */
  }
}

export function clearSourcePin(): void {
  if (!isBrowser()) return;
  try {
    localStorage.removeItem(PIN_KEY);
  } catch {
    /* ignore */
  }
}

/** Pure classifier from raw signals. Exported for tests. */
export function classifyReferrer(args: {
  currentHost: string | null;
  referrerHost: string | null;
  utmSource: string | null;
  clickIdSource?: Source | null;
}): { source: Source; isPreview: boolean } {
  const { currentHost, referrerHost, utmSource, clickIdSource } = args;
  const isPreview = isPreviewHost(currentHost) || isPreviewHost(referrerHost);

  let unknownUtm = false;
  if (utmSource) {
    const u = utmSource.toLowerCase().trim();
    const aliased = UTM_ALIASES[u];
    // A recognised utm_source wins outright. An UNRECOGNISED one must not
    // hard-collapse to "other" — fall through to click-id and referrer-host
    // classification below, keeping "other" only as the final fallback.
    if (aliased) return { source: aliased, isPreview };
    unknownUtm = true;
  }
  if (clickIdSource) return { source: clickIdSource, isPreview };
  if (isPreview) return { source: "preview", isPreview: true };
  if (!referrerHost) return { source: "direct", isPreview };

  for (const [re, name] of SOCIAL_HOSTS)
    if (re.test(referrerHost)) return { source: name as Source, isPreview };
  for (const [re, name] of SEARCH_HOSTS)
    if (re.test(referrerHost)) return { source: name as Source, isPreview };
  for (const [re, name] of AI_HOSTS)
    if (re.test(referrerHost)) return { source: name as Source, isPreview };
  for (const [re, name] of EMAIL_HOSTS)
    if (re.test(referrerHost)) return { source: name as Source, isPreview };

  // Same-origin internal nav: not its own bucket — fall back to direct so it
  // doesn't pollute the dashboard. Suffix pin (if any) takes precedence above.
  if (currentHost && referrerHost === currentHost)
    return { source: "direct", isPreview };

  // An unrecognised utm_source that matched no click-id or known referrer host
  // is a tagged-but-unknown campaign → "other"; otherwise a plain referral.
  return { source: unknownUtm ? "other" : "referral", isPreview };
}

const LANDING_PATH_KEY = "oh_landing_path";
let landingPathMemo: string | null = null;

/**
 * The TRUE landing path for this browsing session — the pathname of the first
 * page loaded — snapshotted once and reused for every subsequent event. After
 * client-side (SPA) navigation `url.pathname` becomes the current page, which
 * would describe a different moment than the (external) referrer; snapshotting
 * keeps landing_path and referrer consistent. Backed by sessionStorage so it
 * survives module re-evaluation within the same tab session.
 */
function getLandingPath(currentPath: string): string {
  if (landingPathMemo) return landingPathMemo;
  try {
    const stored = sessionStorage.getItem(LANDING_PATH_KEY);
    if (stored) {
      landingPathMemo = stored;
      return stored;
    }
    sessionStorage.setItem(LANDING_PATH_KEY, currentPath);
  } catch {
    /* ignore — fall back to the in-memory snapshot below */
  }
  landingPathMemo = currentPath;
  return currentPath;
}

/**
 * Resolves attribution per event. Pin (set by the creator-profile
 * /<slug>/<code> suffix) wins
 * over every other signal. No session caching — UTM/click-id/referrer are
 * re-read from the current URL on every call so a fresh suffix or new
 * landing always reflects reality.
 */
export function resolveAttribution(): Attribution {
  if (!isBrowser()) {
    return {
      source: "direct",
      utmSource: null,
      utmMedium: null,
      utmCampaign: null,
      utmContent: null,
      utmTerm: null,
      landingPath: null,
      referrer: null,
      isPreview: false,
    };
  }

  const url = new URL(window.location.href);
  const params = url.searchParams;
  const utmSource = params.get("utm_source") || null;
  const utmMedium = params.get("utm_medium") || null;
  const utmCampaign = params.get("utm_campaign") || null;
  const utmContent = params.get("utm_content") || null;
  const utmTerm = params.get("utm_term") || null;
  const clickIdSource = inferSourceFromClickIds(params);

  const referrerRaw = document.referrer || null;
  const currentHost = url.hostname.toLowerCase();
  const referrerHost = parseHost(referrerRaw);

  const classified = classifyReferrer({
    currentHost,
    referrerHost,
    utmSource,
    clickIdSource,
  });

  // Attribution precedence: preview always wins (kept out of prod dashboards).
  // Otherwise a DELIBERATE fresh campaign signal on this URL — an explicit
  // utm_source or a click-id (gclid/fbclid/…) — is last-touch intent and
  // outranks the stored first-touch pin, so a later paid campaign is credited
  // to that campaign, not the 90-day-old suffix pin. With no fresh signal the
  // pin (set by a /<slug>/<code> suffix landing) still wins over inferred
  // referrer/host classification.
  const pin = readPin();
  const hasFreshSignal = !!utmSource || !!clickIdSource;
  const source: Source = classified.isPreview
    ? "preview"
    : hasFreshSignal
      ? classified.source
      : (pin?.source ?? classified.source);

  return {
    source,
    utmSource,
    utmMedium,
    utmCampaign,
    utmContent,
    utmTerm,
    landingPath: getLandingPath(url.pathname.slice(0, 200)),
    referrer: referrerRaw ? referrerRaw.slice(0, 500) : null,
    isPreview: classified.isPreview,
  };
}

/**
 * Reliable fire-and-forget transport.
 * Prefers `navigator.sendBeacon` (survives navigation), falls back to
 * `fetch(..., { keepalive: true })`. Never throws, never blocks.
 *
 * Forwards `window.__GEO__.country` (set by `__root.tsx` from SSR-resolved
 * headers) when present. Supabase edge functions live at `*.supabase.co`
 * which never sees Cloudflare's `cf-ipcountry` header, so this is the
 * primary geo signal for analytics rows.
 */
export function sendEvent(
  fn: "track-event",
  payload: Record<string, unknown>,
): void {
  if (!isBrowser()) return;
  // Endpoint + anon key must resolve even when the build has no VITE_* env
  // (e.g. the CI deploy): fall back to the shared connection literals that the
  // browser Supabase client (client.ts) already relies on. Without the
  // fallback the URL becomes "undefined/functions/v1/…" and every beacon fails
  // silently, so no analytics events are ever recorded.
  const base = import.meta.env.VITE_SUPABASE_URL ?? SUPABASE_URL;
  const url = `${base}/functions/v1/${fn}`;
  const anon =
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? SUPABASE_PUBLISHABLE_KEY;
  const geo = (window as Window & { __GEO__?: { country: string | null } })
    .__GEO__;
  const enriched = geo?.country
    ? { ...payload, country: geo.country }
    : payload;
  const json = JSON.stringify(enriched);

  // Beacon-first: synchronous, survives page tear-down on outbound nav.
  // sendBeacon cannot set custom headers, so the Edge Function must accept it
  // unauthenticated. We try it as a best-effort fast path.
  let beaconOk = false;
  try {
    if (typeof navigator !== "undefined" && "sendBeacon" in navigator) {
      const blob = new Blob([json], { type: "application/json" });
      beaconOk = navigator.sendBeacon(url, blob);
      if (!beaconOk)
        console.warn(
          `[analytics] sendBeacon refused for ${fn}, falling back to fetch`,
        );
    }
  } catch (e) {
    console.warn(`[analytics] sendBeacon threw for ${fn}`, e);
  }

  if (beaconOk) return;

  try {
    void fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        apikey: anon,
        authorization: `Bearer ${anon}`,
      },
      body: json,
      keepalive: true,
      mode: "cors",
      credentials: "omit",
    })
      .then((res) => {
        if (!res.ok) console.warn(`[analytics] ${fn} responded ${res.status}`);
      })
      .catch((e) => console.warn(`[analytics] ${fn} fetch failed`, e));
  } catch (e) {
    console.warn(`[analytics] ${fn} dispatch threw`, e);
  }
}
