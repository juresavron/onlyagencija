// TODO(legal): Machine-drafted Serbian adaptation — native-speaker AND legal
// review required before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Serbia — terms-of-use body (Serbian, Latin script, ekavian). */
export function TermsBodyRs() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Šta je SrbijaFans">
        SrbijaFans je nezavisan imenik javno dostupnih profila kreatorki sa
        platforme OnlyFans, namenjen posetiocima iz Srbije. Sa platformom nismo
        ni na koji način zvanično povezani i na sajtu ne hostujemo nikakav
        sadržaj za odrasle.
      </ProseSection>
      <ProseSection title="2. Pristup samo za punoletne (18+)">
        Sajt je namenjen isključivo osobama starijim od 18 godina. Ulaskom na
        sajt potvrđuješ da si punoletna osoba i da ti propisi zemlje iz koje
        pristupaš dozvoljavaju pregled ovakvih sadržaja.
      </ProseSection>
      <ProseSection title="3. Informativna svrha">
        Svi podaci na sajtu (opisi, fotografije, detalji profila) objavljeni su
        isključivo u informativne svrhe i potiču iz javno dostupnih izvora. Ne
        garantujemo da su u svakom trenutku potpuni i ažurni.
      </ProseSection>
      <ProseSection title="4. Spoljni linkovi">
        Klikom na link ka profilu napuštaš naš sajt i prelaziš na spoljnu
        platformu. Od tog trenutka važe uslovi i pravila te platforme, na koje
        mi nemamo nikakav uticaj.
      </ProseSection>
      <ProseSection title="5. Prijava profila">
        Slanjem prijave preko stranice „Dodaj profil“ garantuješ da si vlasnica
        profila koji prijavljuješ, odnosno da imaš pravo da raspolažeš podacima
        koje nam dostavljaš. Zadržavamo pravo da prijavu odbijemo bez
        obrazloženja.
      </ProseSection>
      <ProseSection title="6. Odgovornost">
        SrbijaFans ne odgovara za sadržaj spoljnih platformi niti za štetu
        nastalu njihovim korišćenjem. Sajt koristiš na sopstvenu odgovornost.
      </ProseSection>
      <ProseSection title="7. Izmene uslova">
        Ove uslove možemo povremeno da izmenimo. Važeća je uvek verzija
        objavljena na ovoj stranici, pa je s vremena na vreme ponovo pročitaj.
      </ProseSection>
      <ProseSection title="8. Kontakt">
        Za sva pitanja u vezi sa uslovima korišćenja piši nam preko stranice{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
    </div>
  );
}
