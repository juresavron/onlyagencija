import { describe, expect, it } from "vitest";
import {
  agedMinutes,
  buildQueue,
  pickCard,
  relativeAge,
  jitter,
  PACING,
  type ActivityEvent,
} from "./activity-feed";

const ev = (over: Partial<ActivityEvent>): ActivityEvent => ({
  kind: "click",
  slug: "a",
  name: "A",
  image: "",
  profileUrl: null,
  handle: null,
  country: null,
  minutesAgo: 5,
  total: null,
  price: 3.3,
  freeTrial: false,
  verified: true,
  ...over,
});

describe("buildQueue", () => {
  it("keeps one entry per creator, freshest creator first", () => {
    const queue = buildQueue([
      ev({ slug: "mia", minutesAgo: 40 }),
      ev({ slug: "emma", minutesAgo: 3 }),
      ev({ slug: "lea", minutesAgo: 12 }),
    ]);
    expect(queue.map((e) => e.slug)).toEqual(["emma", "lea", "mia"]);
  });

  it("dedupes a creator and keeps their first-seen event", () => {
    const queue = buildQueue([
      ev({ slug: "emma", minutesAgo: 30 }),
      ev({ slug: "emma", minutesAgo: 2 }),
    ]);
    expect(queue).toHaveLength(1);
    expect(queue[0].minutesAgo).toBe(30);
  });

  it("drops stale events and unknown kinds, and honors the cap", () => {
    const queue = buildQueue(
      [
        ev({ slug: "old", minutesAgo: 8 * 60 }),
        ev({ slug: "x", kind: "tipped" as never }),
        ...Array.from({ length: 10 }, (_, i) =>
          ev({ slug: `c${i}`, minutesAgo: i + 1 }),
        ),
      ],
      4,
    );
    expect(queue).toHaveLength(4);
    expect(queue.some((e) => e.slug === "old")).toBe(false);
    expect(queue.some((e) => e.slug === "x")).toBe(false);
  });

  it("returns empty for an empty feed — no activity means no card", () => {
    expect(buildQueue([])).toEqual([]);
  });

  it("ranks reported subscriptions above clicks above featured facts", () => {
    const queue = buildQueue([
      ev({ slug: "lena", kind: "featured", minutesAgo: null }),
      ev({ slug: "mia", kind: "click", minutesAgo: 1 }),
      ev({ slug: "lara", kind: "subscribed", minutesAgo: null, total: 4 }),
    ]);
    expect(queue.map((e) => e.kind)).toEqual([
      "subscribed",
      "click",
      "featured",
    ]);
  });

  it("keeps the featured fallback when it is all there is — quiet sites are not blank", () => {
    const queue = buildQueue([
      ev({ slug: "lena", kind: "featured", minutesAgo: null }),
    ]);
    expect(queue).toHaveLength(1);
    expect(queue[0].kind).toBe("featured");
  });

  it("keeps a subscription card even though it carries no timestamp", () => {
    // minutesAgo null must not be treated as stale by the age cutoff.
    const queue = buildQueue([
      ev({ slug: "lara", kind: "subscribed", minutesAgo: null, total: 1 }),
    ]);
    expect(queue).toHaveLength(1);
  });
});

describe("pickCard", () => {
  // Two managed creators, each with a reported-subscribers card — the exact
  // shape that used to show one woman twice before the other one at all.
  const twoCreators = () =>
    buildQueue([
      ev({ slug: "lara", kind: "subscribed", minutesAgo: null, total: 5 }),
      ev({ slug: "majci", kind: "subscribed", minutesAgo: null, total: 2 }),
      ev({ slug: "lara", kind: "featured", minutesAgo: null }),
      ev({ slug: "majci", kind: "featured", minutesAgo: null }),
    ]);

  it("takes the queue's own order when nobody has been shown yet", () => {
    expect(pickCard(twoCreators())?.slug).toBe("lara");
  });

  it("rotates to the creator shown least today", () => {
    const pick = pickCard(twoCreators(), {
      showsToday: new Map([["lara", 1]]),
    });
    expect(pick?.slug).toBe("majci");
  });

  it("comes back round once both have been shown equally", () => {
    const pick = pickCard(twoCreators(), {
      showsToday: new Map([
        ["lara", 1],
        ["majci", 1],
      ]),
    });
    expect(pick?.slug).toBe("lara");
  });

  it("hands the second card of a load to a DIFFERENT creator", () => {
    const pick = pickCard(twoCreators(), {
      excludeSlugs: new Set(["lara"]),
    });
    expect(pick?.slug).toBe("majci");
  });

  it("gives a single-creator site no second card at all", () => {
    const queue = buildQueue([
      ev({ slug: "lara", kind: "subscribed", minutesAgo: null, total: 5 }),
      ev({ slug: "lara", kind: "featured", minutesAgo: null }),
    ]);
    expect(pickCard(queue, { excludeSlugs: new Set(["lara"]) })).toBeNull();
  });

  it("never promotes the creator whose own profile is open", () => {
    expect(pickCard(twoCreators(), { viewedSlug: "lara" })?.slug).toBe("majci");
  });

  it("skips a creator this visitor already clicked through to", () => {
    const pick = pickCard(twoCreators(), { ofOut: new Set(["lara"]) });
    expect(pick?.slug).toBe("majci");
  });

  it("skips cards that already ran their daily allowance", () => {
    const pick = pickCard(twoCreators(), {
      cardCount: (e) =>
        e.slug === "lara" && e.kind === "subscribed"
          ? PACING.perCardDailyCap
          : 0,
    });
    // Not lara's subscribed card again, and not silence either: the next
    // eligible row still gets its turn.
    expect(pick).not.toBeNull();
    expect(`${pick?.slug}:${pick?.kind}`).not.toBe("lara:subscribed");
  });

  it("returns null when every row is filtered out", () => {
    expect(
      pickCard(twoCreators(), { ofOut: new Set(["lara", "majci"]) }),
    ).toBeNull();
    expect(pickCard([])).toBeNull();
  });
});

