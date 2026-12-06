export const MIN_APPLICATION_PHOTOS = 1;
export const MAX_APPLICATION_PHOTOS = 3;
export const REQUIRED_APPLICATION_PHOTO_MESSAGE =
  "Choose at least one portfolio photo.";
export const MAX_APPLICATION_PHOTO_BYTES = 5 * 1024 * 1024;
export const APPLICATION_PHOTO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

type PhotoCandidate = { name: string; type: string; size: number };

/** Selection feedback allows removing all files; submit separately enforces the minimum. */
export function validateApplicationPhotos(
  files: readonly PhotoCandidate[],
): string | undefined {
  if (files.length > MAX_APPLICATION_PHOTOS)
    return "Choose up to 3 photos in total. Remove a selected photo before adding another.";
  for (const file of files) {
    if (!APPLICATION_PHOTO_TYPES.some((type) => type === file.type))
      return `“${file.name}” is not a supported photo type. Choose a JPG, PNG, or WebP file.`;
    if (file.size === 0)
      return `“${file.name}” is empty. Choose another photo.`;
    if (file.size > MAX_APPLICATION_PHOTO_BYTES)
      return `“${file.name}” is larger than 5 MiB. Choose a smaller photo.`;
  }
  return undefined;
}

export function applicationPhotoSize(bytes: number): string {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MiB`
    : `${Math.max(1, Math.ceil(bytes / 1024))} KiB`;
}
