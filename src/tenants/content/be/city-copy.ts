import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `Profils OnlyFans — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, [
      "Profils répertoriés",
      "Abonnements à 0 dollar répertoriés",
    ]) +
    `Voici les profils répertoriés sous ${city} sur ${siteName}. Comparez les catégories et prix indiqués, puis vérifiez les informations actuelles sur le compte officiel. Les profils sans localisation ne sont pas attribués à cette ville.`
  );
}
