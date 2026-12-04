import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `OnlyFans profili — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, [
      "Navedeni profili",
      "Navedene pretplate od 0 dolara",
    ]) +
    `Ovdje su profili koji su na stranici ${siteName} navedeni pod lokacijom ${city}. Usporedi kategorije i navedene cijene, a aktualne pojedinosti provjeri na službenom računu. Profili bez lokacije ne pripisuju se ovom gradu.`
  );
}
