import { describe, expect, it, vi } from "vitest";
import type { Creator } from "@/lib/creators";
import type { DirectoryFilters } from "@/lib/creator-lists";
import { selectFreeCreators } from "@/lib/creator-lists";
import { TENANTS, type SiteConfig } from "@/tenants";
import { getMessages, loadMessages, msg, tenantParams } from "@/i18n";

vi.mock("@tanstack/react-router", async (original) => ({
  ...(await original<typeof import("@tanstack/react-router")>()),
  createFileRoute: () => (options: object) => ({ options }),
}));
vi.mock("@/lib/useCreators", () => ({
  creatorsQueryOptions: () => ({}),
  bestCreatorsQueryOptions: () => ({}),
  similarCreatorsQueryOptions: () => ({}),
  useCreators: () => ({ data: [], isLoading: false }),
  useBestCreators: () => ({ data: [], isLoading: false }),
  useSimilarCreators: () => ({ data: null }),
}));
vi.mock("@/lib/creator-meta.functions", () => ({ getCreatorMeta: vi.fn() }));
vi.mock("@/lib/creators.functions", () => ({ getCreatorPage: vi.fn() }));

import { Route as HomeRoute } from "./index";
import { Route as BestRoute } from "./best";
import { Route as DirectoryRoute } from "./creators";
import { Route as FreeRoute } from "./free";
import { Route as ProfileRoute } from "./creator.$slug.{-$src}";

type Head = {
  meta: Record<string, unknown>[];
  links: Record<string, unknown>[];
  scripts: { children?: string }[];
};

function head(
  route: unknown,
  creators: Creator[],
  search: DirectoryFilters = {},
  extra: Record<string, unknown> = {},
): Head {
  return (
    route as { options: { head: (input: unknown) => Head } }
  ).options.head({
    match: { context: { tenant: TENANTS.gb as SiteConfig }, search },
    loaderData: { creators },
    ...extra,
  });
}

const profile = (index: number): Creator => ({
  slug: `profile-${index}`,
  name: index === 5 ? "Lena" : `Profile ${index}`,
  handle: `handle-${index}`,
  city: "London",
  citySlug: "london",
  age: 25,
  bio: "Profile information",
  bioLong: "",
  description: "",
  categories: ["Lifestyle"],
  image: "",
  cover: "",
  subscribers: String(index * 100),
  likes: "500k",
  posts: 10,
  media: 10,
  price: index,
  freeTrial: index % 3 === 0,
  joined: "2020-01",
  verified: false,
  trending: index < 4,
  languages: ["EN"],
  responseTime: "",
});
const roster = Array.from({ length: 21 }, (_, index) => profile(index));
const nodes = (result: Head) =>
  result.scripts.map((script) => JSON.parse(script.children ?? "{}"));
const collection = (result: Head) =>
  nodes(result).find((node) => node["@type"] === "CollectionPage");
const urls = (result: Head): string[] =>
  collection(result).mainEntity?.itemListElement.map(
    (item: { url: string }) => item.url,
  ) ?? [];

