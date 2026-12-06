import { createIsomorphicFn } from "@tanstack/react-start";
import type { BlogMarket } from "./contracts";
import type { PublicBlogData } from "./public.server";
export const loadPublicBlog: (
  market: BlogMarket,
  slug?: string,
) => Promise<PublicBlogData> = createIsomorphicFn()
  .server(async (market: BlogMarket, slug?: string) => {
    const { readPublicBlogData } = await import("./public.server");
    return readPublicBlogData(market, slug);
  })
  .client(async (market: BlogMarket, slug?: string) => {
    const query = new URLSearchParams({ market, ...(slug ? { slug } : {}) });
    const response = await fetch(`/api/agency-blog?${query}`, {
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(20000),
    });
    if (response.status === 404 && slug)
      return { market, post: null, peers: [] };
    if (!response.ok)
      throw new Error(
        "Articles are temporarily unavailable. Please try again.",
      );
    return response.json();
  });
