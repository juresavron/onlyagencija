import { createServerFn } from "@tanstack/react-start";
import { supabasePublic } from "@/integrations/supabase/client-anon.server";
import {
  demoFixturesEnabled,
  fixtureCreators,
} from "@/lib/demo-fixtures.server";
import type { Creator } from "@/lib/creators";
import { sanitizeCreatorEvidence } from "@/lib/creator-evidence";
import { rotationSlot, sortByRank } from "@/lib/best-rank";
import { pickSimilar } from "@/lib/similar-rank";
import type { Tables } from "@/integrations/supabase/types";

type Row = Tables<"creators">;

/** One tenant-scoped read supplies the roster, profile head and suggestions. */
export const getCreatorPage = createServerFn({ method: "GET" })
  .inputValidator((data: { siteId: string; slug: string }) => {
    if (
      !data ||
      typeof data.siteId !== "string" ||
      !data.siteId ||
      typeof data.slug !== "string" ||
      !data.slug
    )
      throw new Error("siteId and slug are required");
    return { siteId: data.siteId, slug: data.slug };
  })
  .handler(async ({ data }) => {
    const slot = rotationSlot();
    let rows: Row[] = [];
    let publicRows: Creator[];
    if (demoFixturesEnabled()) {
      publicRows = fixtureCreators(data.siteId);
    } else {
      const result = await supabasePublic
        .from("creators")
        .select("*")
        .eq("site_id", data.siteId)
        .eq("is_visible", true)
        .order("created_at", { ascending: false });
      if (result.error) throw result.error;
      rows = result.data ?? [];
      publicRows = rows.map(mapCreatorRow);
    }
    const rawBySlug = new Map(rows.map((row) => [row.slug, row]));
    const managed = new Set(
      rows.filter((row) => row.is_managed).map((row) => row.slug),
    );
    const creators = sortByRank(
      publicRows,
      (creator) => {
        const raw = rawBySlug.get(creator.slug);
        return {
          managed: managed.has(creator.slug),
          subscribers: creator.subscribers,
          likes: creator.likes,
          trending: creator.trending,
          verified: raw?.verified ?? creator.verified,
          joined: creator.joined,
        };
      },
      slot,
    );
    const creator = publicRows.find((row) => row.slug === data.slug);
    const raw = rawBySlug.get(data.slug);
    // Explicit public fields only: raw flags, internal ids and stored evidence
    // never reach the serialized loader payload.
    const meta = creator
      ? {
          name: creator.name,
          bio: creator.bio,
          image: creator.image,
          cover: creator.cover,
          city: creator.city,
          city_slug: creator.citySlug,
          slug: creator.slug,
          handle: creator.handle,
          instagram: creator.instagram ?? "",
          tiktok: creator.tiktok ?? "",
          telegram: creator.telegram ?? "",
          profile_url: creator.profileUrl ?? "",
          subscribers: creator.subscribers,
          likes: creator.likes,
          price: creator.price,
          price_full: creator.priceFull,
          verified: !!creator.evidence?.identity,
          free_trial: !!creator.evidence?.freeTrial && creator.freeTrial,
          evidence: creator.evidence ?? {},
          countryBasis: creator.countryBasis ?? "unknown",
          countryCode: creator.countryCode,
          created_at: raw?.created_at ?? null,
          updated_at: raw?.updated_at ?? null,
        }
      : null;
    return {
      creators,
      meta,
      similar: pickSimilar(publicRows, data.slug, managed, 3, slot),
    };
  });

