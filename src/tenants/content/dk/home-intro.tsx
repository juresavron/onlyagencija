import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroDk() {
  return (
    <>
      <p>
        {
          "OnlyFans Danmark på DanmarkFans: et uafhængigt udvalg af offentlige profiler. Sammenlign konti efter kategori, angivet by og abonnementspris, og se det aktuelle tilbud på den officielle profil."
        }
      </p>
      <p>
        {
          "Bysider grupperer profiler efter deres registrerede placering. En placering, der ikke er oplyst, forbliver uspecificeret. Internationale fremhævede profiler kan også vises; en opføring bekræfter hverken nationalitet eller bopæl."
        }
      </p>
      <p>
        {
          "Priserne er vejledende og i amerikanske dollar (USD). Tjek den officielle konto før abonnement, da priser og tilbud kan ændre sig. En midlertidig gratis prøve er ikke et varigt gratis abonnement; ekstra indhold kan koste mere."
        }
      </p>
      <p>
        {
          "Det er gratis at se kataloget, som er for voksne på mindst 18 år. Abonnementer og betalinger foregår på den eksterne platform."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Foreslå en profil"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Sådan fungerer kataloget"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Brugsvilkår"}
        </Link>
      </p>
    </>
  );
}
