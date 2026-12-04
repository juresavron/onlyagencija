// TODO(legal): Finnish adaptation — native-speaker AND legal review required
// before launch (DMCA / EU copyright takedown wording, tekijänoikeuslaki
// 404/1961).
import { Link } from "@tanstack/react-router";

/** Finland — DMCA / content-report body (Finnish). */
export function DmcaBodyFi() {
  return (
    <>
      <p className="text-muted-foreground">
        SuomiFans on hakemisto, eikä se säilytä minkäänlaista
        aikuisviihdesisältöä. Kaikki kuvat ja kuvaukset viittaavat julkisesti
        saatavilla oleviin tietoihin. Jos haluat poistattaa profiilisi tai
        ilmoittaa tekijänoikeusloukkauksesta, käytä sivun{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Yhteystiedot
        </Link>{" "}
        lomaketta ja mainitse viestissäsi:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>Profiilin URL-osoite SuomiFansissa</li>
        <li>Syy (profiilin haltija, tekijänoikeus, muu)</li>
        <li>Todiste omistajuudesta tai henkilöllisyydestä (tarvittaessa)</li>
        <li>Sähköpostiosoitteesi yhteydenottoa varten</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Profiilit poistetaan 48 tunnin kuluessa pyynnön varmistamisen jälkeen.
      </p>
    </>
  );
}
