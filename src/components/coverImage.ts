/**
 * Shared image class for creator/preview thumbnails: fill the container and
 * crop to the top (faces stay in frame). Reused by CreatorCard, ImageUpload
 * and the ImageCropper live previews.
 */
export const COVER_IMAGE_CLASS = "h-full w-full object-cover object-top";

/** Keep card images and responsive preloads on the same grid-size contract. */
export const CREATOR_CARD_SIZES =
  "(min-width:1280px) 280px, (min-width:640px) calc((100vw - 96px) / 3), calc((100vw - 52px) / 2)";
