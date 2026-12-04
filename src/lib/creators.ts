import type {
  CountryBasis,
  CreatorEvidenceLedger,
} from "@/lib/creator-evidence";

/**
 * Canonical Creator shape used across the app. Live data is loaded from
 * Supabase and mapped in `creators.functions.ts`; this module only owns the type.
 */
export type Creator = {
  slug: string;
  name: string;
  handle: string;
  city: string;
  citySlug: string;
  age: number;
  bio: string;
  bioLong: string;
  description: string;
  categories: string[];
  image: string;
  cover: string;
  subscribers: string;
  likes: string;
  posts: number;
  media: number;
  price: number;
  priceFull?: number | null;
  freeTrial: boolean;
  joined: string;
  addedAt?: string;
  verified: boolean;
  /** Independently recorded checks; absent fields remain unverified. */
  evidence?: CreatorEvidenceLedger;
  countryBasis?: CountryBasis;
  countryCode?: string;
  trending: boolean;
  languages: string[];
  responseTime: string;
  instagram?: string;
  tiktok?: string;
  telegram?: string;
  profileUrl?: string | null;
};

/**
 * True when a stored count (e.g. subscribers) means "not disclosed" — empty,
 * whitespace, or a bare dash placeholder. OnlyFans hides subscriber counts for
 * many creators, so this is a first-class state rendered as a localized
 * "Undisclosed" label rather than a broken-looking "-".
 */
export function isUndisclosedStat(v: string | null | undefined): boolean {
  const t = (v ?? "").trim();
  return t === "" || t === "-" || t === "—" || t === "–";
}

/**
 * Stable lookup key for a DISPLAY city name: lowercased, accent-stripped and
 * spaces→hyphens. City-copy maps are keyed with this so a stored display form
 * like "Zürich" or "Ciudad de México" matches the map key ("zurich" /
 * "ciudad-de-mexico") regardless of umlauts, accents or spaces. The city route
 * passes the display name (not the slug) into the scene functions, so a raw
 * `toLowerCase()` would miss any accented or multi-word city.
 */
export function cityKey(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}
