// Short URL codes for explicit, share-safe source attribution.
// Used by /creator/$slug/{-$src} — landing on a valid suffix calls
// pinSource() in analytics-client to lock attribution per-visitor for 90d.
import type { Source } from "./analytics-client";

export const SOURCE_CODE_MAP: Record<string, Source> = {
  tt: "tiktok",
  ig: "instagram",
  fb: "facebook",
  tg: "telegram",
  yt: "youtube",
  x: "twitter",
  tw: "twitter",
  sc: "snapchat",
  wa: "whatsapp",
  rd: "reddit",
  li: "linkedin",
  pin: "pinterest",
};

export function resolveSourceCode(code: string | undefined | null): Source | null {
  if (!code) return null;
  return SOURCE_CODE_MAP[code.toLowerCase()] ?? null;
}

export function isValidSourceCode(code: string | undefined | null): boolean {
  return !!code && code.toLowerCase() in SOURCE_CODE_MAP;
}
