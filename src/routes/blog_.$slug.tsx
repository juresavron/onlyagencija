import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { PageShell } from "@/components/PageShell";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { useT, useTenant } from "@/hooks/useTenant";
import { breadcrumbSchema, buildMeta, canonical, jsonLd } from "@/lib/seo";
import { DEV_TENANT } from "@/tenants";
import { registryCityName } from "@/tenants/cities";
import { getWeeklyBlogArticle } from "@/lib/weekly-blog.functions";
import { getBlog } from "@/tenants/content/blog";

export const Route = createFileRoute("/blog_/$slug")({
  loader: async ({ context, params }) => {
    const siteId = (context.tenant ?? DEV_TENANT).key;
    const blog = await getBlog(siteId);
    const post =
      blog?.posts.find((item) => item.slug === params.slug) ??
      (await getWeeklyBlogArticle({ data: { siteId, slug: params.slug } }));
    if (!post) throw notFound();
    return {
      ...post,
      relatedTitle: blog?.title ?? "Blog",
      relatedGuides: (blog?.posts ?? [])
        .filter((item) => item.slug !== post.slug)
        .sort(
          (a, b) =>
            Number(b.directoryLink === "/best") -
            Number(a.directoryLink === "/best"),
        )
        .slice(0, 3)
        .map(({ slug, title, description }) => ({ slug, title, description })),
    };
  },
  head: ({ match, loaderData: post }) => {
    if (!post) return {};
    const tenant = match.context.tenant ?? DEV_TENANT;
    const path = `/blog/${post.slug}`;
    const url = canonical(tenant, path);
    const meta = buildMeta(tenant, {
      title: post.title,
      description: post.description,
      path,
    });
    return {
      ...meta,
      meta: [...meta.meta, { property: "og:type", content: "article" }],
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          mainEntityOfPage: url,
          headline: post.title,
          description: post.description,
          inLanguage: tenant.locale.hreflang,
          datePublished: post.weekly?.publishedAt,
          author: {
            "@type": "Organization",
            name: tenant.name,
            url: tenant.siteUrl,
          },
          publisher: { "@id": `${tenant.siteUrl}/#organization` },
        }),
        jsonLd(
          breadcrumbSchema([
            { name: tenant.name, url: canonical(tenant, "/") },
            { name: "Blog", url: canonical(tenant, "/blog") },
            { name: post.title, url },
          ]),
        ),
      ],
    };
  },
  component: ArticlePage,
});

const directoryLabels = {
  "/creators": "nav.creators",
  "/cities": "nav.cities",
  "/free": "nav.free",
  "/best": "nav.best",
  "/new": "nav.new",
} as const;

function ArticlePage() {
  const post = Route.useLoaderData();
  const t = useT();
  const tenant = useTenant();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageShell width="narrow">
        <article>
          <PageHeader
            title={post.title}
            lead={post.description}
            breadcrumbs={[
              { label: t("nav.home"), to: "/" },
              { label: "Blog", to: "/blog" },
              { label: post.title },
            ]}
          />
          {post.weekly && (
            <section className="mb-8 space-y-4">
              <time dateTime={post.weekly.publishedAt} className="copy">
                {post.weekly.date}
              </time>
              <h2 className="h3">{post.weekly.heading}</h2>
              <ul className="grid gap-3">
                {post.weekly.profiles.map((profile) => (
                  <li key={profile.slug}>
                    <Link
                      to="/creator/$slug/{-$src}"
                      params={{ slug: profile.slug }}
                      className="card-base card-hover block p-4 sm:p-5"
                    >
                      <span className="h3 block">{profile.name}</span>
                      <span className="copy block">@{profile.handle}</span>
                      {profile.likes && (
                        <span className="copy block">{profile.likes}</span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="h3 text-balance">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="copy">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={post.directoryLink} className="btn btn-primary">
              {t(directoryLabels[post.directoryLink])}
            </Link>
            {post.directoryLink !== "/creators" && (
              <Link to="/creators" className="btn btn-secondary">
                {t("nav.creators")}
              </Link>
            )}
            {post.cities?.map((city) => (
              <Link
                key={city}
                to="/city/$city"
                params={{ city }}
                className="btn btn-secondary"
              >
                {registryCityName(tenant.key, city)}
              </Link>
            ))}
            <Link to="/blog" className="btn btn-secondary">
              Blog
            </Link>
          </div>
          {post.relatedGuides.length > 0 && (
            <section
              className="mt-12 space-y-4"
              aria-labelledby="related-guides"
            >
              <h2 id="related-guides" className="h3">
                {post.relatedTitle}
              </h2>
              <ul className="grid gap-3">
                {post.relatedGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      to="/blog/$slug"
                      params={{ slug: guide.slug }}
                      className="card-base card-hover block p-4 sm:p-5"
                    >
                      <span className="font-semibold text-foreground">
                        {guide.title}
                      </span>
                      <p className="copy mt-2">{guide.description}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </PageShell>
      <SiteFooter />
    </div>
  );
}
