import type { AgencyEditorial } from "./types";
import { editorialPaths, resolveEditorialPath } from "./paths";
import { resolveAgencyHost } from "../hosts";
import { resolveGlobalGuidePath } from "./global-paths";
import { resolveBlogPath } from "../blog/paths";

const loaders = import.meta.glob<{ default: AgencyEditorial }>("./packs/*.ts");
const catalogs = new Map<string, AgencyEditorial>();
const pending = new Map<string, Promise<AgencyEditorial>>();

/** A country visitor downloads only that market's long-form content pack. */
export async function loadAgencyEditorial(
  marketId: string,
): Promise<AgencyEditorial> {
  const cached = catalogs.get(marketId);
  if (cached) return cached;
  const running = pending.get(marketId);
  if (running) return running;
  const loader = loaders[`./packs/${marketId}.ts`];
  if (!Object.hasOwn(editorialPaths, marketId) || !loader)
    throw new Error("Unknown agency editorial market.");
  const promise = loader()
    .then(({ default: catalog }) => {
      if (catalog.marketId !== marketId)
        throw new Error("Agency editorial market mismatch.");
      catalogs.set(marketId, catalog);
      return catalog;
    })
    .finally(() => pending.delete(marketId));
  pending.set(marketId, promise);
  return promise;
}

export function getAgencyEditorial(marketId: string): AgencyEditorial {
  const catalog = catalogs.get(marketId);
  if (!catalog) throw new Error("Agency editorial content was not loaded.");
  return catalog;
}

export async function preloadAgencyEditorialForUrl(url: URL) {
  const host = resolveAgencyHost(url.hostname);
  if (!host) return;
  if (
    host.kind === "agency" &&
    (resolveGlobalGuidePath(url.pathname) ||
      resolveBlogPath("global", url.pathname))
  ) {
    await loadAgencyEditorial("united-kingdom");
    return;
  }
  const marketId =
    host.kind === "country"
      ? host.market.id
      : url.pathname.match(/^\/markets\/([^/]+)\//)?.[1];
  if (
    marketId &&
    (resolveEditorialPath(marketId, url.pathname) ||
      resolveBlogPath(marketId, url.pathname))
  )
    await loadAgencyEditorial(marketId);
}
