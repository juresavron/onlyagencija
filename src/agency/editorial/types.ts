export const GUIDE_IDS = [
  "paid-subscribers",
  "content-pricing",
  "paid-vs-free",
  "top-percentile",
  "legal-basics",
  "choose-agency",
  "fees",
  "contracts",
  "account-ownership",
  "starting-out",
] as const;
export type GuideId = (typeof GUIDE_IDS)[number];
export const EDITORIAL_SERVICE_IDS = [
  "strategy",
  "content",
  "community",
  "operations",
] as const;
export type EditorialServiceId = (typeof EDITORIAL_SERVICE_IDS)[number];

export type EditorialSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    caption: string;
    columns: string[];
    rows: string[][];
  };
};

export type AgencyGuide = {
  id: GuideId;
  title: string;
  description: string;
  lead: string;
  sections: EditorialSection[];
  checklist: string[];
  sources?: { label: string; url: string }[];
  relatedServices: EditorialServiceId[];
  relatedGuides: GuideId[];
};

export type AgencyEditorialService = {
  id: EditorialServiceId;
  title: string;
  description: string;
  lead: string;
  sections: EditorialSection[];
  outputs: string[];
  creatorRole: string[];
  executionBoundary: string;
  relatedGuides: GuideId[];
};

export type AgencyEditorial = {
  marketId: string;
  blog: { title: string; description: string };
  services: { title: string; description: string };
  labels: {
    home: string;
    contents: string;
    checklist: string;
    sources: string;
    relatedGuides: string;
    relatedServices: string;
    readGuide: string;
    viewService: string;
    allGuides: string;
    allServices: string;
    outputs: string;
    creatorRole: string;
    execution: string;
    apply: string;
    applicationNote: string;
    editorialNote: string;
    breadcrumb: string;
    byline: string;
  };
  guides: AgencyGuide[];
  servicePages: AgencyEditorialService[];
};
