import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `Profili OnlyFans — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, [
      "Profili elencati",
      "Abbonamenti a 0 dollari elencati",
    ]) +
    `Questi sono i profili elencati sotto ${city} su ${siteName}. Confronta categorie e prezzi indicati e verifica i dettagli attuali nell’account ufficiale. I profili senza località non vengono attribuiti a questa città.`
  );
}
