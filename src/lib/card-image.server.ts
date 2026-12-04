import { SUPABASE_URL } from "@/integrations/supabase/_shared";
import {
  CARD_IMAGE_PREFIX,
  isCardImageFile,
  isCardImageWidth,
} from "./card-image";

/** Same-origin delivery of the existing public card transformations only. */
export async function serveCardImage(
  request: Request,
  cache: Pick<Cache, "match" | "put"> | null,
  ctx: unknown,
): Promise<Response> {
  const url = new URL(request.url);
  const file = url.pathname.slice(CARD_IMAGE_PREFIX.length);
  const width = Number(url.searchParams.get("w"));
  if (
    !isCardImageFile(file) ||
    !isCardImageWidth(width) ||
    [...url.searchParams.keys()].some((key) => key !== "w") ||
    url.searchParams.getAll("w").length !== 1
  ) {
    return new Response("Not found", { status: 404 });
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed", {
      status: 405,
      headers: { Allow: "GET, HEAD" },
    });
  }
  url.search = `?w=${width}`;
  const key = url.toString();
  try {
    const hit = await cache?.match(key);
    if (hit) {
      const response = new Response(
        request.method === "HEAD" ? null : hit.body,
        hit,
      );
      response.headers.set("x-image-cache", "HIT");
      return response;
    }
  } catch {
    // Cache availability must never decide whether an image loads.
  }
  const upstream = `${SUPABASE_URL}/storage/v1/render/image/public/creator-media/${file}?width=${width}&quality=70&resize=contain`;
  try {
    const origin = await fetch(upstream, {
      // Fixed format keeps the cache independent of a visitor's Accept header.
      headers: { Accept: "image/webp" },
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
    });
    if (
      !origin.ok ||
      !/^image\/(webp|jpeg|png|avif)(;|$)/.test(
        origin.headers.get("content-type") ?? "",
      )
    ) {
      await origin.body?.cancel();
      return new Response("Image unavailable", {
        status: origin.status === 404 ? 404 : 502,
        headers: { "cache-control": "no-store" },
      });
    }
    const headers = new Headers({
      "content-type": origin.headers.get("content-type")!,
      "cache-control": "public, max-age=3600, s-maxage=86400",
      "x-content-type-options": "nosniff",
      "x-image-cache": "MISS",
    });
    for (const name of ["etag", "last-modified"]) {
      const value = origin.headers.get(name);
      if (value) headers.set(name, value);
    }
    const response = new Response(origin.body, { headers });
    if (cache) {
      const store = cache.put(key, response.clone()).catch(() => {});
      const execCtx = ctx as
        | { waitUntil?: (promise: Promise<unknown>) => void }
        | undefined;
      if (typeof execCtx?.waitUntil === "function") execCtx.waitUntil(store);
      else await store;
    }
    return request.method === "HEAD" ? new Response(null, response) : response;
  } catch {
    // If the edge cannot reach Storage, retain the existing direct image path.
    return new Response(null, {
      status: 302,
      headers: { Location: upstream, "cache-control": "no-store" },
    });
  }
}
