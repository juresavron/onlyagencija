// TODO(legal): Machine-drafted Bosnian adaptation — native-speaker AND legal
// review (Zakon o zaštiti ličnih podataka BiH) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Bosnia & Herzegovina — privacy-policy body (Bosnian). */
export function PrivacyBodyBa() {
  return (
    <div className="space-y-5">
      <ProseSection title="Koje lične podatke prikupljamo">
        Prikupljamo samo podatke koje nam sam pošalješ putem forme „
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        “ ili „Dodaj profil“ — ime, e-mail adresu i sadržaj poruke. Osim toga
        bilježimo posjete stranicama, kako je opisano niže.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Podaci koje prikupljamo automatski">
        Pregledanje stranice bilježi i pregled stranice. Zapis sadrži nasumični
        identifikator posjetioca pohranjen u lokalnoj pohrani preglednika (nije
        kolačić), adresu stranice, stranicu s koje ste došli, user-agent
        preglednika, eventualne parametre kampanje u linku i državu koju naš CDN
        izvodi iz vaše IP adrese. Koristimo ih isključivo da vidimo koje su
        stranice i profili korisni. Ne prodajemo ih i ne gradimo na njima
        oglašivačke profile.
      </ProseSection>
      <ProseSection title="Svrha obrade">
        Tvoje podatke koristimo isključivo da odgovorimo na tvoj upit i da
        imenik održavamo urednim. Podatke ne prodajemo, ne iznajmljujemo niti
        dijelimo s trećim stranama.
      </ProseSection>
      <ProseSection title="Kolačići">
        Koristimo samo neophodne kolačiće (npr. za pamćenje potvrde
        punoljetnosti 18+) i osnovnu, pseudonimiziranu statistiku posjeta.
        Kolačiće u svakom trenutku možeš obrisati u postavkama svog preglednika.
      </ProseSection>
      <ProseSection title="Tvoja prava">
        U skladu sa Zakonom o zaštiti ličnih podataka Bosne i Hercegovine imaš
        pravo na pristup svojim podacima, njihovu ispravku i brisanje, kao i
        pravo obratiti se Agenciji za zaštitu ličnih podataka u BiH. Zahtjev nam
        pošalji putem stranice{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
      <ProseSection title="Kontrolor podataka">
        BosnaFans. Za sva pitanja o obradi ličnih podataka dostupni smo putem{" "}
        <Link to="/contact" className="text-primary hover:underline">
          kontakt-forme
        </Link>{" "}
        na stranici.
      </ProseSection>
      {/* RETENTION-SECTION — GDPR Art. 13(2)(a) wants the storage period
          or the criteria for it, and this pack shipped without one while
          fifteen siblings had it. The page-view window is stated explicitly:
          it is the larger dataset and no pack gave it a bound. */}
      <ProseSection title="Koliko dugo čuvamo podatke">
        Upiti se čuvaju samo onoliko dugo koliko je potrebno da se obrade.
        Podaci vezani za objavljen profil čuvaju se dok je profil na sajtu i
        brišu se nakon uklanjanja. Zapisi o posjetama stranicama čuvaju se
        najviše 24 mjeseca, a zatim se brišu.
      </ProseSection>
    </div>
  );
}
