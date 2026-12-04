import { resolveCountry } from "./geo.server";

/** HTML serializes geo for analytics; a shared response must agree with it. */
export function htmlCacheKey(request: Request, machinePath: boolean): string {
  if (machinePath) return request.url;
  const key = new URL(request.url);
  const geo = resolveCountry(request);
  key.searchParams.set("__html_geo", `${geo.country ?? "XX"}-${geo.source}`);
  return key.href;
}