export const mapCreatorRow = (r: Row): Creator => {
  const evidence = sanitizeCreatorEvidence(r.fact_evidence, r);
  return {
    slug: r.slug,
    name: r.name,
    handle: r.handle,
    city: r.city,
    citySlug: r.city_slug,
    age: r.age,
    bio: r.bio,
    bioLong: r.bio_long,
    description: r.description,
    categories: r.categories,
    // Random-photo placeholders are a fixtures-only affordance. A production
    // row without an image must NOT show a stranger's stock photo (misleading,
    // third-party LCP dependency) — the card/hero brand-wash fallbacks handle
    // the empty string.
    image:
      r.image ||
      (demoFixturesEnabled()
        ? `https://picsum.photos/seed/${r.slug}/800/1000`
        : ""),
    cover:
      r.cover ||
      (demoFixturesEnabled()
        ? `https://picsum.photos/seed/${r.slug}-c/1600/600`
        : ""),
    subscribers: r.subscribers,
    likes: r.likes,
    posts: r.posts,
    media: r.media,
    price: Number(r.price),
    priceFull: r.price_full != null ? Number(r.price_full) : null,
    freeTrial: !!evidence.freeTrial && r.free_trial,
    joined: r.joined,
    addedAt: r.created_at,
    verified: !!evidence.identity,
    trending: r.trending,
    languages: r.languages,
    responseTime: evidence.responseTime ? r.response_time : "",
    evidence,
    countryBasis: evidence.location?.countryBasis ?? "unknown",
    countryCode: evidence.location?.countryCode,
    profileUrl: r.profile_url || null,
    instagram: r.instagram || undefined,
    tiktok: r.tiktok || undefined,
    telegram: r.telegram || undefined,
  };
};

/**
 * All visible creators for ONE tenant site (creators are site-scoped rows),
 * returned in the network's canonical ranking — managed creators first.
 *
 * Ordered on the SERVER, for the reason spelled out in best-rank.ts: the first
 * ranking key is `is_managed`, and that flag must not reach the browser. What
 * ships is a list in an order; nothing in the payload says why. `mapRow`
 * deliberately has no `managed` field and must not grow one.
 *
 * This is the base order for every page that reads the roster. Two of them —
 * /city and /category — do not sort at all, so they were showing creators in
 * database insertion order. And /creators sorted "Most popular" by subscribers,
 * which is the exact inversion best-rank.ts exists to prevent: 335 of 336
 * creators disclose likes and only 25 disclose subscribers, so subscriber-first
 * ranks disclosure rather than size. Ranking here fixes all three at once and
 * leaves one ranking doctrine on the site instead of three.
 *
 * The DB order (newest first) is kept as the base, and Array#sort is stable, so
 * creators the ranking cannot separate still come out newest-first.
 *
 * rotationSlot() rotates which managed creator leads (see rotateLeaders).
 * Every roster read on the site passes it, including the two below, so the
 * directory, /best and a profile's suggestions agree on who leads within a
 * slot — a visitor clicking between them sees one answer, not three. Across a
 * turn of the hour they can of course differ, which is the rotation working.
 */
export const getAllCreators = createServerFn({ method: "GET" })
  .inputValidator((data: { siteId: string }) => {
    if (!data || typeof data.siteId !== "string" || !data.siteId) {
      throw new Error("siteId is required");
    }
    return { siteId: data.siteId };
  })
  .handler(async ({ data }) => {
    if (demoFixturesEnabled()) {
      // Fixtures carry no managed flag; rank them on the remaining keys so a
      // dev directory is still ordered rather than arbitrary.
      return sortByRank(
        fixtureCreators(data.siteId),
        (c) => ({
          managed: false,
          subscribers: c.subscribers,
          likes: c.likes,
          trending: c.trending,
          verified: c.verified,
          joined: c.joined,
        }),
        rotationSlot(),
      );
    }
    const { data: rows, error } = await supabasePublic
      .from("creators")
      .select("*")
      .eq("site_id", data.siteId)
      .eq("is_visible", true)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return sortByRank(
      rows ?? [],
      (r) => ({
        managed: r.is_managed ?? false,
        subscribers: r.subscribers,
        likes: r.likes,
        trending: r.trending,
        verified: r.verified,
        joined: r.joined,
      }),
      rotationSlot(),
    ).map(mapCreatorRow);
  });

