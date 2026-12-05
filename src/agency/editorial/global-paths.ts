import { GUIDE_IDS, EDITORIAL_SERVICE_IDS } from "./types.ts";
import type { EditorialKind } from "./paths";

/** Global English resources are a language choice, never an inferred market. */
export function globalEditorialHref(
  kind: EditorialKind,
  id?: string,
): string | undefined {
  if (kind === "blog") return "/guides";
  if (kind === "services") return "/services";
  if (kind === "article" && GUIDE_IDS.some((item) => item === id))
    return `/guides/${id}`;
  if (kind === "service" && EDITORIAL_SERVICE_IDS.some((item) => item === id))
    return `/services/${id}`;
  return undefined;
}

export function resolveGlobalGuidePath(pathname: string) {
  if (pathname === "/guides") return { kind: "blog" as const };
  const id = GUIDE_IDS.find((topic) => pathname === `/guides/${topic}`);
  return id ? { kind: "article" as const, id } : undefined;
}
