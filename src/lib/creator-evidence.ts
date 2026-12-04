/** A recorded check supports one fact only; it is not a review of every claim. */
export const CREATOR_EVIDENCE_FACTS = [
  "identity",
  "location",
  "price",
  "freeTrial",
  "responseTime",
] as const;

export type CreatorEvidenceFact = (typeof CREATOR_EVIDENCE_FACTS)[number];
export type CountryBasis =
  | "nationality"
  | "residency"
  | "international"
  | "unknown";
export type FactEvidence = { sourceUrl: string; checkedAt: string };
export type LocationEvidence = FactEvidence & {
  countryBasis: Exclude<CountryBasis, "unknown">;
  countryCode?: string;
};
export type CreatorEvidenceLedger = Partial<
  Record<Exclude<CreatorEvidenceFact, "location">, FactEvidence>
> & {
  location?: LocationEvidence;
};

type SourceFields = {
  handle?: string | null;
  profile_url?: string | null;
  profileUrl?: string | null;
  instagram?: string | null;
  tiktok?: string | null;
  telegram?: string | null;
};
type EvidenceCreator = SourceFields & { evidence?: unknown };

const COUNTRY_CODES = new Set(
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(
    " ",
  ),
);

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Canonical official profile URL, never an arbitrary host or redirect. */
export function canonicalEvidenceSource(value: string): string | undefined {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port)
      return undefined;
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    const path = url.pathname.replace(/\/+$/, "").toLowerCase();
    if (host === "onlyfans.com" && /^\/[a-z0-9_.-]+$/.test(path))
      return `https://${host}${path}`;
    if (host === "instagram.com" && /^\/[a-z0-9_.]+$/.test(path))
      return `https://${host}${path}`;
    if (host === "tiktok.com" && /^\/@[a-z0-9_.]+$/.test(path))
      return `https://${host}${path}`;
    if (
      (host === "t.me" || host === "telegram.me") &&
      /^\/[a-z0-9_]+$/.test(path)
    )
      return `https://t.me${path}`;
  } catch {
    /* Invalid URLs never become evidence. */
  }
  return undefined;
}

export function officialCreatorSources(creator: SourceFields): string[] {
  const profile = creator.profile_url ?? creator.profileUrl;
  const candidates = [
    profile ||
      (creator.handle
        ? `https://onlyfans.com/${creator.handle.replace(/^@+/, "")}`
        : ""),
    creator.instagram
      ? /^https:\/\//i.test(creator.instagram)
        ? creator.instagram
        : `https://instagram.com/${creator.instagram.replace(/^@+/, "")}`
      : "",
    creator.tiktok
      ? /^https:\/\//i.test(creator.tiktok)
        ? creator.tiktok
        : `https://tiktok.com/@${creator.tiktok.replace(/^@+/, "")}`
      : "",
    creator.telegram
      ? /^https:\/\//i.test(creator.telegram)
        ? creator.telegram
        : `https://t.me/${creator.telegram.replace(/^@+/, "")}`
      : "",
  ];
  return [
    ...new Set(
      candidates.map(canonicalEvidenceSource).filter((v): v is string => !!v),
    ),
  ];
}

function parseFact(
  value: unknown,
  fact: CreatorEvidenceFact,
  allowedSources: ReadonlySet<string>,
  now: number,
): FactEvidence | LocationEvidence {
  if (!record(value))
    throw new Error(`${fact}: a source and check date are required.`);
  const allowedKeys =
    fact === "location"
      ? ["sourceUrl", "checkedAt", "countryBasis", "countryCode"]
      : ["sourceUrl", "checkedAt"];
  if (Object.keys(value).some((key) => !allowedKeys.includes(key)))
    throw new Error(`${fact}: unsupported evidence fields.`);
  const sourceUrl =
    typeof value.sourceUrl === "string"
      ? canonicalEvidenceSource(value.sourceUrl)
      : undefined;
  if (!sourceUrl || !allowedSources.has(sourceUrl))
    throw new Error(
      `${fact}: choose one of this creator's saved official profile links.`,
    );
  if (
    typeof value.checkedAt !== "string" ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(
      value.checkedAt,
    )
  )
    throw new Error(`${fact}: enter a valid check date.`);
  const checked = new Date(value.checkedAt);
  if (
    !Number.isFinite(checked.getTime()) ||
    checked.toISOString().slice(0, 19) !== value.checkedAt.slice(0, 19) ||
    checked.getTime() > now
  )
    throw new Error(
      `${fact}: the check date must be valid and cannot be in the future.`,
    );
  const result: FactEvidence = { sourceUrl, checkedAt: checked.toISOString() };
  if (fact !== "location") return result;
  if (
    !["nationality", "residency", "international"].includes(
      String(value.countryBasis),
    )
  )
    throw new Error(
      "location: state whether the source supports nationality, residency or an international listing.",
    );
  const countryCode =
    typeof value.countryCode === "string"
      ? value.countryCode.trim().toUpperCase()
      : "";
  if (
    (countryCode && !COUNTRY_CODES.has(countryCode)) ||
    (!countryCode && value.countryBasis !== "international")
  )
    throw new Error(
      "location: enter the source-supported two-letter country code.",
    );
  return {
    ...result,
    countryBasis: value.countryBasis as LocationEvidence["countryBasis"],
    ...(countryCode ? { countryCode } : {}),
  };
}

