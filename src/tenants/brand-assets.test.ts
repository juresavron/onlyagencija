import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";
import { TENANTS } from "./index";

/**
 * Every tenant must ship its OWN brand assets, and no two tenants may ship the
 * same bytes.
 *
 * Both halves failed silently before this existed. Norway and Sweden launched
 * with no icons and no OG card at all — /favicon.ico 301'd to a 404 — and
 * sixteen of twenty-five favicons were byte-identical to another tenant's,
 * because the mark was the wordmark's two initials ("SverigeFans" ->  "SF",
 * same as Schweiz, Suomi, Serbia and Scotland) over one network-wide accent
 * colour. A third of the network was one indistinguishable tab icon.
 *
 * Nothing else can see this. The deploy's favicon check compares only the
 * redirect TARGET PATH (/icons/<key>-192.png), which is per-key and therefore
 * passes happily while every file behind it is the same image. Identity in the
 * SERP is what the /favicon.ico route was added to fix in the first place.
 */

const root = resolve(__dirname, "../..");
const ICON_SIZES = [32, 180, 192, 512] as const;
const md5 = (p: string) =>
  createHash("md5").update(readFileSync(p)).digest("hex");

describe("brand assets", () => {
  const keys = Object.keys(TENANTS);

  it("exist for every tenant, at every size, plus the OG card", () => {
    const missing: string[] = [];
    for (const key of keys) {
      for (const size of ICON_SIZES) {
        const p = `public/icons/${key}-${size}.png`;
        if (!existsSync(resolve(root, p))) missing.push(p);
      }
      const og = `public/og/${key}.jpg`;
      if (!existsSync(resolve(root, og))) missing.push(og);
    }
    expect(
      missing,
      `missing brand assets — run \`node scripts/generate-brand-assets.mjs\`:\n${missing.join("\n")}`,
    ).toEqual([]);
  });

  for (const size of ICON_SIZES) {
    it(`no two tenants share a ${size}px favicon`, () => {
      const owner = new Map<string, string>();
      const dupes: string[] = [];
      for (const key of keys) {
        const p = resolve(root, `public/icons/${key}-${size}.png`);
        if (!existsSync(p)) continue;
        const h = md5(p);
        const prev = owner.get(h);
        if (prev) dupes.push(`${key} is byte-identical to ${prev}`);
        else owner.set(h, key);
      }
      expect(
        dupes,
        `tenants sharing one mark at ${size}px — they are indistinguishable ` +
          `in a tab bar and in search results:\n${dupes.join("\n")}`,
      ).toEqual([]);
    });
  }

  it("no two tenants share an OG share image", () => {
    const owner = new Map<string, string>();
    const dupes: string[] = [];
    for (const key of keys) {
      const p = resolve(root, `public/og/${key}.jpg`);
      if (!existsSync(p)) continue;
      const h = md5(p);
      const prev = owner.get(h);
      if (prev) dupes.push(`${key} is byte-identical to ${prev}`);
      else owner.set(h, key);
    }
    expect(dupes, dupes.join("\n")).toEqual([]);
  });
});
