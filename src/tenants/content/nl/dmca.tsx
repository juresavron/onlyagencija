// TODO(legal): Dutch adaptation — legal review required before launch (DMCA /
// EU copyright takedown wording, Auteurswet).
import { Link } from "@tanstack/react-router";

/** Netherlands — DMCA / content-report body (Dutch). */
export function DmcaBodyNl() {
  return (
    <>
      <p className="text-muted-foreground">
        NederlandFans is een directory en host geen content voor volwassenen.
        Alle foto’s en beschrijvingen verwijzen naar openbaar beschikbare
        informatie. Wil je je profiel laten verwijderen of een
        auteursrechtschending melden? Gebruik dan het formulier op de pagina{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        en vermeld in je bericht:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>De URL van het profiel op NederlandFans</li>
        <li>De reden (eigenaar van het profiel, auteursrecht, anders)</li>
        <li>Een bewijs van eigendom of identiteit (indien van toepassing)</li>
        <li>Je e-mailadres voor contact</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Profielen worden binnen 48 uur na verificatie van het verzoek
        verwijderd.
      </p>
    </>
  );
}
