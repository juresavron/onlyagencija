import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroCz() {
  return (
    <>
      <p>
        {
          "OnlyFans Česko na ČeskoFans: nezávislý výběr veřejných profilů. Porovnejte účty podle kategorie, uvedeného města a ceny předplatného a aktuální nabídku ověřte na oficiálním profilu."
        }
      </p>
      <p>
        {
          "Stránky měst seskupují profily podle zaznamenané lokality. Neuvedená lokalita zůstává neurčená. Objevit se mohou i doporučené mezinárodní profily; zařazení nepotvrzuje státní příslušnost ani bydliště."
        }
      </p>
      <p>
        {
          "Ceny jsou orientační a v amerických dolarech (USD). Před předplacením ověřte oficiální účet, protože ceny a nabídky se mohou měnit. Dočasné bezplatné vyzkoušení není trvale bezplatné předplatné; doplňky mohou být placené."
        }
      </p>
      <p>
        {
          "Prohlížení katalogu je zdarma a určené osobám od 18 let. Předplatné a platby probíhají na externí platformě."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Navrhnout profil"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Jak katalog funguje"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Podmínky používání"}
        </Link>
      </p>
    </>
  );
}
