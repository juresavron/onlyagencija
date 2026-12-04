import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroHr() {
  return (
    <>
      <p>
        {
          "OnlyFans Hrvatska na stranici HrvatskaFans: neovisan izbor javno dostupnih profila. Usporedi račune po kategoriji, navedenom gradu i cijeni pretplate, a aktualnu ponudu provjeri na službenom profilu."
        }
      </p>
      <p>
        {
          "Gradske stranice grupiraju profile prema zabilježenoj lokaciji. Nenavedena lokacija ostaje neodređena. U imeniku se mogu pojaviti i izdvojeni međunarodni profili; uvrštenje ne potvrđuje državljanstvo ni prebivalište."
        }
      </p>
      <p>
        {
          "Cijene su informativne i prikazane u američkim dolarima (USD). Prije pretplate provjeri službeni račun jer se cijene i ponude mogu promijeniti. Privremena besplatna proba razlikuje se od trajno besplatne pretplate; dodatni sadržaj može se naplaćivati."
        }
      </p>
      <p>
        {
          "Pregledavanje imenika je besplatno i namijenjeno osobama od najmanje 18 godina. Pretplate i plaćanja odvijaju se na vanjskoj platformi."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Predloži profil"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Kako imenik funkcionira"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Uvjeti korištenja"}
        </Link>
      </p>
    </>
  );
}
