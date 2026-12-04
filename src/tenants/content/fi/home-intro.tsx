import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroFi() {
  return (
    <>
      <p>
        {
          "OnlyFans Suomi palvelussa SuomiFans: riippumaton valikoima julkisia profiileja. Vertaile tilejä kategorian, ilmoitetun kaupungin ja tilauksen hinnan mukaan ja tarkista nykyinen tarjous virallisesta profiilista."
        }
      </p>
      <p>
        {
          "Kaupunkisivut ryhmittelevät profiilit tallennetun sijainnin mukaan. Ilmoittamaton sijainti pysyy määrittelemättömänä. Myös kansainvälisiä esittelyprofiileja voi näkyä; listaus ei vahvista kansalaisuutta tai asuinpaikkaa."
        }
      </p>
      <p>
        {
          "Hinnat ovat suuntaa antavia ja Yhdysvaltain dollareissa (USD). Tarkista virallinen tili ennen tilausta, sillä hinnat ja tarjoukset voivat muuttua. Tilapäinen ilmainen kokeilu eroaa pysyvästi ilmaisesta tilauksesta; lisäsisältö voi maksaa erikseen."
        }
      </p>
      <p>
        {
          "Hakemiston selaaminen on ilmaista ja tarkoitettu vähintään 18-vuotiaille. Tilaukset ja maksut tapahtuvat ulkoisella alustalla."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Ehdota profiilia"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Näin hakemisto toimii"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Käyttöehdot"}
        </Link>
      </p>
    </>
  );
}
