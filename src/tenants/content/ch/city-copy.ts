import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `OnlyFans-Profile — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, ["Gelistete Profile", "Gelistete 0-Dollar-Abos"]) +
    `Hier stehen die auf ${siteName} unter ${city} gelisteten Profile. Vergleiche Kategorien und angegebene Preise; aktuelle Details findest du im offiziellen Account. Profile ohne Ortsangabe werden dieser Stadt nicht zugeordnet.`
  );
}
