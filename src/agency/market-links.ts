import { AGENCY_ORIGIN } from "./domains";
import { getMarket } from "./markets";
import { promotedMarkets } from "./seo-release";
import { agencyEditorialHref, resolveEditorialPath } from "./editorial/paths";
import { blogHref, resolveBlogPath } from "./blog/paths";

export function marketHome(id: string) {
  const market = getMarket(id);
  if (!market) return AGENCY_ORIGIN + "/";
  return promotedMarkets.includes(id) && market.directoryDomain
    ? "https://" + market.directoryDomain + "/"
    : AGENCY_ORIGIN + "/markets/" + id;
}

// Only known equivalents redirect. No query or applicant data moves to another host.
export function publishedEquivalent(path: string) {
  const clean = path.replace(/\/+$/, "");
  const id = clean.match(/^\/markets\/([^/]+)(?:\/|$)/)?.[1];
  if (!id || !promotedMarkets.includes(id)) return;
  const home = marketHome(id);
  if (clean === "/markets/" + id) return home;
  const page = resolveEditorialPath(id, clean);
  if (page) {
    const native = agencyEditorialHref(id, page.kind, page.id, true);
    if (native) return new URL(native, home).href;
  }
  const blog = resolveBlogPath(id, clean);
  if (blog && id !== "ukraine")
    return new URL(blogHref(id, blog.slug, true), home).href;
}
