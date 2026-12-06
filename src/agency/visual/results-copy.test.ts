import { afterEach, describe, expect, it, vi } from "vitest";
import { resultStatements, statementPeriod } from "./results-copy";

afterEach(() => vi.restoreAllMocks());

describe("result statement date labels", () => {
  it.each([
    {
      locale: "en-GB",
      server: "1 Oct 2025\u2009–\u200920 Feb 2026",
      browser: "1 Oct 2025 – 20 Feb 2026",
      expected: "1 Oct 2025 – 20 Feb 2026",
    },
    {
      locale: "uk-UA",
      server: "1 жовт. 2025 – 20 лют. 2026\u202fрр.",
      browser: "1 жовт. 2025 – 20 лют. 2026 рр.",
      expected: "1 жовт. 2025 – 20 лют. 2026 рр.",
    },
  ])(
    "keeps $locale server and browser whitespace variants hydration-identical",
    ({ locale, server, browser, expected }) => {
      const formatRange = vi
        .spyOn(Intl.DateTimeFormat.prototype, "formatRange")
        .mockReturnValueOnce(server)
        .mockReturnValueOnce(browser);
      const statement = resultStatements[1];

      expect(statementPeriod(statement, locale)).toBe(expected);
      expect(statementPeriod(statement, locale)).toBe(expected);
      expect(formatRange).toHaveBeenNthCalledWith(
        1,
        new Date("2025-10-01T12:00:00Z"),
        new Date("2026-02-20T12:00:00Z"),
      );
    },
  );

  it("normalizes monthly spacing without changing native wording", () => {
    const prototype = Intl.DateTimeFormat.prototype;
    const descriptor = Object.getOwnPropertyDescriptor(prototype, "format");
    if (!descriptor)
      throw new Error("Intl date formatter has no format accessor");
    try {
      Object.defineProperty(prototype, "format", {
        configurable: true,
        get: () => () => "липень\u00a02022\u202fр.",
      });

      expect(statementPeriod(resultStatements[0], "uk-UA")).toBe(
        "липень 2022 р.",
      );
    } finally {
      Object.defineProperty(prototype, "format", descriptor);
    }
  });

  it.each([
    "es-AR",
    "es-ES",
    "uk-UA",
    "ro-RO",
    "pt-PT",
    "pl-PL",
    "el-GR",
    "en-GB",
  ])("emits ordinary spaces for every supplied period in %s", (locale) => {
    for (const statement of resultStatements) {
      expect(statementPeriod(statement, locale)).not.toMatch(/[^\S ]/u);
    }
  });
});
