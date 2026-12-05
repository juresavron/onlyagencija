export type MediaMention = {
  name: string;
  href: string;
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
};

/** Public reporting about OnlyFans, not coverage or endorsement of Onlytop. */
export const mediaMentions: readonly MediaMention[] = [
  {
    name: "Mirror",
    href: "https://www.mirror.co.uk/3am/celebrity-news/sarah-jayne-dunn-hollyoaks-onlyfans-37575850",
    logoSrc: "/agency/press/mirror.svg",
    logoWidth: 185,
    logoHeight: 80,
  },
  {
    name: "New York Post",
    href: "https://nypost.com/2025/05/21/business/reclusive-onlyfans-owner-looks-to-cash-out-but-adult-site-may-not-fetch-top-dollar-sources/",
    logoSrc: "/agency/press/nypost.svg",
    logoWidth: 450,
    logoHeight: 67,
  },
  {
    name: "Vogue",
    href: "https://www.vogue.com/article/jessamyn-stanley-naked-yoga-onlyfans-interview",
    logoSrc: "/agency/press/vogue.svg",
    logoWidth: 292,
    logoHeight: 75,
  },
  {
    name: "WIRED",
    href: "https://www.wired.com/story/onlyfans-goes-to-business-school/",
    logoSrc: "/agency/press/wired.svg",
    logoWidth: 125,
    logoHeight: 50,
  },
];
