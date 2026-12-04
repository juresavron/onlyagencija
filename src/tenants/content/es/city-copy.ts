import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `Perfiles OnlyFans — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, [
      "Perfiles registrados",
      "Suscripciones de 0 dólares registradas",
    ]) +
    `Estos son los perfiles registrados bajo ${city} en ${siteName}. Compara las categorías y precios indicados y verifica los datos actuales en la cuenta oficial. Los perfiles sin ubicación no se asignan a esta ciudad.`
  );
}
