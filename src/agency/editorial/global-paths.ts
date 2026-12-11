import { GUIDE_IDS, EDITORIAL_SERVICE_IDS, type GuideId } from "./types.ts";
import type { EditorialKind } from "./paths";

/** Existing guide URLs stay stable; new topics use descriptive public slugs. */
const guideSlugs: Record<GuideId, string> = {
  "paid-subscribers": "how-to-get-paying-onlyfans-subscribers",
  "content-pricing": "how-to-price-onlyfans-content",
  "paid-vs-free": "paid-vs-free-onlyfans-account",
  "top-percentile": "onlyfans-top-0-01-percent",
  "legal-basics": "onlyfans-legal-basics",
  "choose-agency": "choose-agency",
  fees: "fees",
  contracts: "contracts",
  "account-ownership": "account-ownership",
  "starting-out": "starting-out",
};

/** Global English resources are a language choice, never an inferred market. */
export function globalEditorialHref(
  kind: EditorialKind,
  id?: string,
): string | undefined {
  if (kind === "blog") return "/guides";
  if (kind === "services") return "/services";
  if (kind === "article" && GUIDE_IDS.some((item) => item === id))
    return `/guides/${guideSlugs[id as GuideId]}`;
  if (kind === "service" && EDITORIAL_SERVICE_IDS.some((item) => item === id))
    return `/services/${id}`;
  return undefined;
}

export function resolveGlobalGuidePath(pathname: string) {
  if (pathname === "/guides") return { kind: "blog" as const };
  const id = GUIDE_IDS.find(
    (topic) => pathname === `/guides/${guideSlugs[topic]}`,
  );
  return id ? { kind: "article" as const, id } : undefined;
}

export function resolveGlobalServicePath(pathname: string) {
  if (pathname === globalEditorialHref("services"))
    return { kind: "services" as const };
  const id = EDITORIAL_SERVICE_IDS.find(
    (service) => pathname === globalEditorialHref("service", service),
  );
  return id ? { kind: "service" as const, id } : undefined;
}
