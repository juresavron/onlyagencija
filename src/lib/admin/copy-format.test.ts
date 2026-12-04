import { describe, it, expect } from "vitest";
import {
  MAX_CATEGORIES,
  capAtSentence,
  constrainCategories,
  parseJsonLoose,
  scrub,
} from "../../../supabase/functions/_shared/copy-format";

/**
 * These helpers run in the `generate-creator-copy` edge function (Deno) and are
 * imported here by path so vitest can cover them. They are the last thing
 * standing between a model's output and a published profile page, so each case
 * below is something that would otherwise ship: a live outbound link inside a
 * meta description, a category chip pointing at an empty page, a card whose
 * text ends mid-word.
 *
 * The Czech/Greek/Croatian strings are the real shape of this data — accented
 * category labels and non-Latin scripts are the normal case here, not an edge
 * case.
 */

describe("scrub", () => {
  it("removes URLs so generated copy cannot smuggle an outbound link", () => {
    expect(scrub("Vítej na mém profilu https://t.me/spam a užij si to.")).toBe(
      "Vítej na mém profilu a užij si to.",
    );
  });

  it("removes emails and phone numbers", () => {
    expect(scrub("Napiš mi na me@example.com nebo +420 777 123 456.")).toBe(
      "Napiš mi na nebo.",
    );
  });

  it("removes @handles", () => {
    expect(scrub("Sleduj mě také jako @annie.charlotte každý den.")).toBe(
      "Sleduj mě také jako každý den.",
    );
  });

  it("keeps single newlines — they are the description's line structure", () => {
    expect(scrub("Ahoj.\nJsem tu denně.\nOdpovídám sama.")).toBe(
      "Ahoj.\nJsem tu denně.\nOdpovídám sama.",
    );
  });

  it("keeps blank lines — they are bio_long's paragraph breaks", () => {
    expect(scrub("První odstavec.\n\nDruhý odstavec.")).toBe(
      "První odstavec.\n\nDruhý odstavec.",
    );
  });

  it("collapses runs of three or more newlines to a paragraph break", () => {
    expect(scrub("A.\n\n\n\nB.")).toBe("A.\n\nB.");
  });

  it("does not eat ordinary words containing accents or digits", () => {
    // A stripper that is too greedy is the failure mode that matters most:
    // it silently deletes real copy instead of visibly leaving junk in.
    const s = "Καλώς ήρθες. Είμαι 24 και ζω στην Αθήνα από το 2019.";
    expect(scrub(s)).toBe(s);
  });

  it("leaves a mid-word @ alone", () => {
    expect(scrub("Cena je 9.99 za měsíc.")).toBe("Cena je 9.99 za měsíc.");
  });
});

describe("capAtSentence", () => {
  it("returns short input untouched", () => {
    expect(capAtSentence("Krátký text.", 400)).toBe("Krátký text.");
  });

  it("ends on a sentence boundary rather than mid-word", () => {
    const s = "Jedna věta zde. " + "x".repeat(40) + " a pokračování bez konce";
    const out = capAtSentence(s, 30);
    expect(out).toBe("Jedna věta zde.");
    expect(out.length).toBeLessThanOrEqual(30);
  });

  it("falls back to a word boundary when the only full stop is too early", () => {
    // A full stop at char 2 would throw away 98% of the text, so the cap
    // prefers a clean word break near the limit instead.
    const s = "A. " + "slovo ".repeat(40);
    const out = capAtSentence(s, 60);
    expect(out.length).toBeLessThanOrEqual(60);
    expect(out.endsWith("slovo")).toBe(true);
  });

  it("never returns an empty string for non-empty input", () => {
    expect(capAtSentence("x".repeat(500), 50)).toHaveLength(50);
  });
});

describe("constrainCategories", () => {
  const CZ = ["Fitness", "Solo", "Lifestyle", "Bikini", "Cestování", "GFE"];

  it("drops labels the site does not have", () => {
    // An invented label renders as a chip linking to a category page with no
    // creators on it — a dead end Google will happily index.
    expect(constrainCategories(["Solo", "Feet", "ASMR"], CZ)).toEqual(["Solo"]);
  });

  it("maps a case/accent variant back to the site's exact spelling", () => {
    expect(constrainCategories(["cestovani", "FITNESS"], CZ)).toEqual([
      "Cestování",
      "Fitness",
    ]);
  });

  it("deduplicates", () => {
    expect(constrainCategories(["Solo", "solo", "SOLO"], CZ)).toEqual(["Solo"]);
  });

  it(`caps at ${MAX_CATEGORIES}`, () => {
    expect(constrainCategories(CZ, CZ)).toHaveLength(MAX_CATEGORIES);
  });

  it("survives a non-array, and non-string members", () => {
    expect(constrainCategories("Solo", CZ)).toEqual([]);
    expect(constrainCategories(null, CZ)).toEqual([]);
    expect(constrainCategories([1, null, "Solo"], CZ)).toEqual(["Solo"]);
  });

  it("matches non-Latin labels", () => {
    const gr = ["Γυμναστική", "Σόλο", "Ταξίδια"];
    expect(constrainCategories(["Σόλο", "Ταξίδια"], gr)).toEqual([
      "Σόλο",
      "Ταξίδια",
    ]);
  });
});

describe("parseJsonLoose", () => {
  it("parses a bare object", () => {
    expect(parseJsonLoose('{"bio":"ahoj"}')).toEqual({ bio: "ahoj" });
  });

  it("parses a ```json fenced object", () => {
    expect(parseJsonLoose('```json\n{"bio":"ahoj"}\n```')).toEqual({
      bio: "ahoj",
    });
  });

  it("recovers an object wrapped in prose", () => {
    expect(
      parseJsonLoose('Here you go:\n{"bio":"ahoj"}\nHope that helps!'),
    ).toEqual({ bio: "ahoj" });
  });

  it("returns null rather than throwing on junk", () => {
    expect(parseJsonLoose("no json here")).toBeNull();
    expect(parseJsonLoose("{ not json }")).toBeNull();
  });
});
