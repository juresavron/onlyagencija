import { SUPABASE_URL } from "@/integrations/supabase/_shared";

export const CARD_IMAGE_WIDTHS = [180, 280, 360, 480, 560, 720] as const;
export const CARD_IMAGE_PREFIX = "/_image/";
export const PUBLIC_PROFILE_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/creator-media/`;
const PROFILE_FILE =
  /^profiles\/[a-zA-Z0-9_-][a-zA-Z0-9_.-]{0,159}\.(?:webp|jpe?g|png|avif)$/;

export function isCardImageFile(path: string): boolean {
  return PROFILE_FILE.test(path) && !path.includes("..");
}

export function isCardImageWidth(width: number): boolean {
  return CARD_IMAGE_WIDTHS.some((candidate) => candidate === width);
}