/**
 * The ranked top N for /best, ordered on the SERVER.
 *
 * A separate function rather than a client-side sort over getAllCreators,
 * because the first ranking key is `is_managed` and that flag must not reach
 * the browser: a managed profile is deliberately indistinguishable from any
 * other on every public surface, and a boolean in a page's serialized loader
 * data is a label whether or not anything renders it. Here the client gets an
 * ordered list of ten creators and no way to tell why they are in that order.
 *
 * It also ships less: /best rendered ten cards out of a payload carrying the
 * whole roster.
 */
export const getBestCreators = createServerFn({ method: "GET" })
  .inputValidator((data: { siteId: string; limit?: number }) => {
    if (!data || typeof data.siteId !== "string" || !data.siteId) {
      throw new Error("siteId is required");
    }
    const limit = Number(data.limit);
    return {
      siteId: data.siteId,
      limit: Number.isFinite(limit) ? Math.min(Math.max(limit, 1), 50) : 10,
    };
  })
  .handler(async ({ data }) => {
    if (demoFixturesEnabled()) {
      // Fixtures carry no managed flag; rank them on the remaining keys so a
      // dev /best is still ordered rather than arbitrary.
      return sortByRank(
        fixtureCreators(data.siteId),
        (c) => ({
          managed: false,
          subscribers: c.subscribers,
          likes: c.likes,
          trending: c.trending,
          verified: c.verified,
          joined: c.joined,
        }),
        rotationSlot(),
      ).slice(0, data.limit);
    }
    const { data: rows, error } = await supabasePublic
      .from("creators")
      .select("*")
      .eq("site_id", data.siteId)
      .eq("is_visible", true);
    if (error) throw error;
    return sortByRank(
      rows ?? [],
      (r) => ({
        managed: r.is_managed ?? false,
        subscribers: r.subscribers,
        likes: r.likes,
        trending: r.trending,
        verified: r.verified,
        joined: r.joined,
      }),
      rotationSlot(),
    )
      .slice(0, data.limit)
      .map(mapCreatorRow);
  });

/**
 * The "similar creators" trio for a profile page, selected on the SERVER.
 *
 * Same doctrine as getBestCreators: managed creators lead the suggestions,
 * and that placement decision must not be readable in the browser — so the
 * managed flag is folded into the ORDER here and never serialized. Relevance
 * (same city / shared category first, then disclosed size) is unchanged from
 * the old client-side selection; see pickSimilar for the exact rules.
 */
export const getSimilarCreators = createServerFn({ method: "GET" })
  .inputValidator((data: { siteId: string; slug: string; limit?: number }) => {
    if (!data || typeof data.siteId !== "string" || !data.siteId) {
      throw new Error("siteId is required");
    }
    if (typeof data.slug !== "string" || !data.slug) {
      throw new Error("slug is required");
    }
    const limit = Number(data.limit);
    return {
      siteId: data.siteId,
      slug: data.slug,
      limit: Number.isFinite(limit) ? Math.min(Math.max(limit, 1), 12) : 3,
    };
  })
  .handler(
    async ({ data }): Promise<{ similar: Creator[]; isFallback: boolean }> => {
      if (demoFixturesEnabled()) {
        // Fixtures carry no managed flag; the trio is still relevance-ranked.
        return pickSimilar(
          fixtureCreators(data.siteId),
          data.slug,
          new Set<string>(),
          data.limit,
          rotationSlot(),
        );
      }
      const { data: rows, error } = await supabasePublic
        .from("creators")
        .select("*")
        .eq("site_id", data.siteId)
        .eq("is_visible", true)
        // Matches getAllCreators' order, so tier-1 relevance keeps the same
        // roster order the client-side selection used to see.
        .order("created_at", { ascending: false });
      if (error) throw error;
      const all = rows ?? [];
      const managedSlugs = new Set(
        all.filter((r) => r.is_managed).map((r) => r.slug),
      );
      return pickSimilar(
        all.map(mapCreatorRow),
        data.slug,
        managedSlugs,
        data.limit,
        rotationSlot(),
      );
    },
  );
