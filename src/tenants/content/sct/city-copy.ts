import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `OnlyFans profiles — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, ["Listed profiles", "Listed $0 subscriptions"]) +
    `These are the profiles listed under ${city} on ${siteName}. Compare their recorded categories and prices, and check the official account for current details. An unspecified location is not assigned to this city.`
  );
}
