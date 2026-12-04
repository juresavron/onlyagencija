import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { cdnImage, cdnSrcSet } from "@/lib/cdn-image";
import { CategoryChips } from "@/components/creator/CategoryChips";
import { useT, useTenant } from "@/hooks/useTenant";
import { cityDisplay, isUndisclosedCity } from "@/lib/locative";
import type { Creator } from "@/lib/creators";

/** Identity block shown under the cover on mobile only. */
export function CreatorIdentityMobile({
  creator,
  joinedHuman,
  joinedYear,
  categories,
  extraCategories,
}: {
  creator: Creator;
  joinedHuman: string;
  joinedYear: string;
  categories: string[];
  extraCategories: number;
}) {
  const t = useT();
  const tenant = useTenant();
  const cityLabel = cityDisplay(tenant, creator.city);
  return (
    <div className="px-4 sm:hidden">
      <div className="flex items-end justify-between gap-3">
        <div className="relative -mt-12 h-24 w-24 overflow-hidden rounded-full bg-muted shadow-[var(--shadow-2)] outline-offset-4 ring-4 ring-background [outline:1px_solid_var(--hairline)]">
          <img
            src={cdnImage(creator.image, { w: 240, q: 75 })}
            srcSet={cdnSrcSet(creator.image, [192, 240], 75)}
            sizes="96px"
            alt={
              isUndisclosedCity(creator.city)
                ? t("profile.avatarAlt.noCity", { name: creator.name })
                : t("profile.avatarAlt", {
                    name: creator.name,
                    city: cityLabel,
                  })
            }
            width={240}
            height={240}
            loading="eager"
            decoding="async"
            /* Designed failure state — matches CreatorCard: if the image
               breaks, text-transparent hides the raw alt string and the
               before: layer paints a quiet brand wash over bg-muted. */
            className="relative h-full w-full object-cover object-center text-transparent before:absolute before:inset-0 before:bg-[radial-gradient(120%_100%_at_50%_0%,var(--primary-soft),var(--muted)_72%)]"
          />
        </div>
      </div>

      <div className="mt-2 flex items-center gap-1.5">
        <h1 className="min-w-0 truncate font-display text-3xl font-semibold tracking-[-0.025em] text-foreground">
          {creator.name}
        </h1>
        {creator.verified && (
          <VerifiedBadge
            className="h-[18px] w-[18px] shrink-0 translate-y-[1px] text-[var(--verified)]"
            title={t("profile.verifiedPage")}
          />
        )}
      </div>

      {/* Handle row — mirrors the desktop cover overlay (CreatorHero). */}
      <div className="caption mt-1">@{creator.handle}</div>

      <div className="caption mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
        {creator.citySlug ? (
          <Link
            to="/city/$city"
            params={{ city: creator.citySlug }}
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            <MapPin className="h-3.5 w-3.5" /> {cityLabel}
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {cityLabel}
          </span>
        )}
        <span aria-hidden className="text-muted-foreground/50">
          ·
        </span>
        <span className="stat">{t("profile.age", { age: creator.age })}</span>
        <span aria-hidden className="text-muted-foreground/50">
          ·
        </span>
        <span className="stat" title={joinedHuman}>
          {t("profile.since", { year: joinedYear })}
        </span>
      </div>

      {/* Categories chips — flatter tag style */}
      {categories.length > 0 && (
        <CategoryChips
          categories={categories}
          extra={extraCategories}
          className="mt-2.5 flex"
        />
      )}
    </div>
  );
}
