// Creator view/click tracking. Thin wrapper around analytics-client.
// Deduplication has been intentionally removed — every call produces one event.
import {
  resolveAttribution,
  getVisitorId,
  isBot,
  newEventId,
  sendEvent,
} from "./analytics-client";
import { hasLocalStorage } from "@/lib/env";
import { toastAssist } from "@/lib/activity-attribution";

export type LinkType =
  | "onlyfans"
  | "instagram"
  | "tiktok"
  | "telegram"
  | "share"
  | "report"
  | "removal"
  // Internal navigation to a creator profile. Currently only the live-activity
  // banner reports it — cards and grids stay untracked, so this stays a clean
  // measure of what that widget sends into profiles.
  | "profile";
export type Placement =
  | "cover"
  | "sticky_cta"
  | "hero_cta"
  | "similar"
  | "share"
  | "report"
  | "removal"
  | "card"
  | "age_gate"
  | "activity_toast";

/**
 * The surface that sent the visitor to where the click happened. Mirrors
 * ALLOWED_ASSIST in the track-event edge function, which drops anything else.
 */
export type Assist = "activity_toast";

/**
 * Coarse page buckets. Kept in sync with ALLOWED_PAGE_TYPE in the track-event
 * edge function, which falls back to "other" for anything it does not know —
 * so a stale client can never invent a new category server-side.
 */
export type PageType =
  | "home"
  | "creators"
  | "creator"
  | "cities"
  | "city"
  | "category"
  | "best"
  | "free"
  | "new"
  | "blog"
  | "faq"
  | "contact"
  | "add-profile"
  | "advertise"
  | "legal"
  | "other";

function commonPayload(slug: string) {
  const a = resolveAttribution();
  return {
    slug,
    visitorId: getVisitorId(),
    referrer: a.referrer,
    userAgent:
      typeof navigator !== "undefined"
        ? navigator.userAgent?.slice(0, 500) || null
        : null,
    source: a.source,
    utmSource: a.utmSource,
    utmMedium: a.utmMedium,
    utmCampaign: a.utmCampaign,
    utmContent: a.utmContent,
    utmTerm: a.utmTerm,
    landingPath: a.landingPath,
    isPreview: a.isPreview,
  };
}

export function trackView(slug: string) {
  if (!hasLocalStorage() || isBot() || !slug) return;
  sendEvent("track-event", {
    ...commonPayload(slug),
    eventType: "view",
    // Credit the promotional banner for the profile visits it produces, not
    // only for the outbound clicks. A visit it sent used to record as an
    // ordinary view with source "direct" — indistinguishable from someone who
    // typed the URL — so the banner's most common outcome, "she opened the
    // profile", was invisible in the feed and in every per-source total.
    //
    // The note is creator-scoped, 10-minute, session-only (see
    // activity-attribution), so this cannot quietly claim a visit the banner
    // did not set up. `source` is deliberately untouched: it records how the
    // visitor reached the SITE, and overwriting it here would erase the real
    // acquisition channel of everyone the banner forwards.
    assist: toastAssist(slug),
    eventId: newEventId(),
  });
}

/**
 * One row per page shown, including the homepage — the traffic denominator the
 * creator-scoped events could never provide (creator_events.creator_id is NOT
 * NULL, so a homepage visit had nowhere to go and was simply not counted).
 *
 * `path` is the ROUTE PATTERN, not the visited URL: "/city/$city" rather than
 * "/city/praha", and always the internal English form rather than the tenant's
 * localized slug. That keeps one page as one string across all 25 domains, so
 * the admin breakdown aggregates instead of fragmenting into 16 spellings of
 * the same page.
 */
export function trackPageView(path: string, pageType: PageType) {
  if (!hasLocalStorage() || isBot() || !path) return;
  sendEvent("track-event", {
    // slug is meaningless for a page event; the function branches on eventType.
    ...commonPayload(""),
    eventType: "page",
    path,
    pageType,
    eventId: newEventId(),
  });
}

/**
 * Live-activity card telemetry — impressions and dismissals, landing in the
 * dedicated activity_impressions table (NOT creator_events: view/click
 * aggregates and the trending score must never absorb toast exposure).
 * `kind` is the card type shown; `msVisible` rides on dismissals so the
 * mute-rate query can also see how fast people close it.
 */
export type ToastTelemetry = "impression" | "dismiss";
export function trackToast(
  slug: string,
  event: ToastTelemetry,
  kind: string,
  msVisible?: number,
) {
  if (!hasLocalStorage() || isBot() || !slug) return;
  sendEvent("track-event", {
    ...commonPayload(slug),
    eventType: event,
    kind,
    msVisible: msVisible != null ? Math.round(msVisible) : null,
    eventId: newEventId(),
  });
}

/**
 * `assist` is the surface that SET UP the click, kept separate from
 * `placement`, which stays the control actually pressed. The live-activity
 * banner is the only assist today: a visitor it sends to a profile who then
 * subscribes from the profile's own CTA is a click the banner earned, and
 * without this the row read as an ordinary hero_cta click with no trace of
 * what caused it. See lib/activity-attribution.
 */
export function trackClick(
  slug: string,
  linkType: LinkType,
  placement: Placement = "card",
  assist?: Assist | null,
) {
  if (!hasLocalStorage() || isBot() || !slug) return;
  sendEvent("track-event", {
    ...commonPayload(slug),
    eventType: "click",
    linkType,
    placement,
    assist: assist ?? null,
    eventId: newEventId(),
  });
}
