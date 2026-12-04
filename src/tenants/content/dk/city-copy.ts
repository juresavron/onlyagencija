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
      "Opførte profiler",
      "Opførte abonnementer til 0 dollar",
    ]) +
    `Her er profilerne opført under ${city} på ${siteName}. Sammenlign kategorier og angivne priser, og tjek aktuelle detaljer på den officielle konto. Profiler uden placering tildeles ikke denne by.`
  );
}
