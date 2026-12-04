import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `OnlyFans-profiilit — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, [
      "Listatut profiilit",
      "Listatut 0 dollarin tilaukset",
    ]) +
    `Nämä profiilit on listattu sijaintiin ${city} palvelussa ${siteName}. Vertaile ilmoitettuja kategorioita ja hintoja ja tarkista ajantasaiset tiedot viralliselta tililtä. Profiileja ilman sijaintia ei liitetä tähän kaupunkiin.`
  );
}
