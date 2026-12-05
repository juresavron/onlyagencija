import argentina from "./argentina";
import spain from "./spain";
import ukraine from "./ukraine";
import romania from "./romania";
import portugal from "./portugal";
import poland from "./poland";
import greece from "./greece";
import unitedKingdom from "./united-kingdom";
import type { AgencyLocaleContent } from "./types";

const catalogs: Record<string, AgencyLocaleContent> = {
  argentina,
  spain,
  ukraine,
  romania,
  portugal,
  poland,
  greece,
  "united-kingdom": unitedKingdom,
};

export function getAgencyLocale(marketId: string): AgencyLocaleContent {
  const content = catalogs[marketId];
  if (!content) throw new Error("Unknown agency locale.");
  return content;
}
