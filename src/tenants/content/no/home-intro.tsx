import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroNo() {
  return (
    <>
      <p>
        {
          "OnlyFans Norge på NorgeFans: et uavhengig utvalg av offentlige profiler. Sammenlign kontoer etter kategori, oppgitt by og abonnementspris, og se det gjeldende tilbudet på den offisielle profilen."
        }
      </p>
      <p>
        {
          "Bysider grupperer profiler etter registrert sted. Et sted som ikke er oppgitt, forblir uspesifisert. Internasjonale fremhevede profiler kan også vises; en oppføring bekrefter verken nasjonalitet eller bosted."
        }
      </p>
      <p>
        {
          "Prisene er veiledende og i amerikanske dollar (USD). Sjekk den offisielle kontoen før du abonnerer, siden priser og tilbud kan endres. En midlertidig gratis prøve er ikke et varig gratis abonnement; ekstra innhold kan koste mer."
        }
      </p>
      <p>
        {
          "Det er gratis å se katalogen, som er for voksne på minst 18 år. Abonnementer og betalinger foregår på den eksterne plattformen."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/creators"
          className="font-medium text-primary hover:underline"
        >
          {"Søk i hele katalogen"}
        </Link>
        <Link to="/free" className="font-medium text-primary hover:underline">
          {"Se gratis abonnementer og tilgjengelige prøvetilbud"}
        </Link>
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Foreslå en profil"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Slik fungerer katalogen"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Bruksvilkår"}
        </Link>
      </p>
    </>
  );
}
