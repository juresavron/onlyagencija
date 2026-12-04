// TODO(legal): Machine-drafted Serbian adaptation — native-speaker AND legal
// review required before launch (DMCA / copyright takedown wording).
import { Link } from "@tanstack/react-router";

/** Serbia — DMCA / content-report body (Serbian, Latin script, ekavian). */
export function DmcaBodyRs() {
  return (
    <>
      <p className="text-muted-foreground">
        SrbijaFans je imenik — na sajtu ne hostujemo sadržaj za odrasle, a sve
        fotografije i opisi potiču iz javno dostupnih izvora. Ako želiš da tvoj
        profil bude uklonjen, ili prijavljuješ povredu autorskih prava, javi nam
        se preko stranice{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        i u poruci navedi:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>URL profila na SrbijaFans sajtu</li>
        <li>osnov prijave (vlasnica profila, autorska prava, drugo)</li>
        <li>dokaz o identitetu ili vlasništvu, ako je primenljiv</li>
        <li>adresu e-pošte na koju možemo da ti odgovorimo</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Svaku prijavu proveravamo, a profil uklanjamo najkasnije 48 sati od
        potvrde zahteva.
      </p>
    </>
  );
}
