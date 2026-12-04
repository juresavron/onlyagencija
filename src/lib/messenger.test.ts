import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";
import { isReachableMessenger } from "@/lib/messenger";

const ROOT = resolve(__dirname, "../..");

/** Every public form that collects the messenger. */
const PUBLIC_FORMS = [
  "src/routes/contact.tsx",
  "src/routes/advertise.tsx",
  "src/components/ProfileSubmissionForm.tsx",
] as const;

/**
 * The contact form's WhatsApp/Telegram field is required, and this predicate is
 * the whole of that requirement — the zod schema has no separate min(1).
 *
 * The risk worth testing is NOT that junk gets through. It is the opposite: one
 * form serves 18 languages across 25 countries, so a rule tight enough to
 * reject rubbish also rejects real numbers written the way some country writes
 * them, and the visitor has no way to tell which. The accept cases below are
 * therefore the point of the suite; the reject cases only pin the floor.
 */
describe("isReachableMessenger", () => {
  it("accepts international numbers however they are grouped", () => {
    for (const v of [
      "+43 660 1234567", // Austria, spaced
      "+436601234567", // same, unspaced
      "+45 20 12 34 56", // Denmark, pairs
      "+52 55 1234 5678", // Mexico
      "+1 (555) 018-2345", // NANP with parens
      "0660 1234567", // national form, no country code
      "+358-40-1234567", // hyphenated
    ])
      expect(isReachableMessenger(v), `${v} was rejected`).toBe(true);
  });

  it("accepts Telegram usernames with or without the @ or a t.me wrapper", () => {
    for (const v of [
      "@lena_b",
      "lena_b",
      "t.me/lena_b",
      "https://t.me/lena_b",
      "https://www.telegram.me/lena_b",
    ])
      expect(isReachableMessenger(v), `${v} was rejected`).toBe(true);
  });

  it("rejects what nobody could be reached on", () => {
    for (const v of [
      "", // the required-field case
      "   ",
      "12345", // too few digits to dial
      "abc", // shorter than any Telegram username
      "ask me", // prose
      "lena@example.com", // an email is not a messenger
    ])
      expect(isReachableMessenger(v), `${v} was accepted`).toBe(false);
  });

  it("is the rule on EVERY public form that asks to be contacted", () => {
    // Contact, /advertise and /add-profile must agree on what "reachable"
    // means. If one grows its own inline check they drift, and the funnel with
    // money attached is the one that would silently keep accepting a dead
    // contact. Asserted by reading the sources, because a second
    // implementation would still typecheck and still pass every test above.
    for (const f of PUBLIC_FORMS) {
      const src = readFileSync(resolve(ROOT, f), "utf8");
      expect(src, `${f} does not import the shared predicate`).toContain(
        'from "@/lib/messenger"',
      );
      expect(src, `${f} does not use isReachableMessenger`).toContain(
        "isReachableMessenger",
      );
    }
  });

  it("tells the visitor on every form that it is not published", () => {
    // The number is a private contact detail from someone applying to be
    // listed, and on /advertise it sits a step away from an OPTIONAL Telegram
    // that IS published as a social link. Whether a field will appear next to
    // her public profile is not something to leave a creator guessing about,
    // so the same reassurance is stated on all three.
    for (const f of PUBLIC_FORMS) {
      const src = readFileSync(resolve(ROOT, f), "utf8");
      expect(src, `${f} does not show the privacy hint`).toContain(
        "shared.messenger.private",
      );
    }
  });

  it("is reachable from nowhere that renders a public page", () => {
    // The privacy promise made on the forms, held as an invariant.
    //
    // RLS is the real enforcement — contact_messages and promo_orders both
    // allow INSERT to anon while SELECT is admin-only, so a visitor cannot read
    // one back even by asking the API directly. But RLS cannot stop a future
    // change from surfacing the value through an admin-authenticated server
    // function into public HTML, and that is the mistake worth catching in the
    // repo rather than in a support email from a creator whose number appeared
    // on her profile.
    //
    // So: every file touching the field is enumerated. A new one fails this
    // test, which is the point — adding it should be a decision, not a
    // side-effect.
    const WRITERS = [...PUBLIC_FORMS, "src/lib/contact.ts"];
    const READERS = [
      "src/routes/admin.messages.tsx",
      "src/routes/admin.orders.tsx",
    ];
    const INFRA = [
      "src/lib/messenger.ts",
      "src/integrations/supabase/types.ts",
    ];
    const allowed = new Set<string>([...WRITERS, ...READERS, ...INFRA]);

    const files = readdirSync(resolve(ROOT, "src"), {
      recursive: true,
      encoding: "utf8",
    })
      .filter((f) => /\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f))
      .map((f) => `src/${f}`.replace(/\\/g, "/"))
      // i18n catalogs hold the field's LABELS, which are meant to be public.
      .filter((f) => !f.startsWith("src/i18n/"))
      // Unrelated: this matches l.messenger.com in the referrer classifier and
      // a "messenger" -> "facebook" source mapping. Nothing to do with contact.
      .filter((f) => f !== "src/lib/analytics-client.ts");

    const touching = files.filter((f) =>
      /messenger/i.test(readFileSync(resolve(ROOT, f), "utf8")),
    );
    const unexpected = touching.filter((f) => !allowed.has(f)).sort();
    expect(
      unexpected,
      `these files reference the messenger contact field but are neither a ` +
        `form that collects it nor an admin screen that reads it. If one of ` +
        `them renders a public page, a private number is about to be ` +
        `published:\n${unexpected.join("\n")}`,
    ).toEqual([]);

    // And the readers really are admin-only, so the allowlist cannot be
    // widened to a public route without this failing too.
    for (const f of READERS)
      expect(
        f.startsWith("src/routes/admin."),
        `${f} is not an admin route`,
      ).toBe(true);
  });

  it("does not treat a bare 4-char handle as valid", () => {
    // Telegram's own minimum is 5, so accepting 4 would promise a username
    // that cannot exist.
    expect(isReachableMessenger("@abcd")).toBe(false);
    expect(isReachableMessenger("@abcde")).toBe(true);
  });
});
