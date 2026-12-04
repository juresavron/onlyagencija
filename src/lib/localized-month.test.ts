import { afterEach, describe, expect, it, vi } from "vitest";
import { formatContentMonth } from "./content-date";
import { formatLocalizedMonth } from "./localized-month";

afterEach(() => vi.restoreAllMocks());

describe("Bosnian dates in runtimes with incomplete ICU month data", () => {
  it("does not leak the runtime's M10 placeholder into public dates", () => {
    const NativeDateTimeFormat = Intl.DateTimeFormat;
    vi.spyOn(Intl, "DateTimeFormat").mockImplementation(function (
      ...args: ConstructorParameters<typeof Intl.DateTimeFormat>
    ) {
      const formatter = new NativeDateTimeFormat(...args);
      if (args[0] === "bs-BA") {
        Object.defineProperty(formatter, "format", { value: () => "2026 M10" });
      }
      return formatter;
    });
    expect(
      formatLocalizedMonth(
        new Date("2026-10-23T12:00:00Z"),
        "bs-BA",
        "Europe/Sarajevo",
      ),
    ).toBe("oktobar 2026");
    expect(formatContentMonth("2026-10", "bs-BA")).toBe("oktobar 2026");
  });

  it("uses the tenant's local month and year at the UTC year boundary", () => {
    expect(
      formatLocalizedMonth(
        new Date("2026-12-31T23:30:00Z"),
        "bs-BA",
        "Europe/Sarajevo",
      ),
    ).toBe("januar 2027");
    expect(formatContentMonth("2026-12", "bs-BA")).toBe("decembar 2026");
  });
});
