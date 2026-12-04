// TODO(legal): Machine-drafted Croatian adaptation — native-speaker AND legal
// review required before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Croatia — terms-of-use body (Croatian). */
export function TermsBodyHr() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. O stranici">
        HrvatskaFans je neovisni hrvatski imenik javno dostupnih profila
        kreatorica s platforme. S platformom nismo ni na koji način službeno
        povezani i ne pohranjujemo nikakav sadržaj za odrasle.
      </ProseSection>
      <ProseSection title="2. Punoljetnost (18+)">
        Stranica je namijenjena isključivo punoljetnim osobama. Ulaskom
        potvrđuješ da imaš najmanje 18 godina; ako to nije slučaj, dužan si
        odmah napustiti stranicu.
      </ProseSection>
      <ProseSection title="3. Korištenje sadržaja">
        Opisi, fotografije i podaci o profilima objavljeni na HrvatskaFansu služe
        isključivo u informativne svrhe. Klikom na vanjsku poveznicu napuštaš
        našu stranicu i od tog trenutka vrijede uvjeti platforme na koju si
        preusmjeren.
      </ProseSection>
      <ProseSection title="4. Prijava profila">
        Slanjem obrasca »Dodaj profil« jamčiš da si vlasnica profila koji
        prijavljuješ, odnosno da imaš pravo raspolagati podacima i fotografijama
        koje nam dostavljaš.
      </ProseSection>
      <ProseSection title="5. Odgovornost">
        HrvatskaFans ne odgovara za sadržaj vanjskih platformi ni za točnost
        podataka koje kreatorice objavljuju o sebi. Ne jamčimo neprekidnu
        dostupnost stranice niti ažurnost svakog pojedinog profila u svakom
        trenutku.
      </ProseSection>
      <ProseSection title="6. Kontakt">
        Za sva pitanja o ovim uvjetima korištenja javi nam se putem stranice{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
    </div>
  );
}
