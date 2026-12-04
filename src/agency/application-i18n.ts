import { useCallback, useMemo } from "react";
import { useAgencyLocale } from "./use-agency-locale";
import { getMarket } from "./markets";
import { services } from "./content";
import {
  applicationEn,
  type ApplicationMessages,
  type ApplicationMessageKey,
} from "./locales/application-en";

const catalogs = import.meta.glob<ApplicationMessages>(
  "./locales/application-*.ts",
  { eager: true, import: "default" },
);
export type ApplicationTranslator = (
  key: ApplicationMessageKey,
  values?: Record<string, string | number>,
) => string;
export function applicationMessages(marketId?: string): ApplicationMessages {
  return (
    (marketId && catalogs[`./locales/application-${marketId}.ts`]) ||
    applicationEn
  );
}
export function formatApplicationMessage(
  messages: ApplicationMessages,
  key: ApplicationMessageKey,
  values: Record<string, string | number> = {},
) {
  return messages[key].replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    values[name] === undefined ? placeholder : String(values[name]),
  );
}
const regions: Record<string, string> = {
  argentina: "AR",
  spain: "ES",
  ukraine: "UA",
  romania: "RO",
  portugal: "PT",
  poland: "PL",
  greece: "GR",
  "united-kingdom": "GB",
};
export function useApplicationI18n() {
  const agencyCatalog = useAgencyLocale();
  const messages = applicationMessages(agencyCatalog?.marketId);
  const locale = agencyCatalog?.locale ?? "en-GB";
  const t = useCallback<ApplicationTranslator>(
    (key, values) => formatApplicationMessage(messages, key, values),
    [messages],
  );
  return useMemo(
    () => ({
      agencyCatalog,
      locale,
      t,
      marketName: (id: string) =>
        regions[id]
          ? (new Intl.DisplayNames([locale], { type: "region" }).of(
              regions[id],
            ) ?? getMarket(id)?.label)
          : getMarket(id)?.label,
      serviceTitle: (id: string) =>
        agencyCatalog?.services.items.find(
          (item) =>
            item.id ===
              (
                { strategy: "brand", community: "audience" } as Record<
                  string,
                  string
                >
              )[id] || item.id === id,
        )?.title ??
        services.find((item) => item.id === id)?.title ??
        "",
      stageLabel: (id: string) =>
        id === "exploring"
          ? t("stageExploring")
          : id === "building"
            ? t("stageBuilding")
            : id === "established"
              ? t("stageEstablished")
              : "",
    }),
    [agencyCatalog, locale, t],
  );
}

/** Translate validation outcomes without changing shared schema or server contracts. */
export function localizeApplicationError(
  message: string,
  field: string,
  t: ApplicationTranslator,
) {
  const key = (Object.keys(applicationEn) as ApplicationMessageKey[]).find(
    (candidate) =>
      candidate.startsWith("error") && applicationEn[candidate] === message,
  );
  if (key) return t(key);
  const photoPatterns: [RegExp, ApplicationMessageKey][] = [
    [
      /^“(.*)” is not a supported photo type\. Choose a JPG, PNG, or WebP file\.$/,
      "errorPhotoType",
    ],
    [/^“(.*)” is empty\. Choose another photo\.$/, "errorPhotoEmpty"],
    [
      /^“(.*)” is larger than 5 MiB\. Choose a smaller photo\.$/,
      "errorPhotoSize",
    ],
  ];
  for (const [pattern, photoKey] of photoPatterns) {
    const match = message.match(pattern);
    if (match) return t(photoKey, { name: match[1] });
  }
  return t(
    field === "photos"
      ? "errorPhotoInvalid"
      : field === "email"
        ? "errorEmail"
        : field === "market"
          ? "errorMarket"
          : field === "profileUrl"
            ? "errorProfile"
            : field === "consent"
              ? "errorConsent"
              : "errorField",
  );
}
