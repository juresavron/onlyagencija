import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { trackPageView, type PageType } from "@/lib/tracking";
import { isAgencyPath } from "@/agency/identity";

/**
 * Records one page view per navigation, for every public page.
 *
 * Keyed on the matched route's ID rather than the URL. A route ID is the
 * internal English pattern ("/city/$city"), so the same page produces the same
 * string on all 20 tenant domains and at every city — localized slugs would
 * otherwise split one page into 16 spellings, and concrete params would make
 * the breakdown unbounded.
 */
export const PAGE_TYPES: Record<string, PageType> = {
  "/creators": "creators",
  "/creator/$slug/{-$src}": "creator",
  "/cities": "cities",
  "/city/$city": "city",
  "/category/$cat": "category",
  "/best": "best",
  "/free": "free",
  "/new": "new",
  "/blog": "blog",
  "/blog_/$slug": "blog",
  "/faq": "faq",
  "/contact": "contact",
  "/add-profile": "add-profile",
  "/advertise": "advertise",
  "/terms": "legal",
  "/privacy": "legal",
  "/dmca": "legal",
};

/** Internal design work and authenticated tools are not directory traffic. */
export function isDirectoryTraffic(routeId: string): boolean {
  return (
    !!routeId &&
    !isAgencyPath(routeId) &&
    !routeId.startsWith("/admin") &&
    !routeId.startsWith("/api/")
  );
}

export function usePageViewTracking() {
  // The leaf match is the actual page; earlier entries are __root and any
  // pathless layouts, which are not pages and must not be counted.
  const routeId = useRouterState({
    select: (s) => s.matches[s.matches.length - 1]?.routeId ?? "",
  });
  // Guards React 18 StrictMode's double-invoked effects and any re-render that
  // does not change the route — without it a single visit records twice.
  const lastSent = useRef<string | null>(null);

  useEffect(() => {
    if (!isDirectoryTraffic(routeId) || routeId === lastSent.current) return;
    // The admin panel is authenticated, noindexed and not public traffic;
    // counting it would inflate every number the operator is reading.
    lastSent.current = routeId;
    trackPageView(routeId, PAGE_TYPES[routeId] ?? "other");
  }, [routeId]);
}
