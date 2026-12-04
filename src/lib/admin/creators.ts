import { supabase } from "@/integrations/supabase/client";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { pingSearchEngines } from "@/lib/sitemap.functions";
import { TENANTS, DEV_TENANT, localizedPath } from "@/tenants";
import type { Tables } from "@/integrations/supabase/types";

export type CreatorRow = Tables<"creators">;

export type CreatorStats = Tables<"creator_stats">;

export const RESPONSE_TIMES = [
  "< 1h",
  "< 3h",
  "< 6h",
  "< 12h",
  "< 24h",
  "1–2 days",
] as const;

export const emptyCreator: Omit<
  CreatorRow,
  "id" | "created_at" | "updated_at"
> = {
  site_id: "",
  slug: "",
  name: "",
  handle: "",
  city: "",
  city_slug: "",
  age: 21,
  bio: "",
  bio_long: "",
  description: "",
  categories: [],
  image: "",
  cover: "",
  // Empty = not disclosed — the public site hides the stat entirely.
  subscribers: "",
  likes: "",
  posts: 0,
  media: 0,
  price: 9.99,
  price_full: null,
  free_trial: false,
  joined: new Date().toISOString().slice(0, 7),
  verified: false,
  trending: false,
  languages: [],
  response_time: "",
  fact_evidence: {},
  profile_url: "",
  instagram: "",
  tiktok: "",
  telegram: "",
  // New profiles start hidden — publishing is the deliberate act via the
  // visibility switch, never a side effect of saving a half-finished draft.
  is_visible: false,
  // Managed profiles are the network's ONE exception to the disjoint-roster
  // rule, so the default is off and turning it on is always deliberate.
  is_managed: false,
  // Operator-reported new-subscriber count (managed creators only; see the
  // 20260731180000 migration). Starts unreported, so no card until a real
  // number is entered in /admin/managed.
  subs_recent: 0,
  subs_recent_at: null,
};

/**
 * Blank creator pre-stamped for a site: site_id from the switcher selection
 * (empty = operator must pick one in the form) and the tenant's default
 * creator language when the site maps to a known tenant.
 */
export function emptyCreatorForSite(
  siteId: string | null,
): typeof emptyCreator {
  const lang = siteId ? TENANTS[siteId]?.defaultCreatorLanguage : undefined;
  return {
    ...emptyCreator,
    site_id: siteId ?? "",
    languages: lang ? [lang] : [],
  };
}

/**
 * Public profile path on the creator's own site, localized via the tenant's
 * routeSlugs (e.g. gr: /dimiourgos/<slug>). Relative — resolves against the
 * current origin (dev/preview friendly).
 */
export function publicCreatorPath(
  siteId: string | null | undefined,
  slug: string,
  suffix?: string,
): string {
  const tenant = (siteId && TENANTS[siteId]) || DEV_TENANT;
  const base = `${localizedPath(tenant, "/creator")}/${slug}`;
  return suffix ? `${base}/${suffix}` : base;
}

