// TODO(legal): Machine-drafted Croatian adaptation — native-speaker AND legal
// review required before launch (DMCA / EU copyright takedown wording).
import { Link } from "@tanstack/react-router";

/** Croatia — DMCA / content-report body (Croatian). */
export function DmcaBodyHr() {
  return (
    <>
      <p className="text-muted-foreground">
        HrvatskaFans je imenik i ne pohranjuje sadržaj za odrasle — sve
        fotografije i opisi upućuju na javno dostupne izvore. Ako si vlasnica
        profila i želiš da ga uklonimo, ili želiš prijaviti povredu autorskih
        prava, pošalji nam poruku putem stranice{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        i u njoj navedi:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>URL profila na HrvatskaFansu na koji se prijava odnosi</li>
        <li>
          razlog prijave (vlasništvo nad profilom, autorska prava, ostalo)
        </li>
        <li>dokaz vlasništva ili identiteta, ako je primjenjivo</li>
        <li>adresu e-pošte na koju ti možemo odgovoriti</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Svaku prijavu obrađujemo, a sporni profil uklanjamo najkasnije 48 sati
        nakon potvrde zahtjeva.
      </p>
    </>
  );
}
