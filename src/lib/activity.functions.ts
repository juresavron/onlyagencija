import { createServerFn } from "@tanstack/react-start";
import { supabasePublic } from "@/integrations/supabase/client-anon.server";
import {
  demoFixturesEnabled,
  fixtureCreators,
} from "@/lib/demo-fixtures.server";
import type { ActivityEvent, ActivityKind } from "@/lib/activity-feed";
import { sanitizeCreatorEvidence } from "@/lib/creator-evidence";

const KINDS = new Set<ActivityKind>(["subscribed", "click", "featured"]);

/**
 * Recent real activity for the live toasts (LiveActivityToaster) — a thin
 * pass-through over public.live_activity, which is where both doctrines
 * live: rows are backed by REAL creator_events (never fabricated), and the
 * choice of which creators are featured is folded into the feed server-side
 * (same as getBestCreators / getSimilarCreators — the client sees "recent
 * activity", never the placement flag). An empty array is a normal result:
 * quiet site, silent widget.
 */
export const getLiveActivity = createServerFn({ method: "GET" })
  .inputValidator((data: { siteId: string }) => {
    if (!data || typeof data.siteId !== "string" || !data.siteId) {
      throw new Error("siteId is required");
    }
    return { siteId: data.siteId };
  })
  .handler(async ({ data }): Promise<ActivityEvent[]> => {
    if (demoFixturesEnabled()) return fixtureActivity(data.siteId);
    const { data: rows, error } = await supabasePublic.rpc("live_activity", {
      p_site_id: data.siteId,
    });
    if (error) throw error;
    const events = (rows ?? []).filter(
      (r) => KINDS.has(r.kind as ActivityKind) && r.kind !== "subscribed",
    );
    if (!events.length) return [];
    // The activity RPC predates fact-level checks. Never allow its legacy
    // verification flag or an unchecked offer to reintroduce public claims.
    const { data: profiles, error: profileError } = await supabasePublic
      .from("creators")
      .select(
        "slug, handle, profile_url, instagram, tiktok, telegram, fact_evidence",
      )
      .eq("site_id", data.siteId)
      .eq("is_visible", true)
      .in("slug", [...new Set(events.map((r) => r.slug))]);
    if (profileError) throw profileError;
    const checks = new Map(
      (profiles ?? []).map((r) => [
        r.slug,
        sanitizeCreatorEvidence(r.fact_evidence, r),
      ]),
    );
    return events
      .filter((r) => checks.has(r.slug))
      .map((r) => ({
        kind: r.kind as ActivityKind,
        slug: r.slug,
        name: r.name,
        image: r.image || "",
        profileUrl: r.profile_url || null,
        handle: r.handle || null,
        country: r.country || null,
        minutesAgo: r.minutes_ago,
        total: r.total,
        price:
          checks.get(r.slug)?.price && r.price != null ? Number(r.price) : null,
        freeTrial: !!checks.get(r.slug)?.freeTrial && !!r.free_trial,
        verified: !!checks.get(r.slug)?.identity,
      }));
  });

/** Demo feed for DEMO_FIXTURES environments — visual QA without a database. */
function fixtureActivity(siteId: string): ActivityEvent[] {
  const creators = fixtureCreators(siteId);
  const seed = (
    i: number,
    over: Pick<ActivityEvent, "kind"> & Partial<ActivityEvent>,
  ): ActivityEvent[] => {
    const c = creators[i];
    if (!c) return [];
    return [
      {
        slug: c.slug,
        name: c.name,
        image: c.image,
        profileUrl: c.profileUrl ?? null,
        handle: c.handle ?? null,
        country: null,
        minutesAgo: null,
        total: null,
        price: c.price ?? null,
        freeTrial: !!c.freeTrial,
        verified: !!c.verified,
        ...over,
      },
    ];
  };
  return [
    ...seed(0, { kind: "click", country: "AT", minutesAgo: 2 }),
    ...seed(1, { kind: "subscribed", total: 4 }),
    ...seed(2, { kind: "featured" }),
  ];
}