describe("listing head agrees with its visible selection", () => {
  it("marks up only the Croatian shortlist in its evidence-based order", () => {
    const check = {
      sourceUrl: "https://onlyfans.com/example",
      checkedAt: "2020-01-02T12:00:00.000Z",
    };
    const local = {
      ...check,
      countryBasis: "residency" as const,
      countryCode: "HR",
    };
    const result = head(
      BestRoute,
      [
        { ...profile(0), countryCode: "HR" },
        { ...profile(1), evidence: { location: local } },
        { ...profile(2), evidence: { location: local, price: check } },
        {
          ...profile(3),
          evidence: { location: { ...local, countryCode: "BA" } },
        },
      ],
      {},
      { match: { context: { tenant: TENANTS.hr } } },
    );
    expect(urls(result)).toEqual([
      "https://hrvatskafans.com/kreatorica/profile-2",
      "https://hrvatskafans.com/kreatorica/profile-1",
    ]);
  });

  it("omits ranked structured data for Bosnia until local checks exist", () => {
    const result = head(
      BestRoute,
      roster,
      {},
      {
        match: { context: { tenant: TENANTS.ba } },
      },
    );
    expect(collection(result)).not.toHaveProperty("mainEntity");
  });

  it("keeps the existing top ten for the UK", () => {
    expect(urls(head(BestRoute, roster))).toEqual(
      roster
        .slice(0, 10)
        .map(({ slug }) => `https://uk-fans.com/creator/${slug}`),
    );
  });

  it("does not advertise21profiles for a one-result name search", () => {
    const result = head(DirectoryRoute, roster, { q: "Lena" });
    expect(urls(result)).toEqual(["https://uk-fans.com/creator/profile-5"]);
    expect(result.meta).toContainEqual({
      name: "robots",
      content: "noindex, follow",
    });
    expect(result.meta).toContainEqual({
      name: "googlebot",
      content: "noindex, follow",
    });
    expect(result.links).toContainEqual({
      rel: "canonical",
      href: "https://uk-fans.com/creators",
    });
  });

  it("omits the ItemList for a search with no results", () => {
    const result = head(DirectoryRoute, roster, { q: "no-such-profile" });
    expect(collection(result)).not.toHaveProperty("mainEntity");
  });

  it("keeps explicit filter ordering while preserving the unfiltered index policy", () => {
    const result = head(DirectoryRoute, roster, { sort: "price-desc" });
    expect(urls(result)[0]).toBe("https://uk-fans.com/creator/profile-20");
    expect(result.meta).not.toContainEqual({
      name: "robots",
      content: "noindex, follow",
    });
  });

  it("does not load or describe a directory roster on the agency homepage", () => {
    expect(HomeRoute.options.loader).toBeUndefined();
    expect(HomeRoute.options.head).toBeUndefined();
    expect(HomeRoute.options.component).toBeDefined();
  });

  it("marks up free/trial profiles in the displayed order", () => {
    const result = head(FreeRoute, roster);
    expect(urls(result)).toEqual(
      selectFreeCreators(roster).map(
        (creator) => `https://uk-fans.com/creator/${creator.slug}`,
      ),
    );
  });

  it("does not label external OnlyFans engagement as native ProfilePage interactions", () => {
    const result = head(
      ProfileRoute,
      [],
      {},
      {
        params: { slug: "lena" },
        loaderData: {
          meta: {
            name: "Lena",
            slug: "lena",
            handle: "lena",
            bio: "A profile",
            subscribers: "500k",
            likes: "2m",
            price: 9,
          },
        },
      },
    );
    const markedProfile = nodes(result).find(
      (node) => node["@type"] === "ProfilePage",
    );
    expect(markedProfile.mainEntity).not.toHaveProperty("interactionStatistic");
    expect(markedProfile.mainEntity.sameAs).toContain(
      "https://onlyfans.com/lena",
    );
  });

  it("does not turn an unchecked recorded price or city into an offer or residential address", () => {
    const result = head(
      ProfileRoute,
      [],
      {},
      {
        params: { slug: "lena" },
        loaderData: {
          meta: {
            name: "Lena",
            handle: "lena",
            city: "London",
            city_slug: "london",
            price: 9,
          },
        },
      },
    );
    const markedProfile = nodes(result).find(
      (node) => node["@type"] === "ProfilePage",
    );
    expect(markedProfile.mainEntity).not.toHaveProperty("makesOffer");
    expect(markedProfile.mainEntity).not.toHaveProperty("address");
  });

  it("only states independently checked price and matching residence evidence", () => {
    const check = {
      sourceUrl: "https://onlyfans.com/lena",
      checkedAt: "2020-01-02T12:00:00.000Z",
    };
    const meta = {
      name: "Lena",
      handle: "lena",
      city: "London",
      city_slug: "london",
      price: 9,
      evidence: {
        price: check,
        location: { ...check, countryBasis: "residency", countryCode: "GB" },
      },
    };
    const result = head(
      ProfileRoute,
      [],
      {},
      { params: { slug: "lena" }, loaderData: { meta } },
    );
    const markedProfile = nodes(result).find(
      (node) => node["@type"] === "ProfilePage",
    );
    expect(markedProfile.mainEntity.makesOffer.price).toBe("9.00");
    expect(markedProfile.mainEntity.address).toMatchObject({
      addressLocality: "London",
      addressCountry: "GB",
    });

    const mismatch = head(
      ProfileRoute,
      [],
      {},
      {
        params: { slug: "lena" },
        loaderData: {
          meta: {
            ...meta,
            evidence: {
              location: {
                ...check,
                countryBasis: "residency",
                countryCode: "GR",
              },
            },
          },
        },
      },
    );
    const mismatchProfile = nodes(mismatch).find(
      (node) => node["@type"] === "ProfilePage",
    );
    expect(mismatchProfile.mainEntity).not.toHaveProperty("address");
    expect(mismatchProfile.mainEntity).not.toHaveProperty("makesOffer");
  });

  it("does not override Portuguese metadata with an imported English bio", async () => {
    const tenant = TENANTS.pt;
    await loadMessages(tenant.locale.lang);
    const result = head(
      ProfileRoute,
      [],
      {},
      {
        match: { context: { tenant }, search: {} },
        params: { slug: "lena" },
        loaderData: {
          meta: {
            name: "Lena",
            handle: "lena",
            bio: "This imported English biography has no recorded locale.",
          },
        },
      },
    );
    const expected = msg(
      getMessages(tenant.locale.lang),
      "profile.metaDesc.noCity",
      {
        ...tenantParams(tenant),
        name: "Lena",
        site: tenant.name,
      },
    );
    expect(result.meta).toContainEqual({
      name: "description",
      content: expected,
    });
    expect(JSON.stringify(result)).not.toContain(
      "This imported English biography",
    );
  });
});
