import { Link } from "@tanstack/react-router";
import { MapPin, Share2, Check } from "lucide-react";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { cdnImage, cdnSrcSet } from "@/lib/cdn-image";
import { SocialPills } from "@/components/creator/SocialPills";
import { useT, useTenant } from "@/hooks/useTenant";
import { cityDisplay, isUndisclosedCity } from "@/lib/locative";
import type { Creator } from "@/lib/creators";

type OfHandlers = {
  onClick: (e: React.MouseEvent) => void;
  onPointerDown: () => void;
};

/** Cover image + desktop identity overlay + the floating share/social actions. */
export function CreatorHero({
  creator,
  copied,
  onShare,
  coverOfHandlers,
  joinedHuman,
  joinedYear,
}: {
  creator: Creator;
  copied: boolean;
  onShare: () => void;
  coverOfHandlers: OfHandlers;
  joinedHuman: string;
  joinedYear: string;
}) {
  const t = useT();
  const tenant = useTenant();
  const cityLabel = cityDisplay(tenant, creator.city);
  const hasCover = !!creator.cover;
  return (
    <div className="img-frame relative w-full overflow-hidden bg-muted sm:mx-auto sm:mt-2 sm:max-w-6xl sm:rounded-2xl">
      <div className="relative h-40 w-full sm:h-80 md:h-96">
        {hasCover ? (
          <img
            src={cdnImage(creator.cover, { w: 1600, q: 70 })}
            srcSet={cdnSrcSet(creator.cover, [800, 1200, 1600])}
            sizes="(min-width: 640px) 1152px, 100vw"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
            style={{ objectPosition: "50% 30%" }}
          />
        ) : (
          <>
            {/* Decorative backdrop only: it is blurred to blur-2xl, so a
                160px transform is visually identical to the 1200px one this
                used to fetch (and decode) on every cover-less profile. */}
            <img
              src={cdnImage(creator.image, { w: 160, q: 40 })}
              aria-hidden
              alt=""
              className="h-full w-full scale-110 object-cover object-center blur-2xl opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-primary/20" />
          </>
        )}
        {/* Scrim standard — img-scrim everywhere; one extra layer on sm+ where
            the identity block sits over the cover. */}
        <div
          aria-hidden
          className="img-scrim absolute inset-x-0 bottom-0 h-1/3 sm:h-2/3"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 hidden h-2/3 bg-gradient-to-t from-black/65 via-black/25 to-transparent sm:block"
        />
        {/* Subtle vignette — profile covers only */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 shadow-[inset_0_-40px_80px_-60px_oklch(0_0_0_/_0.35)]"
        />

        {/* Floating Share — only universal action on the cover */}
        <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 sm:right-4 sm:top-4">
          <SocialPills
            creator={creator}
            variant="onCoverIcon"
            ofHandlers={coverOfHandlers}
            placement="cover"
          />
          <button
            type="button"
            onClick={onShare}
            aria-label={
              copied ? t("profile.linkCopied") : t("profile.shareProfile")
            }
            title={copied ? t("profile.copied") : t("profile.share")}
            className="btn-icon inline-flex items-center justify-center rounded-full bg-background/90 text-foreground shadow-[var(--shadow-1)] backdrop-blur transition-colors duration-[var(--dur-fast)] hover:bg-background"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[var(--success)]" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Identity overlay — sm+ only */}
        <div className="absolute inset-x-0 bottom-0 z-10 hidden px-6 pb-6 sm:block">
          <div className="mx-auto flex max-w-6xl items-end gap-5">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full bg-muted shadow-[var(--shadow-2)] outline-offset-4 ring-4 ring-background [outline:1px_solid_var(--hairline)] md:h-32 md:w-32">
              <img
                src={cdnImage(creator.image, { w: 320, q: 75 })}
                srcSet={cdnSrcSet(creator.image, [160, 320], 75)}
                sizes="160px"
                alt={
                  isUndisclosedCity(creator.city)
                    ? t("profile.avatarAlt.noCity", { name: creator.name })
                    : t("profile.avatarAlt", {
                        name: creator.name,
                        city: cityLabel,
                      })
                }
                width={320}
                height={320}
                loading="eager"
                decoding="async"
                /* Designed failure state — matches CreatorCard: if the image
                   breaks, text-transparent hides the raw alt string and the
                   before: layer paints a quiet brand wash over bg-muted. */
                className="relative h-full w-full object-cover object-center text-transparent before:absolute before:inset-0 before:bg-[radial-gradient(120%_100%_at_50%_0%,var(--primary-soft),var(--muted)_72%)]"
              />
            </div>

            <div className="min-w-0 flex-1 pb-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] text-white md:text-4xl">
                  {creator.name}
                </h1>
                {creator.verified && (
                  <VerifiedBadge
                    className="h-[20px] w-[20px] shrink-0 translate-y-[2px] text-[var(--verified)] md:h-[22px] md:w-[22px]"
                    title={t("profile.verifiedPage")}
                  />
                )}
              </div>
              <div className="caption mt-1 text-white/85">
                @{creator.handle}
              </div>
              <div className="caption mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-white/85">
                {creator.citySlug ? (
                  <Link
                    to="/city/$city"
                    params={{ city: creator.citySlug }}
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <MapPin className="h-3.5 w-3.5" /> {cityLabel}
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {cityLabel}
                  </span>
                )}
                <span
                  aria-hidden
                  className="h-1 w-1 rounded-full bg-white/50"
                />
                <span className="stat">
                  {t("profile.age", { age: creator.age })}
                </span>
                <span
                  aria-hidden
                  className="h-1 w-1 rounded-full bg-white/50"
                />
                <span className="stat" title={joinedHuman}>
                  {t("profile.since", { year: joinedYear })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
