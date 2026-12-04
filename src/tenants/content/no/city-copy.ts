import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `OnlyFans-profiler — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, [
      "Oppførte profiler",
      "Oppførte abonnementer til 0 dollar",
    ]) +
    `Her er profilene oppført under ${city} på ${siteName}. Sammenlign kategorier og oppgitte priser, og sjekk aktuelle detaljer på den offisielle kontoen. Profiler uten sted tilordnes ikke denne byen.`
  );
}
