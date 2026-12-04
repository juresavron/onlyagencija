import { afterEach, describe, expect, it, vi } from "vitest";
import { TENANTS } from "@/tenants";
import { buildMeta, monthStamp, onPageMonthStamp } from "./seo";

const JULY = new Date("2026-07-15T12:00:00Z");
afterEach(() => vi.useRealTimers());
const titleOf = (m: ReturnType<typeof buildMeta>) =>
  (m.meta.find((x) => "title" in x) as { title: string }).title;

const meta = (reviewedAt?: string, dated = true) =>
  buildMeta(TENANTS.ie, {
    title: "Creators | IrelandFans",
    description: "A directory.",
    path: "/creators",
    dated,
    reviewedAt,
  });

describe("recorded editorial freshness", () => {
  it("formats real dates in the tenant language and timezone", () => {
    expect(monthStamp(TENANTS.gb, JULY)).toBe("July 2026");
    expect(monthStamp(TENANTS.fr, JULY)).toBe("juillet 2026");
    const boundary = new Date("2026-07-31T22:00:00Z");
    expect(monthStamp(TENANTS.gb, boundary)).toBe("July 2026");
    expect(monthStamp(TENANTS.nz, boundary)).toBe("August 2026");
  });

  it("does not claim a review merely because the clock advanced", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-10-23T12:00:00Z"));
    for (const t of Object.values(TENANTS)) {
      expect(onPageMonthStamp(t), t.key).toBeNull();
      expect(
        titleOf(
          buildMeta(t, {
            title: "Creators",
            description: "d",
            path: "/creators",
            dated: true,
          }),
        ),
        t.key,
      ).toBe("Creators");
    }
  });

  it("retains the actual check month after the calendar rolls over", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-10-23T12:00:00Z"));
    const m = meta(JULY.toISOString());
    const title = "Creators — July 2026 | IrelandFans";
    expect(titleOf(m)).toBe(title);
    expect(m.meta).toContainEqual({ property: "og:title", content: title });
    expect(m.meta).toContainEqual({ name: "twitter:title", content: title });
    expect(m.meta).toContainEqual({
      name: "description",
      content: "A directory.",
    });
    expect(onPageMonthStamp(TENANTS.ie, JULY)).toBe("July 2026");
  });

  it("rejects invalid and future checks and respects undated titles", () => {
    expect(titleOf(meta("invalid"))).toBe("Creators | IrelandFans");
    expect(titleOf(meta("2999-01-01T00:00:00Z"))).toBe(
      "Creators | IrelandFans",
    );
    expect(titleOf(meta(JULY.toISOString(), false))).toBe(
      "Creators | IrelandFans",
    );
    expect(onPageMonthStamp(TENANTS.ie, "invalid")).toBeNull();
  });
});
