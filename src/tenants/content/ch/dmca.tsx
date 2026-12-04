// TODO(legal): Machine-drafted Swiss Standard German — native-speaker AND
// legal review required before launch (DMCA wording plus Schweizer URG /
// EU-Urheberrecht für Takedown-Gesuche).
import { Link } from "@tanstack/react-router";

/** Switzerland — DMCA / content-report body (Swiss Standard German). */
export function DmcaBodyCh() {
  return (
    <>
      <p className="text-muted-foreground">
        SchweizFans hostet keine Erwachseneninhalte. Alle Bilder und
        Beschreibungen im Verzeichnis stammen aus öffentlich zugänglichen
        Profilangaben und verweisen auf den jeweiligen Original-Account.
        Trotzdem nehmen wir jede Beanstandung ernst — sei es ein
        Urheberrechtsverstoss, ein Eintrag ohne Einverständnis der abgebildeten
        Person oder schlicht ein veralteter Datensatz. Schick uns dein Gesuch
        über die Seite{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        und gib dabei Folgendes an:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>Die URL des betroffenen Eintrags auf SchweizFans</li>
        <li>
          Den Grund deiner Meldung (Profilinhaberin/-inhaber, Urheberrecht,
          Persönlichkeitsrecht, anderes)
        </li>
        <li>
          Einen Nachweis deiner Berechtigung — etwa den Zugriff auf den
          Original-Account oder einen Rechtenachweis, sofern zutreffend
        </li>
        <li>Eine E-Mail-Adresse für Rückfragen</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Wir bestätigen den Eingang, prüfen jedes Gesuch und entfernen
        berechtigte Einträge innert 48 Stunden nach der Verifikation.
        Unvollständige Meldungen können die Bearbeitung verzögern.
      </p>
    </>
  );
}
