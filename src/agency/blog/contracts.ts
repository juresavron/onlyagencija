import { z } from "zod";
import { MARKET_IDS } from "../markets";
import { GUIDE_IDS, EDITORIAL_SERVICE_IDS } from "../editorial/types";

export const BLOG_MARKETS = ["global", ...MARKET_IDS] as const;
export const SOURCE_GUIDE_COUNT = MARKET_IDS.length * GUIDE_IDS.length;
export const blogMarketSchema = z.enum(BLOG_MARKETS);
export const blogSlugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .min(3)
  .max(100);
const plain = (maximum: number) =>
  z
    .string()
    .trim()
    .max(maximum)
    .refine(
      (value) =>
        !/[<>]/.test(value) &&
        [...value].every(
          (character) =>
            character.charCodeAt(0) >= 32 ||
            [9, 10, 13].includes(character.charCodeAt(0)),
        ),
      "Use plain text without HTML.",
    );
export const blogDocumentSchema = z
  .object({
    market: blogMarketSchema,
    slug: blogSlugSchema,
    title: plain(160),
    description: plain(320),
    excerpt: plain(2000),
    sections: z
      .array(
        z
          .object({
            heading: plain(180),
            paragraphs: z.array(plain(5000)).max(12),
            bullets: z.array(plain(1000)).max(12).optional(),
          })
          .strict(),
      )
      .max(12),
    relatedGuides: z.array(z.enum(GUIDE_IDS)).max(GUIDE_IDS.length),
    relatedServices: z
      .array(z.enum(EDITORIAL_SERVICE_IDS))
      .max(EDITORIAL_SERVICE_IDS.length),
    translationKey: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .max(80)
      .nullable()
      .optional(),
  })
  .strict();
export type BlogMarket = z.infer<typeof blogMarketSchema>;
export type BlogDocument = z.infer<typeof blogDocumentSchema>;
export type BlogAdminPost = {
  id: string;
  market: BlogMarket;
  slug: string;
  revision: number;
  draft: BlogDocument;
  published: BlogDocument | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};
export type BlogSummary = {
  id: string;
  market: BlogMarket;
  slug: string;
  revision: number;
  title: string;
  publishedAt: string | null;
  updatedAt: string;
  hasUnpublishedChanges: boolean;
  isPublished: boolean;
};
export type PublicBlogPost = BlogDocument & {
  publishedAt: string;
  updatedAt: string;
};
export type PublicBlogSummary = Pick<
  BlogDocument,
  "market" | "slug" | "title" | "description" | "excerpt" | "translationKey"
> & { publishedAt: string; updatedAt: string };
export type BlogList = { items: BlogSummary[]; page: number; hasMore: boolean };
export function publishProblem(document: BlogDocument): string | null {
  if (
    document.title.length < 8 ||
    document.description.length < 40 ||
    document.excerpt.length < 60
  )
    return "Add a clear title, search description and article introduction before publishing.";
  if (
    document.sections.length < 2 ||
    document.sections.some(
      (section) =>
        section.heading.length < 3 ||
        !section.paragraphs.some((paragraph) => paragraph.length >= 40),
    )
  )
    return "Add at least two useful sections with headings and paragraphs before publishing.";
  const words = [
    document.excerpt,
    ...document.sections.flatMap((section) => [
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
  ]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return words < 250
    ? "Add at least 250 words of useful article content before publishing."
    : null;
}
export function emptyBlogDocument(market: BlogMarket = "global"): BlogDocument {
  return {
    market,
    slug: "new-article",
    title: "",
    description: "",
    excerpt: "",
    sections: [{ heading: "", paragraphs: [""] }],
    relatedGuides: [],
    relatedServices: [],
  };
}
