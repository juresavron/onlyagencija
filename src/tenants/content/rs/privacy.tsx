// TODO(legal): Machine-drafted Serbian adaptation — native-speaker AND legal
// review (Zakon o zaštiti podataka o ličnosti / GDPR) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Serbia — privacy-policy body (Serbian, Latin script, ekavian). */
export function PrivacyBodyRs() {
  return (
    <div className="space-y-5">
      <ProseSection title="Pravni okvir">
        Podatke o ličnosti obrađujemo u skladu sa Zakonom o zaštiti podataka o
        ličnosti Republike Srbije, koji je usklađen sa evropskom Opštom uredbom
        o zaštiti podataka (GDPR).
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Podaci koje prikupljamo automatski">
        Pregledanje sajta beleži i pregled stranice. Zapis sadrži nasumični
        identifikator posetioca sačuvan u lokalnom skladištu pregledača (nije
        kolačić), adresu stranice, sajt sa kog ste došli, user-agent pregledača,
        eventualne parametre kampanje u linku i državu koju naš CDN izvodi iz
        vaše IP adrese. Koristimo ih isključivo da vidimo koje su stranice i
        profili korisni. Ne prodajemo ih i ne gradimo na njima oglašivačke
        profile.
      </ProseSection>
      <ProseSection title="Koje podatke prikupljamo">
        Prikupljamo samo ono što nam dobrovoljno pošalješ preko formi „
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        “ i „Dodaj profil“: ime ili nadimak, adresu e-pošte i sadržaj poruke. Ne
        tražimo i ne čuvamo nikakve podatke o plaćanju.
      </ProseSection>
      <ProseSection title="Svrha obrade">
        Tvoje podatke koristimo isključivo da odgovorimo na poruku i da vodimo
        imenik. Ne prodajemo ih, ne iznajmljujemo i ne prosleđujemo trećim
        licima u marketinške svrhe.
      </ProseSection>
      <ProseSection title="Kolačići">
        Koristimo neophodne kolačiće (na primer za pamćenje potvrde da imaš 18+)
        i osnovnu, pseudonimizovanu statistiku posećenosti. Kolačiće u svakom
        trenutku možeš da obrišeš u podešavanjima svog pregledača.
      </ProseSection>
      <ProseSection title="Koliko dugo čuvamo podatke">
        Poruke i prijave čuvamo samo dok su potrebne za svrhu zbog koje su
        poslate, a najduže godinu dana — nakon toga ih brišemo.
      </ProseSection>
      <ProseSection title="Tvoja prava">
        Imaš pravo na pristup, ispravku i brisanje svojih podataka, kao i pravo
        prigovora na obradu. Zahtev nam pošalji preko stranice{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        . Ako smatraš da su ti prava povređena, možeš da se obratiš Povereniku
        za informacije od javnog značaja i zaštitu podataka o ličnosti.
      </ProseSection>
      <ProseSection title="Rukovalac podacima">
        SrbijaFans. Za sva pitanja o privatnosti dostupni smo preko{" "}
        <Link to="/contact" className="text-primary hover:underline">
          kontakt forme
        </Link>{" "}
        na sajtu.
      </ProseSection>
    </div>
  );
}
