import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CreatorCard } from "@/components/CreatorCard";
import { CreatorGrid } from "@/components/CreatorGrid";
import { useT } from "@/hooks/useTenant";
import type { Creator } from "@/lib/creators";

/** "Similar creators" / "Popular creators" section (3-column grid). */
export function SimilarCreators({
  similar,
  similarIsFallback,
  cityLabel,
}: {
  similar: Creator[];
  similarIsFallback: boolean;
  /** Tenant-safe city display name (see cityDisplay in lib/locative). */
  cityLabel: string;
}) {
  const t = useT();
  // The seeAll catalog string currently ends in an "→" glyph; split it out so
  // the Arrow Nudge pattern animates that glyph instead of appending a second
  // icon next to it (rendered characters are unchanged). Follow-up for the
  // i18n owner: strip "→" from the seeAll catalogs so the icon fallback below
  // takes over like every other view-all link.
  const seeAll = t("profile.similar.seeAll");
  const seeAllText = seeAll.replace(/\s*→\s*$/, "");
  const seeAllHasGlyph = seeAllText !== seeAll;
  return (
    <section className="mt-12 sm:mt-20">
      <div aria-hidden className="rule-fade" />
      <div className="pt-8 sm:pt-12">
        {/* Centered Edition: eyebrow + title on the symmetric axis; the
            view-all link sits below as a centered inline link (visible at
            every breakpoint), matching the SectionHeader treatment. */}
        <div className="text-center">
          <div className="eyebrow eyebrow-rule text-primary">
            {similarIsFallback
              ? t("profile.similar.discover")
              : t("profile.similar.moreFrom", { city: cityLabel })}
          </div>
          <h2 className="h2 mt-2 text-balance">
            {similarIsFallback
              ? t("profile.similar.popular")
              : t("profile.similar.title")}
          </h2>
          <Link
            to="/creators"
            className="mt-2 inline-flex min-h-8 items-center gap-1 text-sm font-medium text-muted-foreground transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:text-foreground pointer-coarse:min-h-11"
          >
            {/* Arrow Nudge */}
            {seeAllText}
            {seeAllHasGlyph ? (
              <span aria-hidden className="arrow-nudge">
                →
              </span>
            ) : (
              <ArrowRight className="arrow-nudge h-3.5 w-3.5 shrink-0" />
            )}
          </Link>
        </div>
        {/* Shared catalog grid, capped at 3-up — a similar-row never needs
            the directory's 4-up density. */}
        <CreatorGrid className="mt-8">
          {similar.map((cr) => (
            <CreatorCard key={cr.slug} creator={cr} />
          ))}
        </CreatorGrid>
      </div>
    </section>
  );
}
