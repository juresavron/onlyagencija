import { describe, it, expect } from "vitest";
import {
  DUPLICATE_WINDOW_MS,
  flagOrders,
  formatEur,
  handleUrl,
  hasIntake,
  invoiceMailto,
  matchesQuery,
  nextStatus,
  orderRef,
  orderTotals,
  packageLabel,
  profileSummary,
  relativeTime,
  splitHandles,
  type OrderIntake,
  type OrderLike,
} from "./orders";

const EMPTY_INTAKE: OrderIntake = {
  profile_name: "",
  age: null,
  city: "",
  bio: "",
  photo_url: "",
  cover_url: "",
  instagram: "",
  tiktok: "",
  telegram: "",
  twitter: "",
  languages: [],
  categories: [],
  price_usd: null,
  free_trial: false,
  subscribers: "",
  likes: "",
  posts: "",
  media_count: "",
  joined: "",
};

const BASE: OrderLike & {
  name: string;
  handle: string;
  message: string;
  buyer_type: string;
} = {
  id: "3f9a2c71-0b4e-4d2a-9c31-77aa10bb2233",
  email: "agcp-castro@hotmail.com",
  package: "starter",
  price_eur: 99,
  status: "new",
  created_at: "2026-08-08T12:30:49.000Z",
  name: "Ana castro",
  handle: "Paloma",
  message: "Psicóloga, amorosa y apasionada",
  buyer_type: "solo",
};

const order = (over: Partial<typeof BASE> = {}) => ({ ...BASE, ...over });

describe("packageLabel / nextStatus / orderRef", () => {
  it("shows the buyer-facing tier label, not the stored key", () => {
    expect(packageLabel("starter")).toBe("Starter");
    expect(packageLabel("professional")).toBe("Professional");
    // An unknown key renders as itself rather than blank.
    expect(packageLabel("mystery")).toBe("mystery");
  });

  it("walks the pipeline and stops at both ends", () => {
    expect(nextStatus("new")).toBe("invoiced");
    expect(nextStatus("invoiced")).toBe("paid");
    expect(nextStatus("paid")).toBe("live");
    expect(nextStatus("live")).toBeNull();
    // Cancelled ends the line, and never auto-advances into it.
    expect(nextStatus("cancelled")).toBeNull();
    expect(nextStatus("nonsense")).toBeNull();
  });

  it("gives a quotable reference", () => {
    expect(orderRef(BASE.id)).toBe("3F9A2C71");
  });
});

describe("formatEur", () => {
  it("groups thousands and drops empty decimals", () => {
    expect(formatEur(99)).toBe("€99");
    expect(formatEur(999)).toBe("€999");
    expect(formatEur(1299)).toBe("€1,299");
  });

  it("keeps real decimals", () => {
    expect(formatEur(24.9)).toBe("€24.90");
  });

  it("never renders NaN at the operator", () => {
    expect(formatEur(Number.NaN)).toBe("—");
  });
});

describe("splitHandles", () => {
  it("splits on the separators buyers actually type", () => {
    expect(splitHandles("paloma, ana;luna\nmia|zoe")).toEqual([
      "paloma",
      "ana",
      "luna",
      "mia",
      "zoe",
    ]);
  });

  it("never splits a name on its space", () => {
    expect(splitHandles("Ana Castro")).toEqual(["Ana Castro"]);
  });

  it("strips @ and drops repeats and blanks", () => {
    expect(splitHandles("@paloma, , paloma,PALOMA")).toEqual(["paloma"]);
  });
});

describe("handleUrl", () => {
  it("links bare handles to OnlyFans", () => {
    expect(handleUrl("paloma")).toBe("https://onlyfans.com/paloma");
    expect(handleUrl("@paloma")).toBe("https://onlyfans.com/paloma");
  });

  it("passes through full URLs and adds the scheme to bare domains", () => {
    expect(handleUrl("https://onlyfans.com/paloma")).toBe(
      "https://onlyfans.com/paloma",
    );
    expect(handleUrl("onlyfans.com/paloma")).toBe(
      "https://onlyfans.com/paloma",
    );
    expect(handleUrl("www.onlyfans.com/paloma")).toBe(
      "https://onlyfans.com/paloma",
    );
  });

  it("refuses to link prose", () => {
    // Buyers do write this. A link to onlyfans.com/<sentence> is a 404 that
    // looks like the operator checked.
    expect(handleUrl("all three of my accounts")).toBeNull();
    expect(handleUrl("")).toBeNull();
  });
});

