import { useMemo } from "react";
import { useCreators } from "@/lib/useCreators";
import { useTenant } from "@/hooks/useTenant";
import { citiesForTenant } from "@/tenants/cities";
import type { Creator } from "@/lib/creators";

export type CityEntry = { slug: string; name: string };

/**
 * Cities for the current tenant: the curated major-city registry (so every
 * country lists its biggest cities as indexable landing pages even with zero
 * creators) merged with any city a creator actually lives in. Registry names
 * win for curated slugs (correct diacritics); creator-only cities are added
 * from the roster.
 */
export function useCities(): {
  cities: CityEntry[];
  creators: Creator[];
  isLoading: boolean;
} {
  const tenant = useTenant();
  const { data: creators = [], isLoading } = useCreators();
  const cities = useMemo(() => {
    const bySlug = new Map<string, CityEntry>();
    for (const c of citiesForTenant(tenant.key)) bySlug.set(c.slug, c);
    for (const cr of creators) {
      // Creators with no disclosed city have an empty slug — they are
      // "nationwide" and belong to no city facet, so they never become a
      // bogus "-" chip / empty-slug city page.
      if (!cr.citySlug) continue;
      if (!bySlug.has(cr.citySlug))
        bySlug.set(cr.citySlug, { slug: cr.citySlug, name: cr.city });
    }
    return Array.from(bySlug.values()).sort((a, b) =>
      a.name.localeCompare(b.name),
    );
  }, [creators, tenant.key]);
  return { cities, creators, isLoading };
}
