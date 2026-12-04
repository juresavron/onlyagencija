import type { Blog, BlogPost } from "./types";

const blogs = new Map<string, () => Promise<{ blog: Blog }>>([
  ["at", () => import("./at")],
  ["au", () => import("./au")],
  ["ba", () => import("./ba")],
  ["be", () => import("./be")],
  ["ch", () => import("./ch")],
  ["cz", () => import("./cz")],
  ["de", () => import("./de")],
  ["dk", () => import("./dk")],
  ["es", () => import("./es")],
  ["fi", () => import("./fi")],
  ["fr", () => import("./fr")],
  ["gb", () => import("./gb")],
  ["gr", () => import("./gr")],
  ["hr", () => import("./hr")],
  ["ie", () => import("./ie")],
  ["it", () => import("./it")],
  ["mx", () => import("./mx")],
  ["nl", () => import("./nl")],
  ["no", () => import("./no")],
  ["nz", () => import("./nz")],
  ["pl", () => import("./pl")],
  ["pt", () => import("./pt")],
  ["rs", () => import("./rs")],
  ["sct", () => import("./sct")],
  ["se", () => import("./se")],
]);

export function hasBlog(tenantKey: string): boolean {
  return blogs.has(tenantKey);
}

export async function getBlog(tenantKey: string): Promise<Blog | undefined> {
  const load = blogs.get(tenantKey);
  return load ? (await load()).blog : undefined;
}

export type BlogGuide = Pick<BlogPost, "slug" | "title">;

export async function getBlogGuide(
  tenantKey: string,
  matches: (post: BlogPost) => boolean = () => true,
): Promise<BlogGuide | null> {
  const blog = await getBlog(tenantKey);
  const post = blog?.posts.find(matches);
  return post ? { slug: post.slug, title: post.title } : null;
}
