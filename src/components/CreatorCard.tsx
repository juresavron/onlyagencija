import { memo } from "react";
import { Link } from "@tanstack/react-router";
import { MapPin, Flame, Users, Heart, ArrowUpRight } from "lucide-react";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { COVER_IMAGE_CLASS, CREATOR_CARD_SIZES } from "@/components/coverImage";
import { type Creator, isUndisclosedStat } from "@/lib/creators";
import { cityDisplay, isUndisclosedCity } from "@/lib/locative";
import { cdnImage, cdnSrcSet } from "@/lib/cdn-image";
import { formatPrice } from "@/lib/format";
import { useT, useTenant } from "@/hooks/useTenant";

/**
 * On-image glass pill base. Sits on top of the `.img-scrim` layer, so it
 * stays crisp at low opacity. Black/white alphas are the sanctioned
 * literals for on-image chrome (see design brief §1.7).
 */
const GLASS_PILL =
  "rounded-full bg-background/80 px-2.5 py-1 ring-1 ring-black/5 backdrop-blur-md dark:ring-white/10";

/**
 * Rank numeral for ordered listings (/best). Same glass vocabulary as every
 * other on-image pill — circular rather than a lozenge so a single digit does
 * not float in a wide capsule.
 */
const RANK_BADGE =
  "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-background/80 ring-1 ring-black/5 backdrop-blur-md dark:ring-white/10";

/**
 * `priority` marks cards in the first visible row of a listing page (where a
 * card IS the LCP candidate): eager load + high fetch priority instead of
 * lazy. Default stays lazy for everything below the fold.
 *
 * `rank` turns the card into a numbered entry. Only ordered pages pass it: on
 * /creators or a city page the order carries no claim, and a number there
 * would assert a ranking the page does not actually make.
 */
