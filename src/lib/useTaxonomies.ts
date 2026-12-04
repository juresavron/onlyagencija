import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { isBrowser } from "@/lib/env";
import { useTenant } from "@/hooks/useTenant";

export type CategoryRow = { id: string; label: string; sort_order: number };
export type LanguageRow = {
  id: string;
  code: string;
  label: string;
  sort_order: number;
};

/**
 * Categories are per-site (site_id column, unique per site); the languages
 * table is global. Admin callers pass the site explicitly
 * (useCategoriesForSite with the switcher's siteId); public callers use the
 * tenant-scoped wrapper (useCategories).
 */

export function useCategoriesForSite(siteId: string | null | undefined) {
  return useQuery({
    queryKey: ["categories", siteId ?? "none"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("id,label,sort_order")
        .eq("site_id", siteId!)
        .order("sort_order")
        .order("label");
      if (error) throw error;
      return (data ?? []) as CategoryRow[];
    },
    staleTime: 60_000,
    enabled: isBrowser() && !!siteId,
  });
}

/** Public (site-facing) categories — scoped to the resolved tenant. */
export function useCategories() {
  return useCategoriesForSite(useTenant().key);
}

/** Languages are a global (network-wide) list — no site scoping. */
export function useLanguages() {
  return useQuery({
    queryKey: ["languages"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("languages")
        .select("id,code,label,sort_order")
        .order("sort_order")
        .order("code");
      if (error) throw error;
      return (data ?? []) as LanguageRow[];
    },
    staleTime: 60_000,
    enabled: isBrowser(),
  });
}
