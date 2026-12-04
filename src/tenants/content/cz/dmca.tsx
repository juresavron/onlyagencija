// TODO(legal): Czech adaptation — native-speaker AND legal review required
// before launch (DMCA / EU copyright takedown wording, autorský zákon č.
// 121/2000 Sb.).
import { Link } from "@tanstack/react-router";

/** Česko — DMCA / content-report body (Czech). */
export function DmcaBodyCz() {
  return (
    <>
      <p className="text-muted-foreground">
        ČeskoFans je katalog a nehostuje žádný obsah pro dospělé. Všechny
        fotografie a popisy odkazují na veřejně dostupné informace. Chcete-li
        nechat odstranit svůj profil nebo nahlásit porušení autorských práv,
        použijte formulář na stránce{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        a ve své zprávě uveďte:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>URL adresu profilu na ČeskoFans</li>
        <li>Důvod (držitelka profilu, autorská práva, jiné)</li>
        <li>Doklad o vlastnictví nebo totožnosti (je-li relevantní)</li>
        <li>Vaši kontaktní e-mailovou adresu</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Profily jsou po ověření požadavku odstraněny do 48 hodin.
      </p>
    </>
  );
}
