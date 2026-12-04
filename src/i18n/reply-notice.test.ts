import { describe, it, expect, beforeAll } from "vitest";
import { TENANTS } from "@/tenants";
import { getMessages, loadMessages, msg } from "@/i18n";

/**
 * The post-submit notice must name the address it is promising to write to.
 *
 * <ReplyNotice /> emphasises that address by looking the interpolated value up
 * inside the rendered sentence — the only way to bold one word of a sentence
 * whose word order differs across eighteen catalogs. A translation that drops
 * "{email}" therefore fails twice and silently: the reader never sees which
 * address the answer is going to, and the lookup falls back to plain text with
 * nothing to emphasise. tsc proves the key EXISTS in every catalog; only this
 * proves it still carries the placeholder.
 */

const SAMPLE = "maria@example.com";

/** Every language actually served, live or not — one catalog per lang. */
const LANGS = [
  ...new Set(Object.values(TENANTS).map((t) => t.locale.lang)),
].sort();

beforeAll(async () => {
  await Promise.all(LANGS.map((lang) => loadMessages(lang)));
});

describe("shared.reply.* survives translation", () => {
  it("actually loaded the per-locale catalogs (the suite is not vacuous)", () => {
    expect(
      getMessages("el")["shared.reply.channel"],
      "Greek catalog did not load — every assertion below is checking English",
    ).toMatch(/[Ͱ-Ͽ]/);
  });

  for (const lang of LANGS) {
    it(`${lang} names the address and warns about the spam folder`, () => {
      const catalog = getMessages(lang);
      expect(catalog["shared.reply.channel"]).toContain("{email}");
      const rendered = msg(catalog, "shared.reply.channel", { email: SAMPLE });
      expect(rendered).toContain(SAMPLE);
      expect(rendered).not.toContain("{email}");
      expect(catalog["shared.reply.spam"].trim().length).toBeGreaterThan(10);
    });
  }
});
