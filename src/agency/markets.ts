export const MARKET_IDS = [
  "argentina",
  "spain",
  "ukraine",
  "romania",
  "portugal",
  "poland",
  "greece",
  "united-kingdom",
] as const;

export type Market = {
  id: string;
  label: string;
  flag: string;
  locale: string;
  language: string;
  intro: string;
  /** Purchased country agency hostname. Legacy property name is retained;
   * Cloudflare activation and public routing are verified separately. */
  directoryDomain: string | null;
};

// The user's final launch selection. Agency and directory share these markets.
export const agencyMarkets: readonly Market[] = [
  {
    id: "argentina",
    label: "Argentina",
    flag: "🇦🇷",
    locale: "es-AR",
    language: "Spanish",
    directoryDomain: "onlytopargentina.eu",
    intro:
      "A distinct voice deserves a thoughtful plan. Explore creator management, content direction, and the practical support behind a subscription business in Argentina.",
  },
  {
    id: "spain",
    label: "Spain",
    flag: "🇪🇸",
    locale: "es-ES",
    language: "Spanish",
    directoryDomain: "onlytopspain.eu",
    intro:
      "Build a creator business around your point of view. Discover support for brand direction, content planning, and audience relationships in Spain.",
  },
  {
    id: "ukraine",
    label: "Ukraine",
    flag: "🇺🇦",
    locale: "uk-UA",
    language: "Ukrainian",
    directoryDomain: "onlytopukraine.eu",
    intro:
      "Make room for the work you want to create. Explore a considered approach to your brand, content, and subscription business in Ukraine.",
  },
  {
    id: "romania",
    label: "Romania",
    flag: "🇷🇴",
    locale: "ro-RO",
    language: "Romanian",
    directoryDomain: "onlytopromania.eu",
    intro:
      "Your identity comes first. Explore creator-focused strategy, production planning, and day-to-day systems for your business in Romania.",
  },
  {
    id: "portugal",
    label: "Portugal",
    flag: "🇵🇹",
    locale: "pt-PT",
    language: "Portuguese",
    directoryDomain: "onlytopportugal.eu",
    intro:
      "Turn creative direction into a workable routine. Explore thoughtful support for your brand, content, and audience in Portugal.",
  },
  {
    id: "poland",
    label: "Poland",
    flag: "🇵🇱",
    locale: "pl-PL",
    language: "Polish",
    directoryDomain: "onlytoppoland.eu",
    intro:
      "Create with a clearer direction and a practical plan. Discover support for a subscription business built around your voice in Poland.",
  },
  {
    id: "greece",
    label: "Greece",
    flag: "🇬🇷",
    locale: "el-GR",
    language: "Greek",
    directoryDomain: "onlytopgreece.eu",
    intro:
      "Build the next chapter on your terms. Explore brand strategy, content direction, and creator support for your subscription business in Greece.",
  },
  {
    id: "united-kingdom",
    label: "United Kingdom",
    flag: "🇬🇧",
    locale: "en-GB",
    language: "English",
    directoryDomain: null,
    intro:
      "A clear direction, on your terms. Explore brand strategy, content planning, audience development, and practical creator support in the United Kingdom.",
  },
];

export const directoryMarkets = agencyMarkets;
export const getMarket = (id: string) =>
  agencyMarkets.find((market) => market.id === id);

export const marketLocation = (market: Market) =>
  market.id === "united-kingdom" ? "the United Kingdom" : market.label;
