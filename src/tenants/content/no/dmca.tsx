// TODO(legal): Machine-drafted Bokmål — native-speaker AND legal review
// required before launch (DMCA-style notice wording, åndsverkloven og
// e-handelsloven).
import { Link } from "@tanstack/react-router";

/** Norway — DMCA / content-report body (Norwegian Bokmål). */
export function DmcaBodyNo() {
  return (
    <>
      <p className="text-muted-foreground">
        NorgeFans er en katalog, ikke en vert: hvert bilde og hver beskrivelse
        på siden peker videre til offentlig tilgjengelig materiale på modellens
        egen offisielle konto. Vi tar likevel eierskap på alvor. Er en oppføring
        din profil og du vil ha den fjernet, bruker den materiale du har
        opphavsrett til, eller er noe annet ved den feil, sender du en
        henvendelse via siden{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        med følgende:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>Nettadressen til oppføringen på NorgeFans</li>
        <li>
          Grunnlaget for henvendelsen — innehaver av profilen, rettighetshaver
          eller annet
        </li>
        <li>
          Dokumentasjon på eierskap eller identitet, der forespørselen bygger på
          det
        </li>
        <li>En e-postadresse vi kan svare på</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Alle henvendelser får svar. Når en forespørsel er bekreftet, fjernes den
        aktuelle oppføringen innen 48 timer.
      </p>
    </>
  );
}
