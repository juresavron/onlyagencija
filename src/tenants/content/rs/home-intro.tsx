import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroRs() {
  return (
    <>
      <p>
        {
          "OnlyFans Srbija na sajtu SrbijaFans: nezavisan izbor javno dostupnih profila. Uporedi naloge po kategoriji, navedenom gradu i ceni pretplate, a aktuelnu ponudu proveri na zvaničnom profilu."
        }
      </p>
      <p>
        {
          "Gradske stranice grupišu profile prema zabeleženoj lokaciji. Nenavedena lokacija ostaje neodređena. U imeniku se mogu pojaviti i izdvojeni međunarodni profili; uvrštavanje ne potvrđuje državljanstvo ni prebivalište."
        }
      </p>
      <p>
        {
          "Cene su informativne i prikazane u američkim dolarima (USD). Pre pretplate proveri zvanični nalog jer se cene i ponude mogu promeniti. Privremena besplatna proba razlikuje se od trajno besplatne pretplate; dodatni sadržaj može da se naplaćuje."
        }
      </p>
      <p>
        {
          "Pregledanje imenika je besplatno i namenjeno osobama od najmanje 18 godina. Pretplate i plaćanja odvijaju se na spoljnoj platformi."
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
          {"Kako imenik funkcioniše"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Uslovi korišćenja"}
        </Link>
      </p>
    </>
  );
}