describe("flagOrders", () => {
  it("flags the funnel double-submit that this page kept showing twice", () => {
    // The real case: same buyer, same package, four minutes apart.
    const a = order({ id: "a", created_at: "2026-08-08T12:30:49.000Z" });
    const b = order({ id: "b", created_at: "2026-08-08T12:34:49.000Z" });
    const flags = flagOrders([b, a]);
    expect(flags.get("a")).toMatchObject({
      sequence: 1,
      emailOrders: 2,
      duplicates: 2,
      duplicate: true,
    });
    expect(flags.get("b")).toMatchObject({ sequence: 2, duplicate: true });
  });

  it("does not flag the same buyer coming back later", () => {
    const a = order({ id: "a", created_at: "2026-08-08T12:00:00.000Z" });
    const b = order({
      id: "b",
      created_at: new Date(
        Date.parse("2026-08-08T12:00:00.000Z") + DUPLICATE_WINDOW_MS + 1000,
      ).toISOString(),
    });
    const flags = flagOrders([a, b]);
    expect(flags.get("a")?.duplicate).toBe(false);
    // Still a repeat buyer, just not a double-submit.
    expect(flags.get("a")?.emailOrders).toBe(2);
  });

  it("does not flag two different packages bought together", () => {
    const a = order({ id: "a", package: "starter" });
    const b = order({ id: "b", package: "elite" });
    const flags = flagOrders([a, b]);
    expect(flags.get("a")?.duplicate).toBe(false);
    expect(flags.get("b")?.duplicate).toBe(false);
  });

  it("stops warning once the twin is cancelled", () => {
    const a = order({ id: "a" });
    const b = order({ id: "b", status: "cancelled" });
    const flags = flagOrders([a, b]);
    expect(flags.get("a")?.duplicates).toBe(1);
    expect(flags.get("a")?.duplicate).toBe(false);
    expect(flags.get("b")?.duplicate).toBe(false);
  });

  it("counts the whole pile when the funnel is submitted three times", () => {
    const flags = flagOrders([
      order({ id: "a", created_at: "2026-08-08T12:30:00.000Z" }),
      order({ id: "b", created_at: "2026-08-08T12:32:00.000Z" }),
      order({ id: "c", created_at: "2026-08-08T12:34:00.000Z" }),
    ]);
    expect(flags.get("b")?.duplicates).toBe(3);
  });

  it("matches emails case- and space-insensitively", () => {
    const a = order({ id: "a" });
    const b = order({ id: "b", email: "  AGCP-Castro@Hotmail.com " });
    expect(flagOrders([a, b]).get("a")?.emailOrders).toBe(2);
  });

  it("keeps separate buyers separate", () => {
    const a = order({ id: "a" });
    const b = order({ id: "b", email: "someone.else@example.com" });
    const flags = flagOrders([a, b]);
    expect(flags.get("a")?.emailOrders).toBe(1);
    expect(flags.get("a")?.duplicate).toBe(false);
    expect(flags.get("b")?.sequence).toBe(1);
  });
});

describe("orderTotals", () => {
  const list = [
    order({ id: "1", status: "new", price_eur: 99 }),
    order({ id: "2", status: "invoiced", price_eur: 349 }),
    order({ id: "3", status: "paid", price_eur: 999 }),
    order({ id: "4", status: "live", price_eur: 349 }),
    order({ id: "5", status: "cancelled", price_eur: 999 }),
  ];

  it("splits money by where it is in the workflow", () => {
    const t = orderTotals(list);
    expect(t.pipelineEur).toBe(448); // ordered, not paid
    expect(t.collectedEur).toBe(1348); // paid + live
    expect(t.liveEur).toBe(349);
    // Cancelled money is counted nowhere.
    expect(t.total).toBe(5);
  });

  it("reports every status, zeroes included", () => {
    expect(orderTotals([]).counts).toEqual({
      new: 0,
      invoiced: 0,
      paid: 0,
      live: 0,
      cancelled: 0,
    });
  });
});

describe("matchesQuery", () => {
  it("finds an order by anything on the card", () => {
    expect(matchesQuery(BASE, "ana")).toBe(true);
    expect(matchesQuery(BASE, "HOTMAIL")).toBe(true);
    expect(matchesQuery(BASE, "paloma")).toBe(true);
    expect(matchesQuery(BASE, "psicóloga")).toBe(true);
    expect(matchesQuery(BASE, "starter")).toBe(true);
  });

  it("finds an order by the reference off an invoice, with or without the #", () => {
    expect(matchesQuery(BASE, "3F9A2C71")).toBe(true);
    expect(matchesQuery(BASE, "#3f9a2c71")).toBe(true);
  });

  it("narrows on every term", () => {
    expect(matchesQuery(BASE, "ana starter")).toBe(true);
    expect(matchesQuery(BASE, "ana elite")).toBe(false);
  });

  it("an empty query matches everything", () => {
    expect(matchesQuery(BASE, "   ")).toBe(true);
  });
});

