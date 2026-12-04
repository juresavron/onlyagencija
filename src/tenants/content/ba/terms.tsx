// TODO(legal): Machine-drafted Bosnian adaptation — native-speaker AND legal
// review required before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Bosnia & Herzegovina — terms-of-use body (Bosnian). */
export function TermsBodyBa() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. O stranici">
        BosnaFans je nezavisni bosanskohercegovački imenik javno dostupnih
        profila kreatorki s platforme OnlyFans. Nismo zvanično povezani s
        platformom i na vlastitim serverima ne pohranjujemo nikakav sadržaj za
        odrasle.
      </ProseSection>
      <ProseSection title="2. Punoljetnost (18+)">
        Stranica je namijenjena isključivo punoljetnim osobama. Ulaskom
        potvrđuješ da imaš najmanje 18 godina; ako taj uslov ne ispunjavaš,
        dužan si odmah napustiti stranicu.
      </ProseSection>
      <ProseSection title="3. Korištenje sadržaja">
        Svi podaci na BosnaFansu (opisi, slike, detalji profila) služe
        isključivo u informativne svrhe. Klikom na vanjski link napuštaš našu
        stranicu i od tog trenutka vrijede uslovi platforme na koju si prešao.
      </ProseSection>
      <ProseSection title="4. Prijava profila">
        Slanjem prijave putem forme „Dodaj profil“ garantuješ da si vlasnica
        profila ili osoba koju je vlasnica ovlastila te da imaš pravo
        raspolagati podacima koje navodiš.
      </ProseSection>
      <ProseSection title="5. Odgovornost">
        BosnaFans ne odgovara za sadržaj vanjskih platformi niti garantuje da
        su svi podaci u imeniku u svakom trenutku dostupni, potpuni i tačni.
      </ProseSection>
      <ProseSection title="6. Kontakt">
        Za sva pitanja o ovim uslovima korištenja obrati nam se putem stranice{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
    </div>
  );
}
