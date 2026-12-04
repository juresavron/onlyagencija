// TODO(legal): Machine-drafted Bosnian adaptation — native-speaker AND legal
// review required before launch (DMCA / autorskopravni zahtjevi za
// uklanjanje sadržaja).
import { Link } from "@tanstack/react-router";

/** Bosnia & Herzegovina — DMCA / content-report body (Bosnian). */
export function DmcaBodyBa() {
  return (
    <>
      <p className="text-muted-foreground">
        BosnaFans je imenik i ne pohranjuje sadržaj za odrasle — sve slike i
        opisi upućuju na javno dostupne podatke. Ako želiš da tvoj profil bude
        uklonjen ili prijavljuješ povredu autorskih prava, popuni formu na
        stranici{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        i u poruci navedi:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>URL profila na BosnaFansu</li>
        <li>osnov prijave (vlasništvo nad profilom, autorska prava, drugo)</li>
        <li>dokaz vlasništva ili identiteta (ako je primjenjivo)</li>
        <li>e-mail adresu za odgovor</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Profil uklanjamo u roku od 48 sati od potvrde zahtjeva.
      </p>
    </>
  );
}
