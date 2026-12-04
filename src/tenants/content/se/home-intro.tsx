import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroSe() {
  return (
    <>
      <p>
        {
          "OnlyFans Sverige på SverigeFans: ett oberoende urval av offentliga profiler. Jämför konton efter kategori, angiven stad och abonnemangspris och se det aktuella erbjudandet på den officiella profilen."
        }
      </p>
      <p>
        {
          "Stadssidor grupperar profiler efter registrerad plats. En plats som inte har angetts förblir ospecificerad. Även internationella utvalda profiler kan visas; en listning bekräftar varken nationalitet eller bostadsort."
        }
      </p>
      <p>
        {
          "Priserna är vägledande och i amerikanska dollar (USD). Kontrollera det officiella kontot innan du prenumererar, eftersom priser och erbjudanden kan ändras. En tillfällig gratis provperiod är inte ett varaktigt gratis abonnemang; extra innehåll kan kosta mer."
        }
      </p>
      <p>
        {
          "Katalogen är gratis att bläddra i och avsedd för vuxna från 18 år. Abonnemang och betalningar sker på den externa plattformen."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Föreslå en profil"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Så fungerar katalogen"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Användarvillkor"}
        </Link>
      </p>
    </>
  );
}
