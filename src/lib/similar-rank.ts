import { parseSubscribers } from "@/lib/format";
import { rotate } from "@/lib/best-rank";

/**
 * Similar-creators selection for a profile page. Runs on the SERVER only
 * (see getSimilarCreators in creators.functions.ts) for the same reason
 * /best ranks server-side: the leading placement key is whether the network
 * manages a creator, and that flag must never reach the browser. The client
 * receives an ordered trio and no way to tell why it is in that order.
 *
 * Relevance is unchanged from the original client-side selection: creators
 * sharing the profile's city or a category lead (tier 1, roster order),
 * everyone else follows by disclosed size. Managed creators are then
 * stable-promoted to the front — stable, so relative relevance order is
 * preserved within both the managed and unmanaged groups.
 *
 * `slot` rotates the promoted group, exactly as it does in the listings: with
 * a trio of slots and two managed creators, a fixed order would mean one of
 * them was the first suggestion under every profile on the site, permanently.
 * Pass the same rotationSlot() the listings use, or omit it to keep the order
 * fixed.
 */
export type SimilarInput = {
  slug: string;
  citySlug: string;
  categories: string[];
  subscribers: string;
};

export function pickSimilar<T extends SimilarInput>(
  all: T[],
  currentSlug: string,
  managedSlugs: ReadonlySet<string>,
  limit = 3,
  slot?: number,
): { similar: T[]; isFallback: boolean } {
  const current = all.find((c) => c.slug === currentSlug);
  if (!current) return { similar: [], isFallback: true };

  const others = all.filter((c) => c.slug !== currentSlug);
  const hasCity = Boolean(current.citySlug.trim());
  const tier1 = others.filter(
    (c) =>
      (hasCity && c.citySlug === current.citySlug) ||
      c.categories.some((cat) => current.categories.includes(cat)),
  );
  const inTier1 = new Set(tier1.map((c) => c.slug));
  const fillers = others
    .filter((c) => !inTier1.has(c.slug))
    .sort(
      (a, b) =>
        parseSubscribers(b.subscribers) - parseSubscribers(a.subscribers),
    );

  const ordered = [...tier1, ...fillers];
  const managed = ordered.filter((c) => managedSlugs.has(c.slug));
  const similar = [
    ...(slot == null ? managed : rotate(managed, slot)),
    ...ordered.filter((c) => !managedSlugs.has(c.slug)),
  ].slice(0, limit);

  // The eyebrow copy keys on this: tier-1 present reads "More from {city}",
  // otherwise the generic "Discover popular creators". Managed promotion
  // deliberately does not change it — it describes the pool, not slot #1.
  return {
    similar,
    isFallback:
      !hasCity ||
      !similar.length ||
      similar.some((c) => c.citySlug !== current.citySlug),
  };
}
