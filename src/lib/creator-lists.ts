import type { Creator } from "./creators";
import { parseSubscribers } from "./format";

export const ALL_CREATORS = "all";

export type DirectorySort =
  | "popular"
  | "new"
  | "price-asc"
  | "price-desc"
  | "alpha";

export type DirectoryFilters = {
  q?: string;
  city?: string;
  cat?: string;
  sort?: DirectorySort;
};

type DirectoryCreator = Pick<
  Creator,
  "name" | "handle" | "city" | "categories" | "addedAt" | "price"
>;

/** One selection for visible directory cards and their structured data. */
export function selectDirectoryCreators<T extends DirectoryCreator>(
  creators: readonly T[],
  filters: DirectoryFilters = {},
): T[] {
  const query = (filters.q ?? "").trim().toLowerCase();
  const city = filters.city ?? ALL_CREATORS;
  const category = filters.cat ?? ALL_CREATORS;
  const list = creators.filter(
    (creator) =>
      (city === ALL_CREATORS || creator.city === city) &&
      (category === ALL_CREATORS || creator.categories.includes(category)) &&
      (!query ||
        creator.name.toLowerCase().includes(query) ||
        creator.handle.toLowerCase().includes(query) ||
        creator.categories.some((label) =>
          label.toLowerCase().includes(query),
        )),
  );

  switch (filters.sort) {
    case "new":
      return list.sort((a, b) =>
        (b.addedAt ?? "").localeCompare(a.addedAt ?? ""),
      );
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "alpha":
      return list.sort((a, b) => a.name.localeCompare(b.name));
    default:
      // The default preserves the server's editorial/recommendation order.
      return list;
  }
}

/** Internal name searches are useful to visitors, not standalone landing pages. */
export function isInternalCreatorSearch(filters: DirectoryFilters): boolean {
  return Boolean(filters.q?.trim());
}

type HomeCreator = Pick<Creator, "slug" | "trending" | "subscribers">;

export function selectHomeCreators<T extends HomeCreator>(
  creators: readonly T[],
) {
  const trending = creators.filter((creator) => creator.trending).slice(0, 4);
  const sorted = [...creators].sort(
    (a, b) => parseSubscribers(b.subscribers) - parseSubscribers(a.subscribers),
  );
  const trendingSlugs = new Set(trending.map((creator) => creator.slug));
  const fresh = sorted.filter((creator) => !trendingSlugs.has(creator.slug));
  const featured =
    fresh.length >= 8
      ? fresh.slice(0, 8)
      : [
          ...fresh,
          ...sorted.filter((creator) => trendingSlugs.has(creator.slug)),
        ].slice(0, 8);
  const shown = new Set<string>();
  const visible = [...trending, ...featured].filter((creator) => {
    if (shown.has(creator.slug)) return false;
    shown.add(creator.slug);
    return true;
  });
  return { trending, featured, visible };
}

export function selectFreeCreators<
  T extends Pick<Creator, "freeTrial" | "price" | "subscribers">,
>(creators: readonly T[]): T[] {
  return creators
    .filter((creator) => creator.freeTrial || creator.price <= 0)
    .sort(
      (a, b) =>
        parseSubscribers(b.subscribers) - parseSubscribers(a.subscribers),
    );
}

/** Homepage discovery prioritizes destinations with actual listed profiles. */
export function selectPopulatedCities<T extends { slug: string }>(
  cities: readonly T[],
  creators: readonly Pick<Creator, "citySlug">[],
  limit = 12,
): (T & { count: number })[] {
  const counts = new Map<string, number>();
  for (const creator of creators) {
    if (creator.citySlug) {
      counts.set(creator.citySlug, (counts.get(creator.citySlug) ?? 0) + 1);
    }
  }
  return cities
    .map((city) => ({ ...city, count: counts.get(city.slug) ?? 0 }))
    .filter((city) => city.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}
