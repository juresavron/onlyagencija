// Shared server-side geo resolver. Used by the `getGeo` server function
// (geo.functions.ts).
//
// Resolution order (first non-empty wins):
//   1. cf-ipcountry           — Cloudflare front (most reliable when present)
//   2. x-vercel-ip-country    — Vercel edge fallback
//   3. x-country-code         — generic header some CDNs/proxies set
//   4. cf-region-code prefix  — extracted country from cf-region when needed
//
// We intentionally DO NOT fall back to an outbound HTTP geo lookup here
// (e.g. ipapi.co) — the SSR worker is on the request hot path and a 1.5s
// network hop on a slow geo service would tank TTFB for everyone. Outbound
// geo lookups stay in the Supabase edge functions where they're already
// lazy + bounded.

const ISO2_RE = /^[A-Z]{2}$/;

export type GeoSource = "cf" | "netlify" | "vercel" | "header" | "unknown";

export type GeoResult = {
  country: string | null;
  source: GeoSource;
  ip: string | null;
};

function readHeader(h: Headers, name: string): string | null {
  const raw = h.get(name);
  if (!raw) return null;
  const trimmed = raw.trim().toUpperCase();
  if (!trimmed || trimmed === "XX") return null;
  return ISO2_RE.test(trimmed) ? trimmed : null;
}

export function resolveCountry(request: Request): GeoResult {
  const h = request.headers;
  const ip =
    h.get("cf-connecting-ip") ??
    h.get("x-real-ip") ??
    (h.get("x-forwarded-for")?.split(",")[0]?.trim() || null);

  const cf = readHeader(h, "cf-ipcountry");
  if (cf) return { country: cf, source: "cf", ip };

  // Netlify Geo: x-nf-country-code (legacy header; Cloudflare cf-ipcountry is primary).
  const nf = readHeader(h, "x-nf-country-code");
  if (nf) return { country: nf, source: "netlify", ip };

  const vercel = readHeader(h, "x-vercel-ip-country");
  if (vercel) return { country: vercel, source: "vercel", ip };

  // Netlify alias / some proxies.
  const xCountry = readHeader(h, "x-country");
  if (xCountry) return { country: xCountry, source: "netlify", ip };

  const generic = readHeader(h, "x-country-code");
  if (generic) return { country: generic, source: "header", ip };

  return { country: null, source: "unknown", ip };
}

// Exported for tests only.
export const __test = { ISO2_RE };
