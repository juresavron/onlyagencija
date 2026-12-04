// TODO(legal): Machine-drafted German adaptation — native-speaker AND legal
// review required before launch (DMCA / EU copyright takedown wording).
import { Link } from "@tanstack/react-router";

/** Germany — DMCA / content-report body (German). */
export function DmcaBodyDe() {
  return (
    <>
      <p className="text-muted-foreground">
        DeutschlandFans ist ein reines Verzeichnis und hostet selbst keine Inhalte
        für Erwachsene — alle Bilder und Beschreibungen verweisen auf öffentlich
        verfügbare Profilangaben. Wenn du dein Profil entfernen lassen möchtest
        oder eine Urheberrechtsverletzung melden willst, schreib uns über die
        Seite{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        und nenn in deiner Nachricht:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>die URL des betroffenen Eintrags auf DeutschlandFans</li>
        <li>
          den Grund deiner Meldung (Profilinhaberin bzw. Profilinhaber,
          Urheberrecht, Sonstiges)
        </li>
        <li>
          einen Nachweis deiner Inhaberschaft oder Identität (soweit zutreffend)
        </li>
        <li>eine E-Mail-Adresse für Rückfragen</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Bestätigte Anfragen setzen wir innerhalb von 48 Stunden um und entfernen
        den betroffenen Eintrag vollständig aus dem Verzeichnis.
      </p>
    </>
  );
}
