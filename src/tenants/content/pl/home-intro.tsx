import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroPl() {
  return (
    <>
      <p>
        {
          "OnlyFans Polska w PolskaFans: niezależny katalog wybranych publicznych profili. Porównaj konta według kategorii, podanego miasta i ceny, a aktualną ofertę sprawdź na oficjalnym profilu."
        }
      </p>
      <p>
        {
          "Strony miast grupują profile według zapisanej lokalizacji. Nieujawniona lokalizacja pozostaje nieokreślona. W katalogu mogą pojawiać się również wyróżnione profile zagraniczne; wpis nie potwierdza obywatelstwa ani miejsca zamieszkania."
        }
      </p>
      <p>
        {
          "Ceny są orientacyjne i podane w dolarach amerykańskich (USD). Przed subskrypcją sprawdź oficjalne konto, bo ceny i oferty mogą się zmienić. Czasowy bezpłatny okres próbny to nie stała darmowa subskrypcja; dodatki mogą być płatne."
        }
      </p>
      <p>
        {
          "Przeglądanie katalogu jest darmowe i przeznaczone dla osób od 18 lat. Subskrypcje i płatności odbywają się na zewnętrznej platformie."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Zaproponuj profil"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Jak działa katalog"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Warunki korzystania"}
        </Link>
      </p>
    </>
  );
}
