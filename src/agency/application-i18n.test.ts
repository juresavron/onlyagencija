import { describe, expect, it } from "vitest";
import { agencyMarkets } from "./markets";
import { applicationEn } from "./locales/application-en";
import { REQUIRED_APPLICATION_PHOTO_MESSAGE } from "./application-photos";
import {
  applicationMessages,
  formatApplicationMessage,
  localizeApplicationError,
  type ApplicationTranslator,
} from "./application-i18n";

const placeholders = (message: string) =>
  [...message.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();

describe("complete native application journeys", () => {
  it.each(agencyMarkets)(
    "keeps every message and interpolation in $locale",
    (market) => {
      const catalog = applicationMessages(market.id);
      expect(Object.keys(catalog).sort()).toEqual(
        Object.keys(applicationEn).sort(),
      );
      for (const [key, source] of Object.entries(applicationEn)) {
        const translated = catalog[key as keyof typeof applicationEn];
        expect(translated.trim(), `${market.id}: ${key}`).not.toBe("");
        expect(placeholders(translated), `${market.id}: ${key}`).toEqual(
          placeholders(source),
        );
      }
      if (market.locale !== "en-GB") {
        expect(catalog).not.toBe(applicationEn);
        expect(catalog.pageTitle).not.toBe(applicationEn.pageTitle);
        expect(catalog.errorEmail).not.toBe(applicationEn.errorEmail);
        expect(catalog.privacyUse).not.toBe(applicationEn.privacyUse);
      }
    },
  );

  it("keeps the global English journey when there is no country context", () => {
    expect(applicationMessages()).toBe(applicationEn);
  });

  it.each(agencyMarkets)(
    "translates the required-photo contract in $locale",
    (market) => {
      const messages = applicationMessages(market.id);
      const t: ApplicationTranslator = (key, values) =>
        formatApplicationMessage(messages, key, values);
      expect(applicationEn.errorPhotoRequired).toBe(
        REQUIRED_APPLICATION_PHOTO_MESSAGE,
      );
      expect(
        localizeApplicationError(
          REQUIRED_APPLICATION_PHOTO_MESSAGE,
          "photos",
          t,
        ),
      ).toBe(messages.errorPhotoRequired);
      expect(messages.errorPhotoRequired).not.toBe(messages.errorPhotoInvalid);
      if (market.locale !== "en-GB") {
        expect(messages.errorPhotoRequired).not.toBe(
          REQUIRED_APPLICATION_PHOTO_MESSAGE,
        );
      }
    },
  );

  it.each([
    ["global", undefined, /18 or over/],
    ["argentina", "argentina", /18 años o más/],
    ["spain", "spain", /18 años o más/],
    ["ukraine", "ukraine", /від 18 років/],
    ["romania", "romania", /cel puțin 18 ani/],
    ["portugal", "portugal", /pelo menos 18 anos/],
    ["poland", "poland", /co najmniej 18 lat/],
    ["greece", "greece", /18 ετών και άνω/],
    ["united-kingdom", "united-kingdom", /18 or over/],
  ] as const)(
    "states adult-only eligibility in both visible application intros for %s",
    (_context, marketId, adultRequirement) => {
      const messages = applicationMessages(marketId);
      for (const key of ["detailsHelp", "detailsHelpKnownMarket"] as const) {
        expect(formatApplicationMessage(messages, key)).toMatch(
          adultRequirement,
        );
      }
    },
  );

  it("renders private-file feedback in the selected language without losing the filename", () => {
    const messages = applicationMessages("ukraine");
    const t: ApplicationTranslator = (key, values) =>
      formatApplicationMessage(messages, key, values);
    const feedback = localizeApplicationError(
      "“portrait.jpg” is larger than 5 MiB. Choose a smaller photo.",
      "photos",
      t,
    );
    expect(feedback).toContain("portrait.jpg");
    expect(feedback).toBe(t("errorPhotoSize", { name: "portrait.jpg" }));
    expect(feedback).not.toContain("Choose a smaller photo");
    expect(
      localizeApplicationError("Unexpected gateway message", "photos", t),
    ).toBe(t("errorPhotoInvalid"));
  });
});
