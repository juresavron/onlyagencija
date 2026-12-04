import { describe, it, expect } from "vitest";
import {
  ASSIST_TTL_MS,
  decodeNote,
  encodeNote,
  noteCredits,
} from "./activity-attribution";

const NOW = Date.parse("2026-08-09T12:00:00.000Z");

describe("encodeNote / decodeNote", () => {
  it("round-trips", () => {
    const note = { slug: "lara", at: NOW };
    expect(decodeNote(encodeNote(note))).toEqual(note);
  });

  it("survives a slug containing the separator's neighbours", () => {
    const note = { slug: "lara-fit_23.x", at: NOW };
    expect(decodeNote(encodeNote(note))).toEqual(note);
  });

  it("returns null for anything it did not write", () => {
    expect(decodeNote(null)).toBeNull();
    expect(decodeNote("")).toBeNull();
    expect(decodeNote("lara")).toBeNull();
    expect(decodeNote("|lara")).toBeNull(); // no timestamp
    expect(decodeNote(`${NOW}|`)).toBeNull(); // no slug
    expect(decodeNote("notanumber|lara")).toBeNull();
  });
});

describe("noteCredits", () => {
  const note = { slug: "lara", at: NOW };

  it("credits the banner for the creator it actually promoted", () => {
    expect(noteCredits(note, "lara", NOW)).toBe(true);
    expect(noteCredits(note, "lara", NOW + ASSIST_TTL_MS)).toBe(true);
  });

  it("does not credit a click on some other creator", () => {
    // The visitor browsed on from Lara's profile; that click is not the
    // banner's work, and counting it would inflate the widget's numbers.
    expect(noteCredits(note, "sofia", NOW)).toBe(false);
  });

  it("expires", () => {
    expect(noteCredits(note, "lara", NOW + ASSIST_TTL_MS + 1)).toBe(false);
  });

  it("rejects a note from the future rather than trusting it forever", () => {
    expect(noteCredits(note, "lara", NOW - 1000)).toBe(false);
  });

  it("is false with no note at all", () => {
    expect(noteCredits(null, "lara", NOW)).toBe(false);
  });
});
