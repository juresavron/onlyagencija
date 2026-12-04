import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `Perfis OnlyFans — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, [
      "Perfis listados",
      "Subscrições de 0 dólares listadas",
    ]) +
    `Estes são os perfis listados em ${city} no ${siteName}. Compare categorias e preços indicados e confirme os detalhes atuais na conta oficial. Os perfis sem localização não são atribuídos a esta cidade.`
  );
}
