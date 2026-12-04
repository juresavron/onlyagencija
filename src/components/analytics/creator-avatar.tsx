/** Creator thumbnail: rounded image when present, muted placeholder otherwise. */
export function CreatorAvatar({
  image,
  size,
}: {
  image?: string | null;
  size: string;
}) {
  return image ? (
    <img
      src={image}
      alt=""
      className={`${size} shrink-0 rounded-full object-cover ring-1 ring-border`}
    />
  ) : (
    <span
      className={`${size} shrink-0 rounded-full bg-muted ring-1 ring-border`}
    />
  );
}
