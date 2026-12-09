import { describe, expect, it } from "vitest";
import { services } from "./content";
import { AGENCY_ORIGIN, resolveAgencyHost } from "./hosts";
import { agencyPublicPageMetadata } from "./public-page-meta";
import { buildAgencyHead } from "./seo";

const value = (head: ReturnType<typeof buildAgencyHead>, key: string) =>
  head.meta.find((tag) => tag.name === key || tag.property === key)?.content;

const marketingPages = [
  ["/", "OnlyFans Management Agency for Creators | Onlytop Agency"],
  ["/services", "Creator management services — Onlytop Agency"],
  ["/approach", "Our approach to creator management — Onlytop Agency"],
  ["/markets", "Creator management markets — Onlytop Agency"],
] as const;

describe("English public marketing metadata", () => {
  it.each(marketingPages)(
    "%s has consistent page-specific search and sharing metadata",
    (pathname, expectedTitle) => {
      const metadata = agencyPublicPageMetadata(pathname)!;
      const head = buildAgencyHead({
        host: resolveAgencyHost("onlytopagency.com"),
        pathname,
      });
      expect(head.meta.find((tag) => tag.title)?.title).toBe(expectedTitle);
      expect(value(head, "description")).toBe(metadata.description);
      expect(value(head, "og:title")).toBe(expectedTitle);
      expect(value(head, "og:description")).toBe(metadata.description);
      expect(value(head, "twitter:title")).toBe(expectedTitle);
      expect(value(head, "twitter:description")).toBe(metadata.description);
      expect(value(head, "og:url")).toBe(`${AGENCY_ORIGIN}${pathname}`);
      expect(value(head, "robots")).toMatch(/^index, follow/);
    },
  );

  it.each(services)(
    "uses the actual $id offer for search and sharing",
    (service) => {
      const pathname = `/services/${service.id}`;
      const metadata = agencyPublicPageMetadata(pathname)!;
      expect(metadata.name).toBe(service.title);
      expect(metadata.description).toBe(service.description);
      const head = buildAgencyHead({
        host: resolveAgencyHost("onlytopagency.com"),
        pathname,
      });
      expect(head.meta.find((tag) => tag.title)?.title).toBe(
        `${service.title} — Onlytop Agency`,
      );
      for (const key of [
        "description",
        "og:description",
        "twitter:description",
      ])
        expect(value(head, key)).toBe(service.description);
      for (const key of ["og:title", "twitter:title"])
        expect(value(head, key)).toBe(`${service.title} — Onlytop Agency`);
    },
  );

  it("links truthful website/page identities without fictional company details", () => {
    for (const pathname of [
      ...marketingPages.map(([path]) => path),
      ...services.map((service) => `/services/${service.id}`),
    ]) {
      const head = buildAgencyHead({
        host: resolveAgencyHost("onlytopagency.com"),
        pathname,
      });
      const [organization, website, page] = head.scripts.map((script) =>
        JSON.parse(script.children),
      );
      expect(organization["@type"]).toBe("Organization");
      expect(website["@type"]).toBe("WebSite");
      expect(page).toMatchObject({
        "@type": "WebPage",
        url: `${AGENCY_ORIGIN}${pathname}`,
        isPartOf: { "@id": website["@id"] },
        publisher: { "@id": organization["@id"] },
      });
      for (const entity of [organization, website, page])
        for (const key of [
          "address",
          "founder",
          "employee",
          "review",
          "aggregateRating",
        ])
          expect(entity).not.toHaveProperty(key);
    }
  });

  it("does not assign marketing metadata to private, unknown or country paths", () => {
    for (const path of [
      "constructor",
      "__proto__",
      "/apply",
      "/agency-admin",
      "/privacy",
      "/services/not-a-service",
      "/markets/poland",
      "/insights",
      "/guides/fees",
    ])
      expect(agencyPublicPageMetadata(path)).toBeUndefined();
  });

  it("keeps local previews noindexed while showing the correct English page", () => {
    const head = buildAgencyHead({
      host: resolveAgencyHost("localhost"),
      pathname: "/services",
    });
    expect(value(head, "og:title")).toBe(
      "Creator management services — Onlytop Agency",
    );
    expect(value(head, "robots")).toBe("noindex, nofollow");
  });
});
