// Normalize and build canonical URLs for social handles.
// Accepts raw handles, @handles, or full URLs and returns a clean username.

function stripHandle(input: string | null | undefined, hostPatterns: RegExp[]): string {
  if (!input) return "";
  let v = input.trim();
  if (!v) return "";
  // Remove protocol + host if a full URL was pasted
  for (const re of hostPatterns) v = v.replace(re, "");
  // Drop leading @, leading/trailing slashes, query/hash
  v = v.replace(/^@+/, "").replace(/^\/+|\/+$/g, "").split(/[?#]/)[0];
  return v.trim();
}

export function normalizeInstagram(input: string | null | undefined): string {
  return stripHandle(input, [/^https?:\/\/(www\.)?instagram\.com\//i]);
}
export function normalizeTiktok(input: string | null | undefined): string {
  return stripHandle(input, [/^https?:\/\/(www\.)?tiktok\.com\/@?/i]);
}
export function normalizeTelegram(input: string | null | undefined): string {
  return stripHandle(input, [/^https?:\/\/(www\.)?t(elegram)?\.me\//i]);
}

export function instagramUrl(handle: string | null | undefined): string {
  const h = normalizeInstagram(handle);
  return h ? `https://www.instagram.com/${h}/` : "";
}
export function tiktokUrl(handle: string | null | undefined): string {
  const h = normalizeTiktok(handle);
  return h ? `https://www.tiktok.com/@${h}` : "";
}
export function telegramUrl(handle: string | null | undefined): string {
  const h = normalizeTelegram(handle);
  return h ? `https://t.me/${h}` : "";
}

/**
 * Resolve a creator's OnlyFans URL: prefer an explicit profileUrl, otherwise
 * derive it from the handle (`@name` -> https://onlyfans.com/name). Returns
 * null when neither is available.
 */
export function onlyFansUrl(input: {
  profileUrl?: string | null;
  handle?: string | null;
}): string | null {
  if (input.profileUrl) return input.profileUrl;
  if (input.handle) return `https://onlyfans.com/${input.handle.replace(/^@/, "")}`;
  return null;
}
