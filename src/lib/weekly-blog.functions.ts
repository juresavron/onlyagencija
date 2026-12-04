import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { isWeeklyBlogMarket } from "@/tenants/content/blog/weekly";

export const getWeeklyBlogCards = createServerFn({ method: "GET" })
  .inputValidator(z.object({ siteId: z.string() }))
  .handler(async ({ data: { siteId } }) => {
    if (!isWeeklyBlogMarket(siteId)) return [];
    const { listWeeklyBlogPosts } = await import("./weekly-blog.server");
    const posts = await listWeeklyBlogPosts(siteId);
    return posts.map(({ slug, title, description }) => ({
      slug,
      title,
      description,
    }));
  });

export const getWeeklyBlogArticle = createServerFn({ method: "GET" })
  .inputValidator(z.object({ siteId: z.string(), slug: z.string().max(120) }))
  .handler(async ({ data: { siteId, slug } }) => {
    const { readWeeklyBlogArticle } = await import("./weekly-blog.server");
    return readWeeklyBlogArticle(siteId, slug);
  });
