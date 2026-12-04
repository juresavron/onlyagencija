import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `OnlyFans-profielen — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, [
      "Vermelde profielen",
      "Vermelde abonnementen van 0 dollar",
    ]) +
    `Dit zijn de profielen die op ${siteName} onder ${city} staan. Vergelijk de categorieën en opgegeven prijzen en controleer actuele details op het officiële account. Profielen zonder locatie worden niet aan deze stad toegewezen.`
  );
}
