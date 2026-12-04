// TODO(legal): Machine-drafted Croatian adaptation — native-speaker AND legal
// review (GDPR / Zakon o provedbi Opće uredbe o zaštiti podataka, NN 42/2018)
// required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Croatia — privacy-policy body (Croatian). */
export function PrivacyBodyHr() {
  return (
    <div className="space-y-5">
      <ProseSection title="Koje podatke prikupljamo">
        Prikupljamo samo ono što nam sam pošalješ putem obrazaca »
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        « i »Dodaj profil«: ime ili nadimak, adresu e-pošte i sadržaj poruke.
        Profile u imeniku sastavljamo od javno dostupnih podataka.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Podaci koje prikupljamo automatski">
        Pregledavanje stranice bilježi i pregled stranice. Zapis sadrži
        nasumični identifikator posjetitelja pohranjen u lokalnoj pohrani
        preglednika (nije kolačić), adresu stranice, stranicu s koje ste došli,
        user-agent preglednika, eventualne parametre kampanje u poveznici i
        državu koju naš CDN izvodi iz vaše IP adrese. Koristimo ih isključivo da
        vidimo koje su stranice i profili korisni. Ne prodajemo ih i ne gradimo
        na njima oglašivačke profile.
      </ProseSection>
      <ProseSection title="Svrha i pravna osnova obrade">
        Tvoje podatke obrađujemo isključivo radi odgovora na upit i vođenja
        imenika, u skladu s Općom uredbom o zaštiti podataka (GDPR). Podatke ne
        prodajemo, ne iznajmljujemo i ne dijelimo s trećim stranama u
        marketinške svrhe.
      </ProseSection>
      <ProseSection title="Kolačići">
        Koristimo nužne kolačiće (primjerice za pamćenje potvrde punoljetnosti
        18+) i osnovnu, pseudonimiziranu statistiku posjećenosti. Kolačiće u
        svakom trenutku možeš obrisati u postavkama svog preglednika.
      </ProseSection>
      <ProseSection title="Koliko dugo čuvamo podatke">
        Poruke poslane putem obrazaca čuvamo onoliko dugo koliko je potrebno za
        rješavanje upita, a najdulje dvanaest mjeseci, nakon čega ih brišemo.
      </ProseSection>
      <ProseSection title="Tvoja prava">
        Prema GDPR-u imaš pravo na pristup, ispravak, brisanje i prenosivost
        svojih podataka te pravo na prigovor. Zahtjev pošalji putem stranice{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        . Ako smatraš da tvoje podatke obrađujemo nezakonito, pritužbu možeš
        podnijeti Agenciji za zaštitu osobnih podataka (AZOP).
      </ProseSection>
      <ProseSection title="Voditelj obrade">
        HrvatskaFans. Za sve upite o zaštiti podataka dostupni smo putem{" "}
        <Link to="/contact" className="text-primary hover:underline">
          kontakt-obrasca
        </Link>{" "}
        na stranici.
      </ProseSection>
    </div>
  );
}
