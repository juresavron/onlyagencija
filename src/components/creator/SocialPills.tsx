import { SiInstagram, SiTiktok, SiTelegram, SiOnlyfans } from "react-icons/si";
import { trackClick } from "@/lib/tracking";
import {
  instagramUrl,
  tiktokUrl,
  telegramUrl,
  onlyFansUrl,
} from "@/lib/socialLinks";
import { useT } from "@/hooks/useTenant";
import type { Creator } from "@/lib/creators";

type SocialCreator = Pick<
  Creator,
  "slug" | "instagram" | "tiktok" | "telegram" | "profileUrl" | "handle"
>;

export function SocialPills({
  creator,
  variant,
  className = "",
  ofHandlers,
  placement = "card",
  onlyKeys,
}: {
  creator: SocialCreator;
  variant: "default" | "onCover" | "onCoverIcon";
  className?: string;
  ofHandlers?: {
    onClick: (e: React.MouseEvent) => void;
    onPointerDown: () => void;
  };
  placement?: "cover" | "card" | "similar";
  onlyKeys?: Array<"onlyfans" | "instagram" | "tiktok" | "telegram">;
}) {
  const t = useT();
  const ofUrl = onlyFansUrl(creator);
  const items = [
    {
      url: ofUrl,
      label: t("profile.cta"),
      key: "onlyfans" as const,
      Icon: SiOnlyfans,
    },
    {
      url: instagramUrl(creator.instagram ?? ""),
      label: "Instagram",
      key: "instagram" as const,
      Icon: SiInstagram,
    },
    {
      url: tiktokUrl(creator.tiktok ?? ""),
      label: "TikTok",
      key: "tiktok" as const,
      Icon: SiTiktok,
    },
    {
      url: telegramUrl(creator.telegram ?? ""),
      label: "Telegram",
      key: "telegram" as const,
      Icon: SiTelegram,
    },
  ]
    .filter((i) => !!i.url)
    .filter((i) => (onlyKeys ? onlyKeys.includes(i.key) : true));

  if (items.length === 0) return null;

  const base =
    variant === "onCover"
      ? "bg-white/15 text-white backdrop-blur hover:bg-white/25"
      : variant === "onCoverIcon"
        ? "bg-background/90 text-foreground backdrop-blur hover:bg-background"
        : "bg-muted text-foreground hover:bg-muted/70";

  // Fire on pointerdown so the beacon flushes BEFORE an in-app webview tears
  // down JS on the outbound navigation. Bind exactly ONE handler: the earlier
  // pointerdown+touchstart+click triple-bind assumed an 800 ms tap-dedup guard
  // in trackClick that no longer exists (dedup was intentionally removed), so
  // it recorded 2–3 rows per real tap and inflated social-click counts.
  const handlersFor = (
    key: "onlyfans" | "instagram" | "tiktok" | "telegram",
  ) => {
    if (key === "onlyfans" && ofHandlers) return ofHandlers;
    return { onPointerDown: () => trackClick(creator.slug, key, placement) };
  };

  if (variant === "onCoverIcon") {
    return (
      <div className={`flex items-center gap-1.5 ${className}`}>
        {items.map(({ url, label, key, Icon }) => (
          <a
            key={key}
            href={url!}
            target="_blank"
            rel="noopener noreferrer nofollow ugc"
            {...handlersFor(key)}
            aria-label={label}
            className={`btn-icon inline-flex items-center justify-center rounded-full shadow-[var(--shadow-1)] transition-colors duration-[var(--dur-fast)] ${base}`}
          >
            <Icon className="h-4 w-4" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {items.map(({ url, label, key, Icon }) => (
        <a
          key={key}
          href={url!}
          target="_blank"
          rel="noopener noreferrer nofollow ugc"
          {...handlersFor(key)}
          className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-[var(--dur-fast)] ${base}`}
        >
          <Icon className="h-3.5 w-3.5" />
          {label}
        </a>
      ))}
    </div>
  );
}
