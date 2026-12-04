import { describe, it, expect, beforeAll } from "vitest";
import { TENANTS } from "@/tenants";
import { getMessages, loadMessages, msg, tenantParams } from "@/i18n";

/**
 * Meta descriptions must survive Google's snippet clip.
 *
 * Length is only knowable AFTER interpolation — `{demonym}` and `{site}` add
 * 15-25 characters, and they differ per tenant, so the same catalog string is
 * a different length on every country that shares it. Nothing measured this,
 * and `dir.best.metaDesc` was running 165-225 rendered characters across
 * fifteen locales: every over-length one ended in the same trailing freshness
 * clause, which is exactly the part that got clipped and was already redundant
 * with `dir.best.criterion` in the body copy.
 *
 * 160 is the conventional ceiling. This checks the interpolated string for
 * every live tenant, which is the only form a crawler ever sees.
 */

const LIMIT = 160;

/** Description keys rendered into <meta name="description">. */
const DESC_KEYS = [
  "home.meta.description",
  "faq.meta.description",
  "contact.meta.description",
  "privacy.meta.description",
  "terms.meta.description",
  "dmca.meta.description",
  "addProfile.meta.description",
  "dir.creators.metaDesc",
  "dir.best.metaDesc",
  "dir.cities.metaDesc",
  "dir.free.metaDesc",
  "dir.new.metaDesc",
] as const;

const LIVE = Object.values(TENANTS).filter((x) => x.live);

// Catalogs load on demand — getMessages() falls back to English until the
// locale has been awaited. Without this the whole suite would measure the
// English string for all 21 tenants and could never see a long Greek or Polish
// one, which is the case it exists for.
beforeAll(async () => {
  await Promise.all(LIVE.map((t) => loadMessages(t.locale.lang)));
});

describe("meta descriptions fit the snippet", () => {
  it("actually loaded the per-locale catalogs (the suite is not vacuous)", () => {
    const gr = getMessages(TENANTS.gr.locale.lang);
    expect(
      msg(gr, "dir.best.metaDesc", {
        ...tenantParams(TENANTS.gr),
        site: TENANTS.gr.name,
      }),
      "Greek catalog did not load — every assertion below is measuring English",
    ).toMatch(/[Ͱ-Ͽ]/);
  });

  for (const t of LIVE) {
    it(`${t.key}: every description is <= ${LIMIT} chars rendered`, () => {
      const m = getMessages(t.locale.lang);
      const tp = { ...tenantParams(t), site: t.name, count: 12, city: "—" };
      const over: string[] = [];
      for (const key of DESC_KEYS) {
        let rendered: string;
        try {
          rendered = msg(m, key, tp);
        } catch {
          continue; // key not present in this catalog
        }
        // An unresolved key returns the key itself in some catalogs; skip it
        // rather than reporting a bogus length.
        if (!rendered || rendered === key) continue;
        if (rendered.length > LIMIT)
          over.push(`${key} = ${rendered.length} chars: "${rendered}"`);
      }
      expect(over, `\n${over.join("\n")}\n`).toEqual([]);
    });
  }
});
