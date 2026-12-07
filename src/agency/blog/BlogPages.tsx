import { AgencyFrame } from "../AgencyFrame";
import { PageHeader } from "@/components/PageHeader";
import { getAgencyEditorial } from "../editorial";
import { agencyEditorialHref } from "../editorial/paths";
import { globalEditorialHref } from "../editorial/global-paths";
import { resolveCurrentAgencyHost } from "../host.functions";
import { agencyMarkets } from "../markets";
import { blogHref } from "./paths";
import { blogCopies } from "./copy";
import type {
  BlogDocument,
  BlogMarket,
  PublicBlogPost,
  PublicBlogSummary,
} from "./contracts";
import "./blog.css";

export function BlogArticleBody({
  document,
  preview = false,
}: {
  document: BlogDocument;
  preview?: boolean;
}) {
  const Heading = preview ? "h3" : "h2";
  return (
    <div className="agency-blog-body">
      {document.sections.map((section, index) => (
        <section
          key={index}
          id={`article-section-${index + 1}`}
          tabIndex={preview ? undefined : -1}
        >
          <Heading className={preview ? "h3" : "h2"}>{section.heading}</Heading>
          {section.paragraphs.map((paragraph, item) => (
            <p className="copy" key={item}>
              {paragraph}
            </p>
          ))}
          {!!section.bullets?.length && (
            <ul>
              {section.bullets.map((bullet, item) => (
                <li className="copy" key={item}>
                  {bullet}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
export function BlogPage({
  market,
  posts,
  post,
}: {
  market: BlogMarket;
  posts?: PublicBlogSummary[];
  post?: PublicBlogPost;
}) {
  const global = market === "global";
  const catalogMarket = global ? "united-kingdom" : market;
  const editorial = getAgencyEditorial(catalogMarket);
  const copy = blogCopies[market];
  const countryHost = resolveCurrentAgencyHost()?.kind === "country";
  const home = global || countryHost ? "/" : `/markets/${market}`;
  const href = (kind: "article" | "service", id: string) =>
    (global
      ? globalEditorialHref(kind, id)
      : agencyEditorialHref(market, kind, id, countryHost))!;
  const guides = post
    ? editorial.guides.filter((guide) => post.relatedGuides.includes(guide.id))
    : editorial.guides;
  return (
    <AgencyFrame>
      <div className="agency-blog-page section-sm mx-auto max-w-3xl px-4 sm:px-6">
        <PageHeader
          breadcrumbLabel={editorial.labels.breadcrumb}
          breadcrumbs={[
            { label: editorial.labels.home, to: home },
            ...(post
              ? [
                  {
                    label: copy.title,
                    to: blogHref(market, undefined, countryHost)!,
                  },
                  { label: post.title },
                ]
              : [{ label: copy.title }]),
          ]}
          title={post?.title ?? copy.title}
          lead={post?.excerpt ?? copy.lead}
        />
        {post ? (
          <article aria-label={post.title}>
            <p className="caption agency-blog-byline">
              Onlytop Agency <span aria-hidden="true">·</span>{" "}
              <time dateTime={post.publishedAt}>
                {new Intl.DateTimeFormat(
                  agencyMarkets.find((item) => item.id === market)?.locale ??
                    "en-GB",
                  {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "UTC",
                  },
                ).format(new Date(post.publishedAt))}
              </time>
            </p>
            {post.sections.length > 1 && (
              <nav
                className="agency-blog-contents card-base"
                aria-label={editorial.labels.contents}
              >
                <p className="text-sm font-semibold">
                  {editorial.labels.contents}
                </p>
                <ol>
                  {post.sections.map((section, index) => (
                    <li key={index}>
                      <a href={`#article-section-${index + 1}`}>
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <BlogArticleBody document={post} />
            {!!post.relatedServices.length && (
              <section className="agency-blog-related">
                <h2 className="h3">{copy.services}</h2>
                <ul>
                  {editorial.servicePages
                    .filter((service) =>
                      post.relatedServices.includes(service.id),
                    )
                    .map((service) => (
                      <li key={service.id}>
                        <a href={href("service", service.id)}>
                          {service.title}
                        </a>
                      </li>
                    ))}
                </ul>
              </section>
            )}
            <a
              className="btn btn-secondary"
              href={blogHref(market, undefined, countryHost)}
            >
              {copy.back}
            </a>
          </article>
        ) : (
          <div className="agency-blog-cards">
            {posts?.length ? (
              posts.map((item) => (
                <a
                  className="card-base card-hover"
                  href={blogHref(market, item.slug, countryHost)}
                  key={item.slug}
                >
                  <h2 className="h3">{item.title}</h2>
                  <p className="copy">{item.description}</p>
                  <span className="caption">{copy.read}</span>
                </a>
              ))
            ) : (
              <p className="copy">{copy.empty}</p>
            )}
          </div>
        )}
        {!!guides.length && (
          <section className="agency-blog-related">
            <h2 className="h3">{post ? copy.related : copy.guides}</h2>
            <ul>
              {guides.map((guide) => (
                <li key={guide.id}>
                  <a href={href("article", guide.id)}>{guide.title}</a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <a
          className="btn btn-primary"
          href={global ? "/apply" : `/apply?market=${market}`}
        >
          {copy.apply}
        </a>
      </div>
    </AgencyFrame>
  );
}