/** Canonical absolute public profile URL (for links shared off-site). */
export function publicCreatorUrl(
  siteId: string | null | undefined,
  slug: string,
  suffix?: string,
): string {
  const tenant = (siteId && TENANTS[siteId]) || DEV_TENANT;
  return `${tenant.siteUrl}${publicCreatorPath(tenant.key, slug, suffix)}`;
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function normalizeOnlyFansUrl(raw: string): {
  url: string;
  error: string | null;
} {
  const v = raw.trim();
  if (!v) return { url: "", error: null };
  if (/^https?:\/\//i.test(v)) {
    try {
      const u = new URL(v);
      if (u.hostname.replace(/^www\./, "") !== "onlyfans.com") {
        return { url: v, error: "URL must be from onlyfans.com" };
      }
      return { url: u.toString().replace(/\/$/, ""), error: null };
    } catch {
      return { url: v, error: "Invalid URL" };
    }
  }
  const handle = v.replace(/^@/, "").replace(/^\/+/, "");
  if (!/^[a-zA-Z0-9_.-]+$/.test(handle))
    return { url: v, error: "Invalid handle" };
  return { url: `https://onlyfans.com/${handle}`, error: null };
}

/**
 * Derive the @handle and a display-name guess from a normalized OnlyFans
 * URL, so pasting the link is the first (and often only) typing the
 * operator does for identity fields.
 */
export function deriveFromOnlyFansUrl(
  url: string,
): { handle: string; name: string } | null {
  try {
    const username = new URL(url).pathname.split("/").filter(Boolean)[0] ?? "";
    if (!username) return null;
    const cleaned = username
      .replace(/[._-]+/g, " ")
      .replace(/\s*\d+$/g, "")
      .trim();
    const base = cleaned || username;
    return {
      // No "@" — the sigil is presentation. Prefixing it here is what put a
      // leading "@" on 335 of 336 rows, which then rendered as "@@handle"
      // anywhere the UI added its own (schema.org Person.alternateName, the
      // admin analytics header) and produced an identifier carrying a sigil.
      handle: username,
      name: base.charAt(0).toUpperCase() + base.slice(1),
    };
  } catch {
    return null;
  }
}

/** Which field an error points at, so a form can focus or tab to it. */
export type CreatorErrorField =
  | "slug"
  | "handle"
  | "profile_url"
  | "city"
  | null;

/**
 * Turn a Postgres failure into something the operator can act on.
 *
 * FOUR unique indexes on `creators` raise 23505, and three of them are
 * network-wide (see 20260726200000_managed_creators.sql):
 *
 *   creators_site_id_slug_key              slug, per site
 *   creators_handle_network_unique         handle, across ALL sites
 *   creators_profile_url_network_unique    OnlyFans URL, across ALL sites
 *   creators_managed_handle_per_site_unique
 *
 * Every one of them used to be reported as "That URL slug is already used on
 * this site." So the ordinary case — adding someone already listed on a
 * sibling country site — told the operator to change the slug. They change it.
 * It fails again. There is no slug that can ever work, and nothing on screen
 * names the handle or the URL. That is an unbounded retry loop sitting on top
 * of the network's disjoint-roster invariant.
 *
 * The two visible-row check constraints are here for the same reason: they are
 * reachable from the UI (a stylized name slugifies to "", a legacy city_slug),
 * and raw constraint text in a toast is not a fixable instruction.
 */
export function humanizePgError(e: unknown): {
  message: string;
  field: CreatorErrorField;
} {
  const err = e as { code?: string; message?: string; details?: string } | null;
  const blob = `${err?.message ?? ""} ${err?.details ?? ""}`;

  if (err?.code === "23505") {
    if (blob.includes("creators_site_id_slug_key"))
      return {
        message: "That URL slug is already used on this site.",
        field: "slug",
      };
    if (blob.includes("creators_handle_network_unique"))
      return {
        message:
          "That handle is already listed on another country site. A creator belongs to exactly one site unless they are managed.",
        field: "handle",
      };
    if (blob.includes("creators_profile_url_network_unique"))
      return {
        message:
          "That OnlyFans link is already listed on another country site. A creator belongs to exactly one site unless they are managed.",
        field: "profile_url",
      };
    if (blob.includes("creators_managed_handle_per_site_unique"))
      return {
        message: "This managed creator is already listed on that site.",
        field: "handle",
      };
    return { message: "That value is already taken.", field: null };
  }

  if (blob.includes("creators_visible_slug_valid"))
    return {
      message:
        "The URL slug is empty or has characters that can't appear in a URL. Set one manually before publishing — names in non-Latin scripts often produce an empty slug.",
      field: "slug",
    };
  if (blob.includes("creators_visible_city_slug_valid"))
    return {
      message:
        "The city isn't from the curated list. Pick one before publishing so the profile joins its city page.",
      field: "city",
    };

  return {
    message: err?.message || "Couldn't save.",
    field: null,
  };
}

/**
 * True when another creator on the site already owns this slug. Used by the
 * live form banner (via useSlugConflict) and re-checked fresh at save time,
 * since the debounced banner value can lag the keystrokes.
 */
export async function slugConflictExists(
  siteId: string | null,
  slug: string,
  excludeId?: string | null,
): Promise<boolean> {
  if (!siteId || !slug) return false;
  let q = supabase
    .from("creators")
    .select("id")
    .eq("site_id", siteId)
    .eq("slug", slug)
    .limit(1);
  if (excludeId) q = q.neq("id", excludeId);
  const { data, error } = await q;
  if (error) throw error;
  return (data?.length ?? 0) > 0;
}

/**
 * Debounced-input variant of slugConflictExists — surfaced inline in the
 * form instead of failing on the unique constraint at save.
 */
export function useSlugConflict(
  siteId: string | null,
  slug: string,
  excludeId?: string | null,
) {
  return useQuery({
    queryKey: ["slug-conflict", siteId ?? "none", slug, excludeId ?? "new"],
    enabled: !!siteId && !!slug,
    staleTime: 15_000,
    queryFn: () => slugConflictExists(siteId, slug, excludeId),
  });
}

export const CREATOR_PAGE_SIZE = 25;
export type CreatorFilter = "all" | "verified" | "trending" | "free" | "hidden";
export type CreatorSortKey = "name" | "city" | "price" | "views";
export type CreatorSortDir = "asc" | "desc";

type InventoryOptions = {
  siteId: string | null;
  query: string;
  filter: CreatorFilter;
  sortKey: CreatorSortKey;
  sortDir: CreatorSortDir;
  page: number;
};

type CreatorInventory = {
  rows: { creator: CreatorRow; stats: CreatorStats | null }[];
  total: number;
  summary: Record<Exclude<CreatorFilter, "all"> | "total" | "cities", number>;
};

export function useAdminCreators(enabled: boolean, options: InventoryOptions) {
  return useQuery<
    CreatorInventory,
    Error,
    CreatorInventory,
    readonly ["admin-creators", InventoryOptions]
  >({
    queryKey: ["admin-creators", options] as const,
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[1].siteId === options.siteId
        ? previous
        : undefined,
    enabled,
    queryFn: async ({ signal }): Promise<CreatorInventory> => {
      const { data, error } = await supabase
        .rpc("admin_creator_inventory", {
          _site_id: options.siteId,
          _query: options.query,
          _filter: options.filter,
          _sort: options.sortKey,
          _direction: options.sortDir,
          _page: options.page,
        })
        .abortSignal(signal);
      if (error) throw error;
      return data as unknown as CreatorInventory;
    },
  });
}

export function useDeleteCreator() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("creators").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-creators"] });
      pingSearchEngines().catch(() => {});
    },
    onError: (e: Error) => toast.error(humanizePgError(e).message),
  });
}

