import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PageShell } from "@/components/PageShell";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { useT } from "@/hooks/useTenant";
import { buildMeta } from "@/lib/seo";
import { getWeeklyBlogCards } from "@/lib/weekly-blog.functions";
import { DEV_TENANT } from "@/tenants";
import { getBlog } from "@/tenants/content/blog";

export const Route = createFileRoute("/blog")({
  loader: async ({ context }) => {
    const siteId = (context.tenant ?? DEV_TENANT).key;
    const blog = await getBlog(siteId);
    if (!blog) throw notFound();
    const { title, description } = blog;
    const posts = blog.posts.map(({ slug, title, description }) => ({
      slug,
      title,
      description,
    }));
    const weekly = await getWeeklyBlogCards({ data: { siteId } });
    return { title, description, posts: [...weekly, ...posts] };
  },
  head: ({ match, loaderData }) =>
    loaderData
      ? buildMeta(match.context.tenant ?? DEV_TENANT, {
          title: loaderData.title,
          description: loaderData.description,
          path: "/blog",
        })
      : {},
  component: BlogPage,
});

function BlogPage() {
  const blog = Route.useLoaderData();
  const t = useT();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageShell>
        <PageHeader
          title={blog.title}
          lead={blog.description}
          breadcrumbs={[{ label: t("nav.home"), to: "/" }, { label: "Blog" }]}
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {blog.posts.map((post) => (
            <li key={post.slug}>
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="card-base card-hover group flex h-full items-start justify-between gap-5 p-6 sm:p-8"
              >
                <div>
                  <h2 className="h3 text-balance">{post.title}</h2>
                  <p className="copy mt-3">{post.description}</p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 shrink-0 text-primary"
                />
              </Link>
            </li>
          ))}
        </ul>
      </PageShell>
      <SiteFooter />
    </div>
  );
}
