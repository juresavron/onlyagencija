export type AgencyLocaleContent = {
  marketId: string;
  locale: string;
  countryName: string;
  title: string;
  description: string;
  nav: {
    skip: string;
    homeLabel: string;
    services: string;
    approach: string;
    faq: string;
    apply: string;
    applyShort: string;
    openMenu: string;
    closeMenu: string;
    mainNav: string;
    mobileNav: string;
    footerNav: string;
    back: string;
    privacy: string;
    terms: string;
    newTab: string;
    tagline: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    note: string;
    showPlanningLinks?: boolean;
  };
  services: {
    eyebrow: string;
    title: string;
    lead: string;
    items: {
      id: "brand" | "content" | "audience" | "operations";
      title: string;
      description: string;
      outputs: string[];
    }[];
  };
  sample: {
    eyebrow: string;
    title: string;
    disclosure: string;
    items: { label: string; value: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    guideLabels: { accountOwnership: string; fees: string; contracts: string };
    steps: { title: string; text: string }[];
    feesTitle: string;
    fees: string;
    accessTitle: string;
    access: string;
    exitTitle: string;
    exit: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string; topic?: "applications" }[];
  };
  cta: { title: string; text: string; button: string };
};
