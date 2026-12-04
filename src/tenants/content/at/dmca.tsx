// TODO(legal): Machine-drafted German (Austrian) adaptation — native-speaker
// AND legal review required before launch (DMCA / EU copyright takedown
// wording, österreichisches Urheberrechtsgesetz).
import { Link } from "@tanstack/react-router";

/** Austria — DMCA / content-report body (Austrian German, informal "du"). */
export function DmcaBodyAt() {
  return (
    <>
      <p className="text-muted-foreground">
        ÖsterreichFans ist ein Verzeichnis und hostet selbst keine
        Erwachseneninhalte — alle Bilder und Beschreibungen verweisen auf
        öffentlich verfügbare Angaben. Du möchtest deinen Eintrag entfernen
        lassen oder eine Urheberrechtsverletzung melden? Dann schreib uns über
        die Seite{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        und gib in deiner Nachricht Folgendes an:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>die URL des betroffenen Eintrags auf ÖsterreichFans</li>
        <li>
          den Grund deiner Meldung (Profilinhaber, Urheberrecht, Sonstiges)
        </li>
        <li>
          einen Nachweis deiner Inhaberschaft bzw. Identität (falls zutreffend)
        </li>
        <li>eine E-Mail-Adresse für Rückfragen</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Wir prüfen jede Meldung. Bestätigte Entfernungsanfragen setzen wir
        innerhalb von 48 Stunden um.
      </p>
    </>
  );
}
