import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroDe() {
  return (
    <>
      <p>
        {
          "OnlyFans Deutschland auf DeutschlandFans: ein unabhängiges Verzeichnis ausgewählter öffentlicher Creator-Profile. Vergleiche die gelisteten Accounts nach Kategorie, angegebener Stadt und Abopreis und prüfe das aktuelle Angebot direkt im offiziellen Profil."
        }
      </p>
      <p>
        {
          "Die Stadtseiten ordnen Profile nach dem gespeicherten Standort. Nicht angegebene Orte bleiben offen. Auch internationale Empfehlungen können erscheinen; ein Eintrag bestätigt weder Staatsangehörigkeit noch Wohnsitz."
        }
      </p>
      <p>
        {
          "Die angegebenen Preise dienen zur Orientierung und sind in US-Dollar (USD). Preise und Angebote können sich ändern. Eine zeitlich begrenzte Gratisprobe ist kein dauerhaft kostenloses Abo; zusätzliche Inhalte können extra kosten."
        }
      </p>
      <p>
        {
          "Das Verzeichnis ist kostenlos und für Erwachsene ab 18 Jahren bestimmt. Abos und Zahlungen erfolgen auf der externen Plattform."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Profil vorschlagen"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"So funktioniert das Verzeichnis"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Nutzungsbedingungen"}
        </Link>
      </p>
    </>
  );
}