describe("relativeTime", () => {
  const now = Date.parse("2026-08-08T12:34:49.000Z");
  const ago = (ms: number) => new Date(now - ms).toISOString();

  it("scales from seconds to years", () => {
    expect(relativeTime(ago(5_000), now)).toBe("just now");
    expect(relativeTime(ago(4 * 60_000), now)).toBe("4 min ago");
    expect(relativeTime(ago(3 * 3_600_000), now)).toBe("3 h ago");
    expect(relativeTime(ago(26 * 3_600_000), now)).toBe("1 day ago");
    expect(relativeTime(ago(3 * 86_400_000), now)).toBe("3 days ago");
    expect(relativeTime(ago(14 * 86_400_000), now)).toBe("2 weeks ago");
    expect(relativeTime(ago(60 * 86_400_000), now)).toBe("2 months ago");
    expect(relativeTime(ago(400 * 86_400_000), now)).toBe("1 year ago");
  });

  it("returns nothing for an unparseable timestamp", () => {
    expect(relativeTime("not a date", now)).toBe("");
  });
});

describe("invoiceMailto", () => {
  const mail = (over: Partial<typeof BASE> = {}) =>
    decodeURIComponent(
      invoiceMailto(order(over), {
        name: "OnlyPortugal",
        domain: "onlyfans.pt",
      }),
    );

  it("addresses the buyer and quotes the order", () => {
    const m = mail();
    expect(m.startsWith("mailto:agcp-castro@hotmail.com?")).toBe(true);
    expect(m).toContain("Your Starter promotion — order #3F9A2C71");
    expect(m).toContain("Hi Ana,");
    expect(m).toContain("Amount:   €99");
    expect(m).toContain("Profiles: Paloma");
    expect(m).toContain("OnlyPortugal");
  });

  it("quotes agency pricing as a starting point, not a total", () => {
    // The funnel showed "from €499"; the mail must not harden that into a
    // final price the operator then has to walk back.
    expect(
      mail({ buyer_type: "agency", package: "agency", price_eur: 499 }),
    ).toContain("Amount:   from €499");
  });

  it("falls back to a greeting rather than an empty name", () => {
    expect(mail({ name: "   " })).toContain("Hi there,");
  });
});

describe("hasIntake", () => {
  it("is false for an agency order and for rows predating the intake step", () => {
    expect(hasIntake(EMPTY_INTAKE)).toBe(false);
    expect(hasIntake({})).toBe(false);
  });

  it("is true as soon as the buyer filled in anything", () => {
    expect(hasIntake({ ...EMPTY_INTAKE, city: "Lisboa" })).toBe(true);
    expect(hasIntake({ ...EMPTY_INTAKE, photo_url: "https://x/p.webp" })).toBe(
      true,
    );
    expect(hasIntake({ ...EMPTY_INTAKE, categories: ["Amateur"] })).toBe(true);
    // A stated price of 0 is a real answer (free page), unlike null.
    expect(hasIntake({ ...EMPTY_INTAKE, price_usd: 0 })).toBe(true);
  });

  it("ignores whitespace-only fields", () => {
    expect(hasIntake({ ...EMPTY_INTAKE, profile_name: "   " })).toBe(false);
  });
});

describe("profileSummary", () => {
  const full = {
    ...EMPTY_INTAKE,
    profile_name: "Paloma",
    age: 27,
    city: "Lisboa",
    bio: "Psicóloga, amorosa y apasionada.",
    photo_url: "https://cdn/p.webp",
    instagram: "paloma",
    languages: ["PT", "EN"],
    categories: ["Amateur", "MILF"],
    price_usd: 9.99,
    free_trial: true,
    subscribers: "12.4k",
    joined: "2023-04",
    handle: "paloma",
  };

  it("lays out one aligned label per line", () => {
    const out = profileSummary(full);
    expect(out).toContain("Name:        Paloma");
    expect(out).toContain("Age:         27");
    expect(out).toContain("Languages:   PT, EN");
    expect(out).toContain("Price:       $9.99 (free trial)");
    // Widest label sets the column, so every value starts in the same place.
    expect(out).toContain("Subscribers: 12.4k");
  });

  it("puts the bio last, under its own heading", () => {
    const out = profileSummary(full);
    expect(out.endsWith("Bio:\nPsicóloga, amorosa y apasionada.")).toBe(true);
  });

  it("omits empty fields instead of padding with dashes", () => {
    const out = profileSummary(full);
    expect(out).not.toContain("Likes");
    expect(out).not.toContain("TikTok");
  });

  it("falls back to the buyer's name when no profile name was given", () => {
    expect(profileSummary({ ...EMPTY_INTAKE, name: "Ana castro" })).toContain(
      "Name: Ana castro",
    );
  });
});