function CreatorCardImpl({
  creator,
  priority = false,
  rank,
}: {
  creator: Creator;
  priority?: boolean;
  rank?: number;
}) {
  const t = useT();
  const tenant = useTenant();
  return (
    <Link
      to="/creator/$slug/{-$src}"
      params={{ slug: creator.slug, src: undefined }}
      className="card-base card-hover group flex flex-col overflow-hidden shadow-[var(--shadow-1)] hover:shadow-[var(--shadow-2)]"
    >
      {/* Designed failure state: if the CDN dies, `text-transparent` hides
          the raw alt string and the img's own `before:` layer (pseudo-elements
          render only on broken, non-replaced images) paints a quiet brand wash
          over bg-muted — never alt text colliding with the overlay pills. */}
      <div className="img-frame relative aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={cdnImage(creator.image, { w: 480, q: 70 })}
          // Ladder anchored on the real rendered widths (~178px 2-up mobile →
          // 280px desktop column) so the browser stops fetching a 480w image
          // for a ~180px slot. Denser low end covers DPR 1/2/3 tightly.
          srcSet={cdnSrcSet(creator.image, [180, 280, 360, 480, 560, 720])}
          /* Frozen contract with CreatorGrid's 2 → sm:3 → xl:4 columns AND
             PageShell's px-4 sm:px-6 — change them together, never separately.
             Exact widths, not vw shorthands: a card is never a clean fraction
             of the viewport because the shell's padding and the grid's gap
             come out of it first. "50vw" claimed 206px of a 412px phone where
             the slot is really 180px, so the browser dutifully fetched the
             480w candidate for a 360w job on every card. The subtractions are
             padding + gaps: mobile 32 + 20, sm 48 + 2x24. */
          sizes={CREATOR_CARD_SIZES}
          alt={
            isUndisclosedCity(creator.city)
              ? t("dir.card.imageAlt.noCity", { name: creator.name })
              : t("dir.card.imageAlt", {
                  name: creator.name,
                  city: cityDisplay(tenant, creator.city),
                })
          }
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          width={800}
          height={1000}
          className={`${COVER_IMAGE_CLASS} img-drift relative text-transparent before:absolute before:inset-0 before:bg-[radial-gradient(120%_100%_at_50%_0%,var(--primary-soft),var(--muted)_72%)]`}
        />

        {/* Scrim keeps the overlay pills legible on any photograph. */}
        <div
          className="img-scrim pointer-events-none absolute inset-0"
          aria-hidden
        />

        {/* Top-left: rank, then trending — same quiet glass vocabulary as every
            other on-image pill; the warm flame glyph alone carries the signal.
            A gradient "hot" badge here read as ad-tile shouting, and trust is
            built by one calm pill language across the card. Sharing one row
            keeps them from stacking into the image on the 2-up mobile grid. */}
        {(rank !== undefined || creator.trending) && (
          <div className="absolute left-3 top-3 flex items-center gap-1.5">
            {rank !== undefined && (
              <span className={RANK_BADGE}>
                <span
                  className="stat font-display text-[13px] font-bold leading-none text-foreground"
                  aria-hidden
                >
                  {rank}
                </span>
                <span className="sr-only">
                  {t("dir.best.rank", { rank: String(rank) })}
                </span>
              </span>
            )}
            {creator.trending && (
              <span
                className={`microlabel inline-flex items-center gap-1 text-foreground ${GLASS_PILL}`}
              >
                <Flame
                  className="h-3.5 w-3.5 text-[var(--warning)]"
                  fill="currentColor"
                  strokeWidth={0}
                  aria-hidden
                />
                {/* On the 2-up mobile grid the label would crowd the subscriber
                    pill across the top edge (long words in el/de) — the flame
                    alone carries the signal there. A rank badge takes the same
                    room, so it hides there too once the card is numbered. */}
                <span
                  className={rank !== undefined ? "hidden" : "max-sm:hidden"}
                >
                  {t("dir.card.trending")}
                </span>
              </span>
            )}
          </div>
        )}

        {/* Top-right: headline social-proof stat. Lives on the top edge
            (opposite the trending pill at left-3 top-3) so the bottom edge only
            ever holds the price/free pill. Prefers the subscriber count; falls
            back to likes when subscribers is undisclosed (OnlyFans hides it for
            most creators) so the pill still carries a real number rather than a
            bare dash or "Undisclosed" — that label lives on the profile only.
            Hidden entirely when neither is disclosed. */}
        {!isUndisclosedStat(creator.subscribers) ? (
          <div className="absolute right-3 top-3">
            <span
              className={`stat inline-flex items-center gap-1 text-xs font-semibold text-foreground ${GLASS_PILL}`}
            >
              <Users className="h-3 w-3" aria-hidden /> {creator.subscribers}
              <span className="sr-only"> {t("profile.stats.subscribers")}</span>
            </span>
          </div>
        ) : !isUndisclosedStat(creator.likes) ? (
          <div className="absolute right-3 top-3">
            <span
              className={`stat inline-flex items-center gap-1 text-xs font-semibold text-foreground ${GLASS_PILL}`}
            >
              <Heart className="h-3 w-3" aria-hidden /> {creator.likes}
              <span className="sr-only"> {t("profile.stats.likes")}</span>
            </span>
          </div>
        ) : null}

        {/* Bottom edge: price/free pill only. The card states the current
            price plainly — no strikethrough compare at this size (discount
            styling is bazaar vocabulary; the profile carries the detail). */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end">
          {creator.freeTrial || creator.price <= 0 ? (
            /* Soft success tint — distinct but not shouting; a solid green
               "FREE" reads as a shop sticker, not a directory fact. */
            <span className="microlabel inline-flex items-center rounded-full bg-[var(--success-soft)] px-2.5 py-1 text-[var(--success-foreground)] ring-1 ring-black/5 backdrop-blur-md dark:ring-white/10">
              {t(creator.freeTrial ? "profile.trialLabel" : "dir.card.free")}
              {creator.freeTrial && creator.price > 0 && (
                <span className="ml-1">
                  · {formatPrice(creator.price)}
                  {t("profile.perMonth")}
                </span>
              )}
            </span>
          ) : (
            <span
              className={`stat inline-flex items-baseline whitespace-nowrap text-xs font-semibold text-foreground ${GLASS_PILL}`}
            >
              {formatPrice(creator.price)}
              {t("profile.perMonth")}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center gap-1.5">
          <h3 className="truncate text-[15px] font-semibold text-foreground">
            {creator.name}
          </h3>
          {creator.verified && (
            <VerifiedBadge
              className="h-[18px] w-[18px] shrink-0 text-[var(--verified)]"
              title={t("dir.card.verified")}
            />
          )}
        </div>
        <p className="caption truncate">@{creator.handle}</p>

        <div className="caption stat mt-1.5 inline-flex items-center gap-1">
          <MapPin className="h-3 w-3" aria-hidden />{" "}
          {cityDisplay(tenant, creator.city)} · {creator.age}
        </div>

        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {creator.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1">
          {creator.categories.slice(0, 3).map((cat) => (
            <span key={cat} className="tag">
              {cat}
            </span>
          ))}
          {creator.categories.length > 3 && (
            <span className="tag">+{creator.categories.length - 3}</span>
          )}
        </div>

        {/* Pinned affordance — mt-auto keeps card heights equal across a grid
            row regardless of description length. A quiet hairline-topped index
            row, not a button: the whole card is the link, and a grid of eight
            identical primary buttons reads as ad tiles. Arrow Nudge + primary
            tint on group hover keep the affordance obvious. */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-3 text-sm font-medium text-foreground transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:text-primary group-focus-visible:text-primary">
            {t("dir.card.viewProfile")}
            <ArrowUpRight className="arrow-nudge h-4 w-4" aria-hidden />
          </div>
        </div>
      </div>
    </Link>
  );
}

export const CreatorCard = memo(CreatorCardImpl);
