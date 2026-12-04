import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { hasLocalStorage } from "@/lib/env";

export type SiteRow = {
  id: string;
  domain: string;
  name: string;
  is_live: boolean;
};

/** localStorage key for the operator's last selected site. */
const STORAGE_KEY = "admin-site";
/** Sentinel stored value for the "Sve stranice" (all sites) selection. */
const ALL = "all";

export type SiteSwitcher = {
  /** Selected site id, or null = all sites (dashboards / messages). */
  siteId: string | null;
  setSiteId: (id: string | null) => void;
  sites: SiteRow[];
  sitesLoading: boolean;
  sitesError: boolean;
  retrySites: () => void;
};

const SiteSwitcherContext = createContext<SiteSwitcher | null>(null);

/**
 * Network-wide site switcher for the admin panel. Loads the sites table
 * (anon-readable), persists the selection in localStorage and defaults to
 * the first site. `siteId === null` means "all sites".
 */
export function SiteSwitcherProvider({ children }: { children: ReactNode }) {
  const {
    data: sites,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["admin-sites"],
    staleTime: 5 * 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("sites")
        .select("id,domain,name,is_live")
        .order("id");
      if (error) throw error;
      return (data ?? []) as SiteRow[];
    },
  });

  // "all" | site id | null (no stored choice yet). Admin renders client-side
  // only (ssr: false on /admin), so reading localStorage in the initializer
  // is safe.
  const [selection, setSelection] = useState<string | null>(() =>
    hasLocalStorage() ? localStorage.getItem(STORAGE_KEY) : null,
  );

  // Heal a stored id that no longer exists in the sites table.
  useEffect(() => {
    if (!sites || sites.length === 0 || !selection) return;
    if (selection !== ALL && !sites.some((s) => s.id === selection)) {
      setSelection(sites[0].id);
    }
  }, [sites, selection]);

  const setSiteId = useCallback((id: string | null) => {
    const v = id ?? ALL;
    setSelection(v);
    if (hasLocalStorage()) localStorage.setItem(STORAGE_KEY, v);
  }, []);

  const retrySites = useCallback(() => {
    void refetch();
  }, [refetch]);

  const value = useMemo<SiteSwitcher>(() => {
    // No stored choice yet -> default to the first site once loaded.
    const effective = selection ?? sites?.[0]?.id ?? null;
    return {
      siteId: effective === ALL ? null : effective,
      setSiteId,
      sites: sites ?? [],
      sitesLoading: isPending,
      sitesError: !sites && isError,
      retrySites,
    };
  }, [selection, sites, isPending, isError, setSiteId, retrySites]);

  return (
    <SiteSwitcherContext.Provider value={value}>
      {children}
    </SiteSwitcherContext.Provider>
  );
}

export function useSiteSwitcher(): SiteSwitcher {
  const ctx = useContext(SiteSwitcherContext);
  if (!ctx)
    throw new Error("useSiteSwitcher must be used within SiteSwitcherProvider");
  return ctx;
}
