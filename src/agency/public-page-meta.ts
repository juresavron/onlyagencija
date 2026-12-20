import { services } from "./content";

export type AgencyPublicPageMetadata = {
  title: string;
  name: string;
  description: string;
};

/** Match the real English public pages, without assigning a market to them. */
const publicPages: Record<string, AgencyPublicPageMetadata> = {
  "/": {
    title: "OnlyFans Agency for Creators | Onlytop Agency",
    name: "OnlyFans agency for creators",
    description:
      "OnlyFans agency for independent creators. See a sample content plan, compare agency fees and learn what you approve before work starts.",
  },
  "/services": {
    title: "Creator management services — Onlytop Agency",
    name: "OnlyFans management services",
    description:
      "Brand direction, content planning, subscriber experience and workflows. Choose one area or combine them in a proposed scope.",
  },
  "/approach": {
    title: "Our approach to creator management — Onlytop Agency",
    name: "How we work with creators",
    description:
      "Agree what the work includes, who is responsible and what needs your approval before deciding to begin.",
  },
  "/markets": {
    title: "Creator management markets — Onlytop Agency",
    name: "Find your local agency page",
    description:
      "Explore localized Onlytop Agency services and creator guides, with wider reach across all 25 markets in the Onlyworld network.",
  },
};

export function agencyPublicPageMetadata(
  pathname: string,
): AgencyPublicPageMetadata | undefined {
  const page = Object.hasOwn(publicPages, pathname)
    ? publicPages[pathname]
    : undefined;
  if (page) return page;
  const service = services.find((item) => pathname === `/services/${item.id}`);
  return service
    ? {
        title: `${service.title} — Onlytop Agency`,
        name: service.title,
        description: service.description,
      }
    : undefined;
}
