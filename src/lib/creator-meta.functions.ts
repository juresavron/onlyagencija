import { createServerFn } from "@tanstack/react-start";
import { sanitizeCreatorEvidence } from "@/lib/creator-evidence";
import { supabasePublic } from "@/integrations/supabase/client-anon.server";
import {
  demoFixturesEnabled,
  fixtureCreators,
} from "@/lib/demo-fixtures.server";

export const getCreatorMeta = createServerFn({ method: "GET" })
  .inputValidator((data: { slug: string; siteId: string }) => {
    if (!data || typeof data.slug !== "string" || !data.slug) {
      throw new Error("slug is required");
    }
    if (typeof data.siteId !== "string" || !data.siteId) {
      throw new Error("siteId is required");
    }
    return { slug: data.slug, siteId: data.siteId };
  })
  .handler(async ({ data }) => {
    if (demoFixturesEnabled()) {
      const c = fixtureCreators(data.siteId).find((f) => f.slug === data.slug);
      return {
        meta: c
          ? {
              name: c.name,
              bio: c.bio,
              image: c.image,
              cover: c.cover,
              city: c.city,
              city_slug: c.citySlug,
              verified: !!c.evidence?.identity,
              evidence: c.evidence ?? {},
              countryBasis: c.countryBasis ?? "unknown",
              countryCode: c.countryCode,
              slug: c.slug,
              handle: c.handle,
              instagram: c.instagram ?? "",
              tiktok: c.tiktok ?? "",
              telegram: c.telegram ?? "",
              profile_url: c.profileUrl ?? "",
              subscribers: c.subscribers,
              likes: c.likes,
              // Feeds the profile's subscription Offer (see subscriptionOffer).
              price: c.price,
              price_full: c.priceFull,
              free_trial: !!c.evidence?.freeTrial && c.freeTrial,
              created_at: null,
              updated_at: null,
            }
          : null,
      };
    }
    // postgrest-js does NOT reject on a query error unless throwOnError is
    // set: it resolves with { data: null, error }. Destructuring only `data`
    // turned every transient DB failure into a null row, which the caller in
    // creator.$slug.{-$src}.tsx reads as notFound() — a 404 on a profile that
    // exists. Rethrow so a failure surfaces as a failure. Mirrors the same
    // fix in sitemap.server.ts and the sibling reads around it.
    const { data: row, error } = await supabasePublic
      .from("creators")
      .select(
        "name, bio, image, cover, city, city_slug, verified, slug, handle, instagram, tiktok, telegram, profile_url, subscribers, likes, price, price_full, free_trial, fact_evidence, created_at, updated_at",
      )
      .eq("site_id", data.siteId)
      .eq("slug", data.slug)
      .eq("is_visible", true)
      .maybeSingle();
    if (error) throw error;
    if (!row) return { meta: null };
    const evidence = sanitizeCreatorEvidence(row.fact_evidence, row);
    const { fact_evidence: _storedEvidence, ...meta } = row;
    return {
      meta: {
        ...meta,
        verified: !!evidence.identity,
        free_trial: !!evidence.freeTrial && meta.free_trial,
        evidence,
        countryBasis: evidence.location?.countryBasis ?? "unknown",
        countryCode: evidence.location?.countryCode,
      },
    };
  });
