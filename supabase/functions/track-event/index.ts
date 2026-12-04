// Public edge function: records creator view/click events.
// Called from the browser via sendBeacon or supabase.functions.invoke("track-event", ...).
// No JWT required; uses service-role key internally.
//
// Multi-tenant: the request Origin is matched (www-insensitively) against the
// `sites` table; the resolved site_id scopes the creator lookup and is
// stamped on every inserted row. Unknown origins are rejected.
import {
  corsHeadersFor,
  resolveSiteFromOrigin,
  json,
  str,
  bool,
  isBotUA,
  resolveGeo,
  getServiceClient,
  shouldDropPreview,
  normalizeSource,
  logDrop,
  logError,
  parseEventId,
} from "../_shared/tracking.ts";

type Body = Record<string, unknown>;

Deno.serve(async (req) => {
  const site = await resolveSiteFromOrigin(req.headers.get("origin"));
  const cors = corsHeadersFor(site?.origin ?? null);

  if (req.method === "OPTIONS")
    return new Response(null, { status: 204, headers: cors });
  if (!site) {
    logDrop("track-event", "unknown_origin", {
      origin: req.headers.get("origin") ?? null,
    });
    return json({ ok: false, error: "origin_not_allowed" }, 403, cors);
  }
  if (req.method !== "POST") return json({ ok: true }, 200, cors);
  console.log(
    JSON.stringify({
      fn: "track-event",
      phase: "received",
      site: site.siteId,
      ts: new Date().toISOString(),
    }),
  );

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return json({ ok: true }, 200, cors);
  }

  const slug = str(body.slug, 120);
  const eventTypeRaw = str(body.eventType, 16);
  const visitorId = str(body.visitorId, 80);
  const linkTypeRaw = str(body.linkType, 32);
  const placementRaw = str(body.placement, 32);
  // The surface that SET UP this click, as opposed to the control clicked.
  const assistRaw = str(body.assist, 32);
  const eventId = parseEventId(body.eventId);
  const referrer = str(body.referrer, 500);
  const userAgent = str(body.userAgent, 500);
  const source = normalizeSource(body.source);
  const utmSource = str(body.utmSource, 80);
  const utmMedium = str(body.utmMedium, 80);
  const utmCampaign = str(body.utmCampaign, 120);
  const utmContent = str(body.utmContent, 120);
  const utmTerm = str(body.utmTerm, 120);
  const landingPath = str(body.landingPath, 200);
  const isPreview = bool(body.isPreview);
  const clientCountry = str(body.country, 2);

  // Page-level traffic (homepage, listings, static pages) has no creator, so
  // it skips the creator lookup and lands in page_events instead. Everything
  // else — origin->site resolution, geo, source attribution, bot and preview
  // filtering — is deliberately shared, so the two tables mean the same thing.
  const isPageEvent = eventTypeRaw === "page";
  const pagePath = str(body.path, 200);
  const pageTypeRaw = str(body.pageType, 24);

  // Live-activity card telemetry → activity_impressions, NOT creator_events
  // (the trending score and every analytics RPC aggregate that table; toast
  // exposure must never inflate views/clicks).
  const isToastEvent =
    eventTypeRaw === "impression" || eventTypeRaw === "dismiss";
  const toastKindRaw = str(body.kind, 16);
  const ALLOWED_TOAST_KIND = new Set(["click", "subscribed", "featured"]);

  if (!visitorId) {
    logDrop("track-event", "bad_payload", { hasVisitor: false });
    return json({ ok: true }, 200, cors);
  }
  if (isPageEvent) {
    // Internal route paths only: absolute, no scheme/host, no query. Keeps a
    // forged payload from turning the path column into free-text storage.
    if (!pagePath || !/^\/[A-Za-z0-9\-/_.]{0,199}$/.test(pagePath)) {
      logDrop("track-event", "bad_page_path", { pagePath });
      return json({ ok: true }, 200, cors);
    }
  } else if (isToastEvent) {
    if (!slug || !toastKindRaw || !ALLOWED_TOAST_KIND.has(toastKindRaw)) {
      logDrop("track-event", "bad_toast_payload", { slug, toastKindRaw });
      return json({ ok: true }, 200, cors);
    }
  } else {
    if (!slug) {
      logDrop("track-event", "bad_payload", { hasSlug: false });
      return json({ ok: true }, 200, cors);
    }
    if (eventTypeRaw !== "view" && eventTypeRaw !== "click") {
      logDrop("track-event", "bad_event_type", { eventTypeRaw, slug });
      return json({ ok: true }, 200, cors);
    }
  }
  if (isBotUA(userAgent)) {
    logDrop("track-event", "bot_ua", { slug });
    return json({ ok: true }, 200, cors);
  }
  if (isPreview && shouldDropPreview()) {
    logDrop("track-event", "preview", { slug });
    return json({ ok: true, dropped: "preview" }, 200, cors);
  }

  const ALLOWED_LINK = new Set([
    "onlyfans",
    "instagram",
    "tiktok",
    "telegram",
    "share",
    "report",
    "removal",
    "profile",
  ]);
  const linkType =
    linkTypeRaw && ALLOWED_LINK.has(linkTypeRaw) ? linkTypeRaw : null;
  const ALLOWED_PLACEMENT = new Set([
    "cover",
    "sticky_cta",
    "hero_cta",
    "similar",
    "share",
    "report",
    "removal",
    "card",
    "age_gate",
    "activity_toast",
  ]);
  const placement =
    placementRaw && ALLOWED_PLACEMENT.has(placementRaw) ? placementRaw : null;
  // Closed set, same discipline as link_type/placement: the client can only
  // name a surface this function already knows about.
  const ALLOWED_ASSIST = new Set(["activity_toast"]);
  const assist = assistRaw && ALLOWED_ASSIST.has(assistRaw) ? assistRaw : null;
  // Closed set: an unrecognised bucket becomes "other" rather than creating a
  // new category, so the admin breakdown cannot be polluted from the client.
  const ALLOWED_PAGE_TYPE = new Set([
    "home",
    "creators",
    "creator",
    "cities",
    "city",
    "category",
    "best",
    "free",
    "new",
    "blog",
    "faq",
    "contact",
    "add-profile",
    "advertise",
    "legal",
    "other",
  ]);
  const pageType =
    pageTypeRaw && ALLOWED_PAGE_TYPE.has(pageTypeRaw) ? pageTypeRaw : "other";

  const supabase = getServiceClient();
  if (!supabase) {
    logError("track-event", "no_service_client", {
      slug,
      eventType: eventTypeRaw,
    });
    return json({ ok: true }, 200, cors);
  }

  // Enrichment shared by both tables, so page and creator rows are directly
  // comparable (same geo resolution, same normalized source).
  const enrichment = {
    site_id: site.siteId,
    event_id: eventId,
    visitor_id: visitorId,
    referrer,
    user_agent: userAgent,
    source,
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: utmCampaign,
    utm_content: utmContent,
    utm_term: utmTerm,
    landing_path: landingPath,
    is_preview: isPreview,
  };

  if (isToastEvent) {
    try {
      // Same site-scoped creator lookup as click/view rows; no geo (the
      // table is deliberately lean — CTR and mute-rate need no location).
      const { data: c, error: cerr } = await supabase
        .from("creators")
        .select("id")
        .eq("site_id", site.siteId)
        .eq("slug", slug)
        .maybeSingle();
      if (cerr || !c?.id) {
        logDrop("track-event", "toast_unknown_creator", {
          slug,
          site: site.siteId,
        });
        return json({ ok: true }, 200, cors);
      }
      const msRaw = Number(body.msVisible);
      const msVisible =
        eventTypeRaw === "dismiss" && Number.isFinite(msRaw) && msRaw >= 0
          ? Math.min(Math.round(msRaw), 86_400_000)
          : null;
      const { error: terr } = await supabase
        .from("activity_impressions")
        .insert({
          site_id: site.siteId,
          creator_id: c.id,
          kind: toastKindRaw,
          event: eventTypeRaw,
          visitor_id: visitorId,
          ms_visible: msVisible,
        });
      if (terr)
        logError("track-event", "toast_insert_failed", {
          slug,
          code: terr.code,
          message: terr.message,
        });
    } catch (e) {
      logError("track-event", "toast_unexpected", {
        slug,
        message: (e as Error)?.message,
      });
    }
    return json({ ok: true }, 200, cors);
  }

  if (isPageEvent) {
    try {
      const geo = await resolveGeo(req, true, clientCountry);
      const { error: perr } = await supabase.from("page_events").insert({
        ...enrichment,
        path: pagePath,
        page_type: pageType,
        country: geo.country,
        country_name: geo.country_name,
        city: geo.city,
      });
      if (perr)
        logError("track-event", "page_insert_failed", {
          path: pagePath,
          code: perr.code,
          message: perr.message,
        });
      else
        console.log(
          JSON.stringify({
            fn: "track-event",
            site: site.siteId,
            path: pagePath,
            pageType,
            event: "page",
            source,
            isPreview,
            country: geo.country,
            geo_source: geo.source,
          }),
        );
    } catch (e) {
      logError("track-event", "page_unexpected", {
        path: pagePath,
        message: (e as Error)?.message,
      });
    }
    return json({ ok: true }, 200, cors);
  }

  try {
    // creators are unique on (site_id, slug) — the lookup MUST be site-scoped.
    const [creatorRes, geo] = await Promise.all([
      supabase
        .from("creators")
        .select("id")
        .eq("site_id", site.siteId)
        .eq("slug", slug)
        .maybeSingle(),
      resolveGeo(req, true, clientCountry),
    ]);
    if (creatorRes.error) {
      logError("track-event", "creator_lookup_failed", {
        slug,
        code: creatorRes.error.code,
        message: creatorRes.error.message,
      });
      return json({ ok: true }, 200, cors);
    }
    const creatorId = creatorRes.data?.id;
    if (!creatorId) {
      logDrop("track-event", "unknown_creator", { slug, site: site.siteId });
      return json({ ok: true }, 200, cors);
    }

    const row = {
      ...enrichment,
      creator_id: creatorId,
      event_type: eventTypeRaw,
      link_type: linkType,
      placement,
      assist,
      country: geo.country,
      country_name: geo.country_name,
      city: geo.city,
    };

    // Plain insert; no dedup. Every call records a row.
    const { error: ierr } = await supabase.from("creator_events").insert(row);
    if (ierr) {
      logError("track-event", "insert_failed", {
        slug,
        eventType: eventTypeRaw,
        code: ierr.code,
        message: ierr.message,
      });
    } else
      console.log(
        JSON.stringify({
          fn: "track-event",
          site: site.siteId,
          slug,
          event: eventTypeRaw,
          linkType,
          placement,
          assist,
          source,
          isPreview,
          country: geo.country,
          geo_source: geo.source,
        }),
      );
  } catch (e) {
    logError("track-event", "unexpected", {
      slug,
      message: (e as Error)?.message,
    });
  }

  return json({ ok: true }, 200, cors);
});
