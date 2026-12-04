import { describe, expect, it } from "vitest";
import {
  canonicalEvidenceSource,
  creatorFactEvidence,
  hasCreatorEvidence,
  invalidateCreatorEvidence,
  sanitizeCreatorEvidence,
  validateCreatorEvidence,
} from "./creator-evidence";

const now = Date.parse("2026-10-23T17:00:00Z");
const source = {
  handle: "ana",
  profile_url: "https://onlyfans.com/ana",
  instagram: "ana.official",
  tiktok: "ana",
  telegram: "ana_official",
};
const check = {
  sourceUrl: "https://onlyfans.com/ana",
  checkedAt: "2026-10-22T12:00:00.000Z",
};

describe("creator fact evidence", () => {
  it("keeps missing checks unknown and does not promote a legacy verified flag", () => {
    const creator = { ...source, verified: true };
    expect(sanitizeCreatorEvidence(undefined, creator, now)).toEqual({});
    expect(hasCreatorEvidence(creator, "identity")).toBe(false);
  });

  it("keeps identity review independent from price, trial and reply claims", () => {
    const evidence = validateCreatorEvidence({ identity: check }, source, now);
    expect(
      creatorFactEvidence({ ...source, evidence }, "identity")?.checkedAt,
    ).toBe(check.checkedAt);
    expect(
      creatorFactEvidence({ ...source, evidence }, "price"),
    ).toBeUndefined();
    expect(
      creatorFactEvidence({ ...source, evidence }, "freeTrial"),
    ).toBeUndefined();
    expect(
      creatorFactEvidence({ ...source, evidence }, "responseTime"),
    ).toBeUndefined();
  });

  it.each([
    "http://onlyfans.com/ana",
    "https://onlyfans.com.evil.test/ana",
    "https://onlyfans.com/another",
    "https://user:secret@onlyfans.com/ana",
    "https://onlyfans.com:444/ana",
    "https://example.test/ana",
  ])("rejects an unsafe or unrelated official source: %s", (sourceUrl) => {
    expect(() =>
      validateCreatorEvidence(
        { identity: { ...check, sourceUrl } },
        source,
        now,
      ),
    ).toThrow(/official profile links/);
  });

  it("accepts canonical versions of the creator's known social profiles", () => {
    expect(
      validateCreatorEvidence(
        {
          identity: {
            ...check,
            sourceUrl:
              "https://www.instagram.com/ana.official/?utm_source=review",
          },
        },
        source,
        now,
      ).identity?.sourceUrl,
    ).toBe("https://instagram.com/ana.official");
    expect(canonicalEvidenceSource("https://telegram.me/ana_official/")).toBe(
      "https://t.me/ana_official",
    );
  });

  it.each([
    "2099-01-01T00:00:00Z",
    "2026-02-31T00:00:00Z",
    "not a date",
    "2026-10-22",
  ])("rejects a future or invalid check timestamp: %s", (checkedAt) => {
    expect(() =>
      validateCreatorEvidence({ price: { ...check, checkedAt } }, source, now),
    ).toThrow(/date/);
  });

  it("requires a real country basis and valid ISO code, never the tenant country", () => {
    expect(() =>
      validateCreatorEvidence(
        { location: { ...check, countryBasis: "unknown" } },
        source,
        now,
      ),
    ).toThrow(/nationality/);
    expect(() =>
      validateCreatorEvidence(
        {
          location: { ...check, countryBasis: "residency", countryCode: "ZZ" },
        },
        source,
        now,
      ),
    ).toThrow(/country code/);
    expect(
      validateCreatorEvidence(
        {
          location: {
            ...check,
            countryBasis: "nationality",
            countryCode: "pt",
          },
        },
        source,
        now,
      ).location?.countryCode,
    ).toBe("PT");
    expect(
      validateCreatorEvidence(
        { location: { ...check, countryBasis: "international" } },
        source,
        now,
      ).location?.countryCode,
    ).toBeUndefined();
  });

  it("fails closed per fact rather than discarding another valid check", () => {
    const result = sanitizeCreatorEvidence(
      {
        identity: check,
        price: { ...check, sourceUrl: "https://onlyfans.com/someone_else" },
      },
      source,
      now,
    );
    expect(result.identity).toEqual(check);
    expect(result.price).toBeUndefined();
    expect(() =>
      validateCreatorEvidence({ verified: true }, source, now),
    ).toThrow(/Unsupported/);
  });

  it("invalidates only facts affected by a detail change, and every fact after a source change", () => {
    const evidence = {
      identity: check,
      price: check,
      freeTrial: check,
      responseTime: check,
      location: {
        ...check,
        countryBasis: "residency" as const,
        countryCode: "HR",
      },
    };
    const before = {
      ...source,
      name: "Ana",
      price: 9.99,
      price_full: null,
      city: "Zagreb",
      free_trial: true,
      response_time: "< 24h",
      fact_evidence: evidence,
    };
    expect(
      invalidateCreatorEvidence(before, { ...before, price: 12 }).price,
    ).toBeUndefined();
    expect(
      invalidateCreatorEvidence(before, { ...before, price: 12 }).identity,
    ).toEqual(check);
    expect(
      invalidateCreatorEvidence(before, { ...before, free_trial: false })
        .freeTrial,
    ).toBeUndefined();
    expect(
      invalidateCreatorEvidence(before, { ...before, response_time: "< 12h" })
        .responseTime,
    ).toBeUndefined();
    expect(
      invalidateCreatorEvidence(before, { ...before, city: "Split" }).location,
    ).toBeUndefined();
    expect(
      invalidateCreatorEvidence(before, { ...before, name: "New name" })
        .identity,
    ).toBeUndefined();
    expect(
      invalidateCreatorEvidence(before, {
        ...before,
        profile_url: "https://onlyfans.com/new",
      }),
    ).toEqual({});
  });
});
