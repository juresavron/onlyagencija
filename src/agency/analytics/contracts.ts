import { z } from "zod";
import { MARKET_IDS } from "../markets";

export const ANALYTICS_PAGES = [
  "home",
  "services",
  "approach",
  "markets",
  "apply",
  "guides",
  "insights",
  "privacy",
  "terms",
  "guide:paid-subscribers",
  "guide:content-pricing",
  "guide:paid-vs-free",
  "guide:top-percentile",
  "guide:legal-basics",
  "guide:choose-agency",
  "guide:fees",
  "guide:contracts",
  "guide:account-ownership",
  "guide:starting-out",
  "service:strategy",
  "service:content",
  "service:community",
  "service:operations",
] as const;
export type AnalyticsPage = (typeof ANALYTICS_PAGES)[number] | `blog:${string}`;
export const analyticsPage = z.union([
  z.enum(ANALYTICS_PAGES),
  z
    .string()
    .regex(/^blog:[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .min(8)
    .max(105),
]);
export const ANALYTICS_SOURCES = [
  "direct",
  "internal",
  "onlyworld",
  "google",
  "bing",
  "duckduckgo",
  "instagram",
  "facebook",
  "tiktok",
  "youtube",
  "x",
  "telegram",
  "reddit",
  "other",
] as const;
export type AnalyticsSource = (typeof ANALYTICS_SOURCES)[number];
export const ANALYTICS_SITES = ["global", ...MARKET_IDS] as const;
export const analyticsInput = z
  .object({
    page: analyticsPage,
    source: z.enum(ANALYTICS_SOURCES),
    market: z.enum(MARKET_IDS).optional(),
  })
  .strict();
export type AnalyticsInput = z.infer<typeof analyticsInput>;
export const analyticsFilters = z
  .object({
    days: z.coerce
      .number()
      .refine((value) => [7, 30, 90].includes(value))
      .default(7),
    market: z.enum(MARKET_IDS).optional(),
    site: z.enum(ANALYTICS_SITES).optional(),
  })
  .strict();
export type AnalyticsFilters = z.infer<typeof analyticsFilters>;
const count = z.number().int().nonnegative().safe();
export const analyticsData = z
  .object({
    from: z.string().datetime({ offset: true }),
    to: z.string().datetime({ offset: true }),
    trafficStartedAt: z.string().datetime({ offset: true }).nullable(),
    pageViews: count,
    applications: count,
    series: z
      .array(
        z
          .object({
            day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
            views: count,
            applications: count,
          })
          .strict(),
      )
      .max(90),
    pages: z
      .array(z.object({ page: analyticsPage, views: count }).strict())
      .max(20),
    sources: z
      .array(
        z.object({ source: z.enum(ANALYTICS_SOURCES), views: count }).strict(),
      )
      .max(20),
    markets: z
      .array(
        z
          .object({
            market: z.enum(ANALYTICS_SITES),
            views: count,
            applications: count,
          })
          .strict(),
      )
      .max(9),
  })
  .strict();
export type AgencyAnalyticsData = z.infer<typeof analyticsData>;

export const ANALYTICS_PAGE_LABELS: Record<
  (typeof ANALYTICS_PAGES)[number],
  string
> = {
  home: "Homepage",
  services: "Services",
  approach: "How we work",
  markets: "Countries",
  apply: "Application",
  guides: "Guides",
  insights: "Articles",
  privacy: "Privacy",
  terms: "Terms",
  "guide:paid-subscribers": "Guide · paid subscribers",
  "guide:content-pricing": "Guide · content pricing",
  "guide:paid-vs-free": "Guide · paid or free account",
  "guide:top-percentile": "Guide · top percentile",
  "guide:legal-basics": "Guide · legal basics",
  "guide:choose-agency": "Guide · choosing an agency",
  "guide:fees": "Guide · agency fees",
  "guide:contracts": "Guide · contracts",
  "guide:account-ownership": "Guide · account ownership",
  "guide:starting-out": "Guide · starting out",
  "service:strategy": "Service · strategy",
  "service:content": "Service · content",
  "service:community": "Service · community",
  "service:operations": "Service · operations",
};
export function analyticsPageLabel(page: string) {
  if (page.startsWith("blog:"))
    return `Article · ${page.slice(5).replace(/-/g, " ")}`;
  return (
    ANALYTICS_PAGE_LABELS[page as keyof typeof ANALYTICS_PAGE_LABELS] ??
    "Public page"
  );
}
export const ANALYTICS_SOURCE_LABELS: Record<AnalyticsSource, string> = {
  direct: "Direct / unknown",
  internal: "Agency website",
  onlyworld: "Onlyworld network",
  google: "Google",
  bing: "Bing",
  duckduckgo: "DuckDuckGo",
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  youtube: "YouTube",
  x: "X / Twitter",
  telegram: "Telegram",
  reddit: "Reddit",
  other: "Other referral",
};