/** Strict save validation. The database applies the same checks to every writer. */
export function validateCreatorEvidence(
  raw: unknown,
  creator: SourceFields,
  now = Date.now(),
): CreatorEvidenceLedger {
  if (!record(raw)) throw new Error("Fact checks must be an object.");
  if (
    Object.keys(raw).some(
      (key) => !(CREATOR_EVIDENCE_FACTS as readonly string[]).includes(key),
    )
  )
    throw new Error("Unsupported creator fact check.");
  const result: CreatorEvidenceLedger = {};
  const sources = new Set(officialCreatorSources(creator));
  for (const fact of CREATOR_EVIDENCE_FACTS) {
    if (raw[fact] === undefined) continue;
    const entry = parseFact(raw[fact], fact, sources, now);
    if (fact === "location") result.location = entry as LocationEvidence;
    else result[fact] = entry;
  }
  return result;
}

/** Public reads fail closed per fact, retaining other independently valid checks. */
export function sanitizeCreatorEvidence(
  raw: unknown,
  creator: SourceFields,
  now = Date.now(),
): CreatorEvidenceLedger {
  if (!record(raw)) return {};
  const result: CreatorEvidenceLedger = {};
  const sources = new Set(officialCreatorSources(creator));
  for (const fact of CREATOR_EVIDENCE_FACTS) {
    if (raw[fact] === undefined) continue;
    try {
      const entry = parseFact(raw[fact], fact, sources, now);
      if (fact === "location") result.location = entry as LocationEvidence;
      else result[fact] = entry;
    } catch {
      /* Missing, invalid and future checks remain unverified. */
    }
  }
  return result;
}

export function creatorFactEvidence(
  creator: EvidenceCreator,
  fact: "location",
): LocationEvidence | undefined;
export function creatorFactEvidence(
  creator: EvidenceCreator,
  fact: Exclude<CreatorEvidenceFact, "location">,
): FactEvidence | undefined;
export function creatorFactEvidence(
  creator: EvidenceCreator,
  fact: CreatorEvidenceFact,
): FactEvidence | LocationEvidence | undefined;
export function creatorFactEvidence(
  creator: EvidenceCreator,
  fact: CreatorEvidenceFact,
) {
  return sanitizeCreatorEvidence(creator.evidence, creator)[fact];
}

export function hasCreatorEvidence(
  creator: EvidenceCreator,
  fact: CreatorEvidenceFact,
): boolean {
  return !!creatorFactEvidence(creator, fact);
}

type FactFields = SourceFields & {
  name?: string;
  age?: number;
  image?: string;
  city?: string;
  city_slug?: string;
  site_id?: string;
  price?: number;
  price_full?: number | null;
  free_trial?: boolean;
  response_time?: string;
  fact_evidence?: unknown;
};

/** Detail edits and future imports must not inherit checks of the old facts. */
export function invalidateCreatorEvidence(
  previous: FactFields,
  next: FactFields,
): CreatorEvidenceLedger {
  const raw = record(next.fact_evidence) ? next.fact_evidence : {};
  const result = { ...raw } as CreatorEvidenceLedger;
  const changed = (fields: (keyof FactFields)[]) =>
    fields.some((key) => previous[key] !== next[key]);
  if (changed(["handle", "profile_url", "instagram", "tiktok", "telegram"]))
    return {};
  if (changed(["name", "age", "image"])) delete result.identity;
  if (changed(["city", "city_slug", "site_id"])) delete result.location;
  if (changed(["price", "price_full"])) delete result.price;
  if (changed(["free_trial"])) delete result.freeTrial;
  if (changed(["response_time"])) delete result.responseTime;
  return result;
}
