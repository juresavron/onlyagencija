// Supabase Image Transformations CDN helper.
// Routes /storage/v1/object/public/... through /storage/v1/render/image/public/...
// which serves resized WebP/AVIF with long browser cache TTL.
import {
  CARD_IMAGE_PREFIX,
  PUBLIC_PROFILE_PREFIX,
  isCardImageFile,
  isCardImageWidth,
} from "./card-image";

const PUBLIC_OBJECT = "/storage/v1/object/public/";
const PUBLIC_RENDER = "/storage/v1/render/image/public/";

export type CdnOpts = {
  w: number;
  /** Optional target height. Only meaningful with resize:"cover"/"fill" — it
      is what makes a declared og:image:height true rather than aspirational. */
  h?: number;
  q?: number;
  resize?: "cover" | "contain" | "fill";
};

export function cdnImage(
  url: string | null | undefined,
  opts: CdnOpts,
): string {
  if (!url) return "";
  if (
    url.startsWith(PUBLIC_PROFILE_PREFIX) &&
    isCardImageFile(url.slice(PUBLIC_PROFILE_PREFIX.length)) &&
    isCardImageWidth(opts.w) &&
    !opts.h &&
    (opts.q ?? 70) === 70 &&
    (opts.resize ?? "contain") === "contain"
  ) {
    return `${CARD_IMAGE_PREFIX}${url.slice(PUBLIC_PROFILE_PREFIX.length)}?w=${opts.w}`;
  }
  if (!url.includes(PUBLIC_OBJECT)) return url; // non-Supabase URL — pass through
  const transformed = url.replace(PUBLIC_OBJECT, PUBLIC_RENDER);
  const params = new URLSearchParams({
    width: String(opts.w),
    ...(opts.h ? { height: String(opts.h) } : {}),
    quality: String(opts.q ?? 70),
    resize: opts.resize ?? "contain",
  });
  return `${transformed}?${params.toString()}`;
}

export function cdnSrcSet(
  url: string | null | undefined,
  widths: number[],
  q = 70,
  resize: CdnOpts["resize"] = "contain",
): string {
  if (!url) return "";
  return widths
    .map((w) => `${cdnImage(url, { w, q, resize })} ${w}w`)
    .join(", ");
}
