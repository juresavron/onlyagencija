import { COLLAGE_PHOTOS } from "./photo-assets";

export function collagePhotoSources(
  file: string,
  role: "main" | "frame" | "thumbnail",
) {
  const photo = COLLAGE_PHOTOS.find((item) => item.file === file);
  if (!photo) throw new Error("Unregistered agency photograph.");
  const { stem } = photo;
  const path = (width: number) =>
    `/agency/photos/optimized/${stem}-${width}.webp`;
  if (role === "thumbnail") return { src: path(Math.min(160, photo.width)) };
  return {
    src: path(Math.min(role === "main" ? 640 : 320, photo.width)),
    srcSet: [
      ...new Set([320, 640, 960].map((width) => Math.min(width, photo.width))),
    ]
      .map((width) => `${path(width)} ${width}w`)
      .join(", "),
    sizes:
      role === "main"
        ? "(min-width: 1100px) 310px, (min-width: 651px) 270px, 52vw"
        : "(min-width: 1100px) 220px, (min-width: 651px) 190px, 34vw",
  };
}
