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
      "Listade profiler",
      "Listade abonnemang för 0 dollar",
    ]) +
    `Här finns profilerna listade under ${city} på ${siteName}. Jämför kategorier och angivna priser och kontrollera aktuella uppgifter på det officiella kontot. Profiler utan plats tilldelas inte denna stad.`
  );
}
