// TODO(legal): Czech adaptation — native-speaker AND legal review (GDPR /
// Nařízení EU 2016/679, zákon č. 110/2019 Sb., o zpracování osobních údajů,
// dozor Úřadu pro ochranu osobních údajů) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Česko — privacy-policy body (Czech). */
export function PrivacyBodyCz() {
  return (
    <div className="space-y-5">
      <ProseSection title="Jaké údaje shromažďujeme">
        Prostřednictvím formulářů nám předáváte údaje, které nám dobrovolně
        předáte prostřednictvím formulářů „{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        “ nebo „Přidat profil“: jméno, e-mailovou adresu a obsah vaší zprávy.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Údaje, které shromažďujeme automaticky">
        Při procházení webu zaznamenáváme také zobrazení stránky. Takový záznam
        obsahuje náhodný identifikátor návštěvníka uložený v lokálním úložišti
        prohlížeče (není to cookie), adresu stránky, odkazující web, řetězec
        user-agent prohlížeče, případné kampaňové parametry v použitém odkazu a
        zemi, kterou naše CDN odvodí z vaší IP adresy. Používáme to jen k tomu,
        abychom věděli, které stránky a profily jsou užitečné. Data neprodáváme
        ani z nich nesestavujeme reklamní profily.
      </ProseSection>
      <ProseSection title="Účely zpracování">
        Vaše údaje zpracováváme výhradně za účelem vyřízení vašeho požadavku a
        pro správu katalogu, v souladu s GDPR (Nařízení EU 2016/679). Vaše údaje
        neprodáváme ani nesdílíme se třetími stranami.
      </ProseSection>
      <ProseSection title="Cookies">
        Používáme nezbytné technické cookies (například pro potvrzení věku 18+)
        a základní statistiky návštěvnosti. Kdykoli je můžete odstranit v
        nastavení svého prohlížeče.
      </ProseSection>
      <ProseSection title="Vaše práva">
        Podle GDPR máte právo na přístup ke svým údajům, na jejich opravu a
        výmaz. Svůj požadavek zašlete prostřednictvím stránky{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        . Domníváte-li se, že zpracování porušuje předpisy, můžete podat
        stížnost u Úřadu pro ochranu osobních údajů (ÚOOÚ).
      </ProseSection>
      <ProseSection title="Správce údajů">
        ČeskoFans. Kontakt prostřednictvím{" "}
        <Link to="/contact" className="text-primary hover:underline">
          formuláře na webu
        </Link>
        .
      </ProseSection>
      {/* RETENTION-SECTION — GDPR Art. 13(2)(a) wants the storage period
          or the criteria for it, and this pack shipped without one while
          fifteen siblings had it. The page-view window is stated explicitly:
          it is the larger dataset and no pack gave it a bound. */}
      <ProseSection title="Jak dlouho údaje uchováváme">
        Dotazy uchováváme jen po dobu nezbytnou k jejich vyřízení. Údaje spojené
        se zveřejněným profilem uchováváme, dokud je profil online, a po
        odstranění je mažeme. Záznamy o zobrazení stránek uchováváme nejvýše 24
        měsíců a poté je mažeme.
      </ProseSection>
    </div>
  );
}