describe("relativeAge", () => {
  it("buckets coarsely and truthfully — never an exact stale minute count", () => {
    expect(relativeAge(0)).toEqual({ key: "justNow" });
    expect(relativeAge(4)).toEqual({ key: "justNow" });
    expect(relativeAge(5)).toEqual({ key: "minAgo" });
    expect(relativeAge(57)).toEqual({ key: "minAgo" });
    expect(relativeAge(60)).toEqual({ key: "hoursAgo" });
    expect(relativeAge(300)).toEqual({ key: "hoursAgo" });
  });

  it("clamps nonsense input to the smallest honest bucket", () => {
    expect(relativeAge(-5)).toEqual({ key: "justNow" });
  });
});

describe("agedMinutes", () => {
  it("adds the time elapsed since the fetch, so a replayed card stops saying 'just now'", () => {
    const fetchedAt = 1_000_000;
    expect(agedMinutes(1, fetchedAt, fetchedAt)).toBe(1);
    expect(agedMinutes(1, fetchedAt, fetchedAt + 10 * 60_000)).toBe(11);
    // A card fetched as "1 min ago" and replayed 20 minutes later reads as
    // minutes-ago, never "just now".
    expect(
      relativeAge(agedMinutes(1, fetchedAt, fetchedAt + 20 * 60_000)),
    ).toEqual({ key: "minAgo" });
  });

  it("never runs backwards on a clock skew", () => {
    expect(agedMinutes(5, 2_000, 1_000)).toBe(5);
  });
});

describe("PACING", () => {
  it("shows the card late enough to skip bouncers, and only a few per day", () => {
    expect(PACING.firstDelayMinMs).toBeGreaterThanOrEqual(4_000);
    expect(PACING.firstDelayMinMs).toBeLessThan(PACING.firstDelayMaxMs);
    expect(PACING.dailyCap).toBeGreaterThan(0);
    expect(PACING.perCardDailyCap).toBeGreaterThanOrEqual(1);
    expect(PACING.perCardDailyCap).toBeLessThanOrEqual(PACING.dailyCap);
    // The card minimizes well after the ping settles — motion ends before
    // the card stops occupying space, never the other way round.
    expect(PACING.pingSettleMs).toBeLessThan(PACING.minimizeAfterMs);
    // A mute outlives any single visit; a click-through cooldown outlives
    // a mute (the stronger the signal, the longer it is honored).
    expect(PACING.muteTtlMs).toBeGreaterThanOrEqual(12 * 60 * 60 * 1000);
    expect(PACING.ofOutTtlMs).toBeGreaterThan(PACING.muteTtlMs);
    // Still no carousel: the handover is a single extra card, not an
    // interval, and nothing re-triggers it per navigation.
    expect(PACING.perLoadCap).toBe(2);
    expect("gapMinMs" in PACING).toBe(false);
    expect("pageDelayMinMs" in PACING).toBe(false);
    expect("sessionCap" in PACING).toBe(false);
  });

  it("delays the handover far past the first card, and past its minimize", () => {
    // It must land after the first card has stopped occupying space, and late
    // enough that a bouncer is long gone — an order of magnitude out, not a
    // second helping of the same moment.
    expect(PACING.secondDelayMinMs).toBeGreaterThan(PACING.minimizeAfterMs);
    expect(PACING.secondDelayMinMs).toBeGreaterThan(PACING.firstDelayMaxMs * 4);
    expect(PACING.secondDelayMinMs).toBeLessThan(PACING.secondDelayMaxMs);
    // Two cards a load must not be able to burn the whole day in one page.
    expect(PACING.perLoadCap).toBeLessThan(PACING.dailyCap);
  });
});

describe("jitter", () => {
  it("spans the requested range", () => {
    expect(jitter(10, 20, () => 0)).toBe(10);
    expect(jitter(10, 20, () => 1)).toBe(20);
    expect(jitter(10, 20, () => 0.5)).toBe(15);
  });
});
