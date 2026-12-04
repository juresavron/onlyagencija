// TODO(legal): Czech adaptation — native-speaker AND legal review required
// before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Česko — terms-of-use body (Czech). */
export function TermsBodyCz() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. O webu">
        ČeskoFans je nezávislý český katalog, který katalogizuje profily modelek
        veřejně dostupné na platformě. Nemáme žádné oficiální propojení s
        platformou a nehostujeme žádný obsah pro dospělé.
      </ProseSection>
      <ProseSection title="2. Minimální věk (18+)">
        Přístup na web je striktně vyhrazen dospělým osobám (18+). Vstupem
        potvrzujete, že je vám alespoň 18 let.
      </ProseSection>
      <ProseSection title="3. Používání obsahu">
        Veškerý obsah na ČeskoFans (popisy, obrázky, údaje profilů) je poskytován
        čistě pro informační účely. Kliknutím na externí odkazy opouštíte náš web
        a vztahují se na vás podmínky cílové platformy.
      </ProseSection>
      <ProseSection title="4. Odeslání profilu">
        Odesláním žádosti prostřednictvím formuláře „Přidat profil“ zaručujete,
        že máte právo použít údaje, které uvádíte, a že jste držitelkou
        uvedeného profilu.
      </ProseSection>
      <ProseSection title="5. Odpovědnost">
        ČeskoFans nenese odpovědnost za obsah zveřejněný na externích
        platformách. Nezaručujeme dostupnost ani správnost údajů v každém
        okamžiku.
      </ProseSection>
      <ProseSection title="6. Kontakt">
        S jakýmkoli dotazem k těmto podmínkám se obraťte na stránku{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
    </div>
  );
}
