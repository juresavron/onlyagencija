import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `Profily OnlyFans — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, [
      "Uvedené profily",
      "Uvedená předplatná za 0 dolarů",
    ]) +
    `Zde jsou profily vedené na ${siteName} pod lokalitou ${city}. Porovnejte uvedené kategorie a ceny a aktuální podrobnosti ověřte na oficiálním účtu. Profily bez lokality nejsou tomuto městu přiřazeny.`
  );
}
