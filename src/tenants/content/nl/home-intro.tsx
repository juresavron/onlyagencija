import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroNl() {
  return (
    <>
      <p>
        {
          "OnlyFans Nederland op NederlandFans: een onafhankelijke selectie openbare creatorprofielen. Vergelijk accounts op categorie, opgegeven stad en abonnementsprijs en bekijk het officiële profiel voor het actuele aanbod."
        }
      </p>
      <p>
        {
          "Stadspagina’s groeperen profielen op hun geregistreerde locatie. Een niet opgegeven locatie blijft onbekend. Ook uitgelichte internationale profielen kunnen verschijnen; een vermelding bevestigt geen nationaliteit of woonplaats."
        }
      </p>
      <p>
        {
          "Prijzen zijn indicaties in Amerikaanse dollars (USD). Controleer het officiële account voor je een abonnement neemt: prijzen en aanbiedingen kunnen veranderen. Een tijdelijke gratis proefperiode is geen blijvend gratis abonnement; extra’s kunnen geld kosten."
        }
      </p>
      <p>
        {
          "De gids is gratis te bekijken en bedoeld voor volwassenen vanaf 18 jaar. Abonnementen en betalingen verlopen via het externe platform."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Profiel voorstellen"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Hoe de gids werkt"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Gebruiksvoorwaarden"}
        </Link>
      </p>
    </>
  );
}
