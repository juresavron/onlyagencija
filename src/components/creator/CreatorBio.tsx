import { lazy, Suspense } from "react";
import { useT } from "@/hooks/useTenant";
import type { Creator } from "@/lib/creators";

// Lazy: RemovalDialog imports @/lib/removal which pulls the browser
// supabase-js client (~55 KB gz) — statically importing it here preloaded
// that whole chunk on every public profile view. Deferred, it loads only for
// the rare visitor who actually opens the removal/report dialog.
const RemovalDialog = lazy(() =>
  import("@/components/creator/RemovalDialog").then((m) => ({
    default: m.RemovalDialog,
  })),
);

/** "About the creator" bio copy (or a generated fallback) plus the
 * removal/report actions. */
export function CreatorBio({
  creator,
  cityLabel,
  joinedHuman,
}: {
  creator: Creator;
  /** Tenant-safe city display name (see cityDisplay in lib/locative). */
  cityLabel: string;
  joinedHuman: string;
}) {
  const t = useT();
  const hasBio = !!(creator.description?.trim() || creator.bioLong?.trim());

  return (
    <div className="order-2 sm:border-t sm:border-border sm:pt-6 lg:order-1">
      <h2 className="h3">{t("profile.about")}</h2>
      {hasBio ? (
        <>
          {creator.description && (
            <p className="lead mt-4 max-w-prose text-foreground">
              {creator.description}
            </p>
          )}
          {creator.bioLong && creator.bioLong !== creator.description && (
            <p className="mt-3 max-w-prose copy">{creator.bioLong}</p>
          )}
        </>
      ) : (
        <p className="mt-4 max-w-prose copy">
          {t("profile.bio.fallback", {
            name: creator.name,
            age: creator.age,
            city: cityLabel,
            joined: joinedHuman,
          })}
          {creator.languages?.length
            ? t("profile.bio.speaks", {
                languages: creator.languages.join(", "),
              })
            : ""}
          .
        </p>
      )}

      {/* Owner removal + report actions — quiet, but discoverable (min-h
          keeps the tap target ≥44px). BOTH open tracked dialogs writing
          first-class removal_requests rows (kind removal/report), so every
          profile issue lands in the same handled-tracked admin queue —
          reports used to pre-fill the contact form and get lost in the
          generic message list. */}
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1">
        {/* No fallback UI: the triggers are quiet text links, so a spinner
            would be louder than the thing it stands in for. */}
        <Suspense fallback={null}>
          <RemovalDialog creator={creator} />
          <RemovalDialog creator={creator} kind="report" />
        </Suspense>
      </div>
    </div>
  );
}
