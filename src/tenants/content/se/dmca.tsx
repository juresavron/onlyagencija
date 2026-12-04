// TODO(legal): Machine-drafted Swedish — native-speaker AND legal review
// required before launch (DMCA-style notice wording, upphovsrättslagen och
// e-handelslagen).
import { Link } from "@tanstack/react-router";

/** Sweden — DMCA / content-report body (Swedish). */
export function DmcaBodySe() {
  return (
    <>
      <p className="text-muted-foreground">
        SverigeFans är en katalog, inte en värd: varje bild och beskrivning på
        sajten pekar vidare till offentligt tillgängligt material på modellens
        eget officiella konto. Vi tar ändå äganderätten på allvar. Är en post
        din profil och vill du ha den borttagen, använder den material du har
        upphovsrätt till, eller är något annat med den felaktigt, skickar du en
        anmälan via sidan{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        med följande:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>Webbadressen till posten på SverigeFans</li>
        <li>
          Grunden för din anmälan — innehavare av profilen, rättighetshavare
          eller annat
        </li>
        <li>
          Underlag för ägande eller identitet, i den mån din begäran vilar på
          det
        </li>
        <li>En e-postadress vi kan svara på</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Varje anmälan besvaras. När en begäran har bekräftats tas den berörda
        posten bort inom 48 timmar.
      </p>
    </>
  );
}
