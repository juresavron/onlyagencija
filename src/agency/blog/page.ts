import { notFound } from "@tanstack/react-router";
import { loadAgencyEditorial } from "../editorial";
import { agencyMarkets } from "../markets";
import type { AgencyHost } from "../hosts";
import { AGENCY_HOSTNAME, AGENCY_ORIGIN } from "../domains";
import { INDEXABLE_AGENCY_MARKETS, promotedMarkets } from "../seo-release";
import { jsonLd } from "@/lib/seo";
import { loadPublicBlog } from "./functions";
import {
  blogMarketSchema,
  type BlogMarket,
  type PublicBlogPost,
  type PublicBlogSummary,
} from "./contracts";
import { blogCanonical, blogHref } from "./paths";
import { blogCopies } from "./copy";
export type BlogPageData = {
  market: BlogMarket;
  posts: PublicBlogSummary[];
  post?: PublicBlogPost;
  peers: PublicBlogSummary[];
};
export async function loadBlogPage(
  marketId: string,
  slug?: string,
): Promise<BlogPageData> {
  const parsed = blogMarketSchema.safeParse(marketId);
  if (!parsed.success) throw notFound();
  const market = parsed.data;
  const [data] = await Promise.all([
    loadPublicBlog(market, slug),
    loadAgencyEditorial(market === "global" ? "united-kingdom" : market),
  ]);
  if ("post" in data) {
    if (!data.post) throw notFound();
    return { market, post: data.post, posts: [], peers: data.peers };
  }
  return { market, posts: data.posts, peers: [] };
}
export function blogPageHead(
  data: BlogPageData | undefined,
  host?: AgencyHost,
) {
  if (!data) return {};
  const { market, post, posts, peers } = data;
  const copy = blogCopies[market];
  const countryHost =
    host?.kind === "country" &&
    host.market.id === market &&
    INDEXABLE_AGENCY_MARKETS.includes(market);
  const centralHost =
    market === "global" &&
    host?.kind === "agency" &&
    host.canonicalHostname === AGENCY_HOSTNAME;
  const indexable =
    (countryHost || centralHost) && (!!post || posts.length > 0);
  const canonical = blogCanonical(market, post?.slug, countryHost);
  const title = `${post?.title ?? copy.title} | Onlytop Agency`;
  const description = post?.description ?? copy.lead;
  const locale =
    agencyMarkets.find((item) => item.id === market)?.locale ?? "en-GB";
  const organization = {
    "@id": `${AGENCY_ORIGIN}/#organization`,
  };
  const hreflang =
    ((countryHost && promotedMarkets.includes(market)) || centralHost) &&
    post?.translationKey
      ? peers.filter(
          (peer) =>
            (peer.market === "global" ||
              promotedMarkets.includes(peer.market)) &&
            peer.translationKey === post.translationKey,
        )
      : [];
  const schemas: unknown[] = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      ...organization,
      name: "Onlytop Agency",
      url: `${AGENCY_ORIGIN}/`,
      logo: `${AGENCY_ORIGIN}/agency/mark.svg`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Onlytop Agency",
          item: countryHost
            ? blogCanonical(market, undefined, true).replace(/insights$/, "")
            : `${AGENCY_ORIGIN}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: copy.title,
          item: blogCanonical(market, undefined, countryHost),
        },
        ...(post
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: post.title,
                item: canonical,
              },
            ]
          : []),
      ],
    },
  ];
  if (post)
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": canonical + "#article",
      headline: post.title,
      description,
      inLanguage: locale,
      url: canonical,
      mainEntityOfPage: canonical,
      author: organization,
      publisher: organization,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
    });
  else
    schemas.push({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: copy.title,
      description,
      inLanguage: locale,
      url: canonical,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: posts.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.title,
          url: blogCanonical(market, item.slug, countryHost),
        })),
      },
    });
  const links: Array<{ rel: string; href: string; hrefLang?: string }> = [
    { rel: "canonical", href: canonical },
    ...(hreflang.length > 1
      ? hreflang.map((peer) => ({
          rel: "alternate",
          hrefLang:
            peer.market === "global"
              ? "en-GB"
              : agencyMarkets.find((item) => item.id === peer.market)!.locale,
          href: blogCanonical(peer.market, peer.slug, true),
        }))
      : []),
  ];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "robots",
        content: indexable
          ? "index, follow, max-image-preview:large, max-snippet:-1"
          : "noindex, nofollow",
      },
      { property: "og:site_name", content: "Onlytop Agency" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:locale", content: locale.replace("-", "_") },
      { property: "og:type", content: post ? "article" : "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links,
    scripts: schemas.map(jsonLd),
  };
}
