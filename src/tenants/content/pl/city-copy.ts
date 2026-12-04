import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `Profile OnlyFans — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, [
      "Wpisy w katalogu",
      "Wpisy z subskrypcją za 0 dolarów",
    ]) +
    `To profile przypisane do lokalizacji ${city} w ${siteName}. Porównaj zapisane kategorie i ceny, a aktualne informacje sprawdź na oficjalnym koncie. Profile bez lokalizacji nie są przypisywane do tego miasta.`
  );
}