export function useToggleCreatorField() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      field,
      value,
    }: {
      id: string;
      field: "verified" | "free_trial" | "is_visible";
      value: boolean;
    }) => {
      const { error } = await supabase
        .from("creators")
        .update({ [field]: value } as never)
        .eq("id", id);
      if (error) throw error;
      return field;
    },
    onSuccess: (field, { value }) => {
      qc.invalidateQueries({ queryKey: ["admin-creators"] });
      // A managed creator is an ordinary `creators` row, so the same toggle is
      // reachable from two lists — and the copy audit only reports on rows the
      // public can actually see. Whichever page fired this, both must refetch.
      qc.invalidateQueries({ queryKey: ["admin-managed"] });
      qc.invalidateQueries({ queryKey: ["admin-managed-audit"] });
      if (field === "is_visible") {
        pingSearchEngines().catch(() => {});
        toast.success(
          value ? "Profile is now visible." : "Profile is now hidden.",
        );
      } else {
        toast.success("Saved");
      }
    },
    // Publishing from the row menu can hit the visible-row check constraints
    // with no form open and no field to fix — the raw constraint name was the
    // entire message the operator got.
    onError: (e: Error) => toast.error(humanizePgError(e).message),
  });
}

/** The row fields a bulk action may write. Deliberately not `trending` alone —
 *  see BULK_FIELDS below for why each one is here. */
export type BulkField = "verified" | "free_trial" | "is_visible" | "trending";

/**
 * Set one boolean on many creators at once.
 *
 * The list is 461 rows across 25 sites and every one of these was a click, a
 * dropdown menu, a menu item and a round trip — repeated. `trending` is the
 * clearest case: 135 rows carry it, it is pure curation, and it is the field an
 * operator most often wants to move in groups ("these eight are this week's
 * trending"). Doing that one row at a time is not a workflow.
 *
 * One statement, not N: `in("id", ids)` means the whole action lands or none of
 * it does, so a half-applied bulk edit is not a state the operator can end up
 * staring at.
 */
export function useBulkCreatorField() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      ids,
      field,
      value,
    }: {
      ids: string[];
      field: BulkField;
      value: boolean;
    }) => {
      if (ids.length === 0) return { field, count: 0 };
      const { error } = await supabase
        .from("creators")
        .update({ [field]: value } as never)
        .in("id", ids);
      if (error) throw error;
      return { field, count: ids.length };
    },
    onSuccess: ({ field, count }, { value }) => {
      qc.invalidateQueries({ queryKey: ["admin-creators"] });
      qc.invalidateQueries({ queryKey: ["admin-managed"] });
      qc.invalidateQueries({ queryKey: ["admin-managed-audit"] });
      if (count === 0) return;
      const noun = count === 1 ? "creator" : "creators";
      if (field === "is_visible") {
        // Visibility is the one that changes what the public sees, so it is
        // also the one that has to tell the search engines.
        pingSearchEngines().catch(() => {});
        toast.success(
          value
            ? `${count} ${noun} are now visible.`
            : `${count} ${noun} are now hidden.`,
        );
        return;
      }
      const label: Record<Exclude<BulkField, "is_visible">, string> = {
        verified: "Verified",
        free_trial: "Free trial",
        trending: "Trending",
      };
      toast.success(
        `${label[field as Exclude<BulkField, "is_visible">]} ${
          value ? "on" : "off"
        } for ${count} ${noun}.`,
      );
    },
    onError: (e: Error) => toast.error(humanizePgError(e).message),
  });
}

/**
 * Delete many creators at once.
 *
 * Kept separate from the field mutation because it is the one bulk action that
 * cannot be undone by running it again, and the caller is expected to confirm
 * with the count and the names in front of the operator first.
 */
export function useBulkDeleteCreators() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (ids: string[]) => {
      if (ids.length === 0) return 0;
      const { error } = await supabase.from("creators").delete().in("id", ids);
      if (error) throw error;
      return ids.length;
    },
    onSuccess: (count) => {
      qc.invalidateQueries({ queryKey: ["admin-creators"] });
      qc.invalidateQueries({ queryKey: ["admin-managed"] });
      if (count > 0) {
        pingSearchEngines().catch(() => {});
        toast.success(
          `${count} ${count === 1 ? "creator" : "creators"} deleted`,
        );
      }
    },
    onError: (e: Error) => toast.error(humanizePgError(e).message),
  });
}
