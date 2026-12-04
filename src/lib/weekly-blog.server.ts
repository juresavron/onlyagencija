import { supabaseAdmin } from "@/integrations/supabase/client.server";
import {
  isWeeklyBlogMarket,
  weeklyBlogDate,
  weeklyBlogPost,
} from "@/tenants/content/blog/weekly";
import type { BlogPost } from "@/tenants/content/blog/types";
import type { Database } from "@/integrations/supabase/types";

type Profile =
  Database["public"]["Functions"]["get_weekly_creator_profiles"]["Returns"][number];

async function readWeeklyBlogPosts(siteId: string, weekStart?: string) {
  if (!isWeeklyBlogMarket(siteId)) return [];
  const { data, error } = await supabaseAdmin.rpc(
    "get_weekly_creator_profiles",
    {
      p_site_id: siteId,
      p_week_start: weekStart,
    },
  );
  if (error) throw error;

  const editions = new Map<string, Profile[]>();
  for (const profile of data ?? []) {
    const edition = editions.get(profile.week_start);
    if (edition) edition.push(profile);
    else editions.set(profile.week_start, [profile]);
  }
  return Array.from(editions, ([week, profiles]) =>
    weeklyBlogPost(siteId, week, profiles[0].published_at, profiles),
  );
}

/** Resolve the requested edition explicitly; never substitute the latest one. */
export async function readWeeklyBlogArticle(siteId: string, slug: string) {
  const week = weeklyBlogDate(siteId, slug);
  if (!week) return null;
  // Keep the dated call in the same server module as the list call. The
  // production bundler previously removed the optional date when its only
  // statically visible caller was the undated list; the dated caller lived
  // behind a dynamic import in the server function.
  const posts = await readWeeklyBlogPosts(siteId, week);
  return posts.find((post) => post.slug === slug) ?? null;
}

export async function listWeeklyBlogPosts(siteId: string): Promise<BlogPost[]> {
  try {
    return await readWeeklyBlogPosts(siteId);
  } catch (error) {
    console.error("weekly blog list failed", siteId, error);
    return [];
  }
}
