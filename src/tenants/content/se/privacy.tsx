// TODO(legal): Machine-drafted Swedish — native-speaker AND legal review
// required before launch (GDPR / förordning (EU) 2016/679, dataskyddslagen och
// IMY:s vägledningar). Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Sweden — privacy-policy body (Swedish). */
export function PrivacyBodySe() {
  return (
    <div className="space-y-5">
      <ProseSection title="Vår utgångspunkt">
        SverigeFans är byggd för att behöva så lite av dina uppgifter som
        möjligt. Hela katalogen går att använda utan konto, och de enda
        personuppgifter vi någonsin har är de du själv väljer att skicka in.
        Behandlingen följer dataskyddsförordningen (GDPR) och den svenska
        dataskyddslagen.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Uppgifter vi samlar in automatiskt">
        När du använder webbplatsen registrerar vi också en sidvisning. Posten
        innehåller ett slumpmässigt besökar-ID i webbläsarens local storage
        (inte en kaka), sidans adress, webbplatsen som hänvisade dig,
        webbläsarens user-agent-sträng, eventuella kampanjparametrar i länken
        och landet som vårt CDN härleder från din IP-adress. Vi använder det
        enbart för att se vilka sidor och profiler som är användbara. Det säljs
        inte och används inte för annonsprofiler.
      </ProseSection>
      <ProseSection title="Vad vi samlar in">
        När du använder formuläret{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        eller Lägg till profil tar vi emot det du skriver — vanligtvis namn
        eller alias, e-postadress och innehållet i ditt meddelande eller din
        inskickade profil. Att bläddra i katalogen kräver varken registrering
        eller personuppgifter.
      </ProseSection>
      <ProseSection title="Varför vi använder det">
        Formulärdata används uteslutande för att besvara din fråga eller för att
        granska, publicera och förvalta din post i katalogen. Vi säljer inga
        personuppgifter, använder dem inte för annonsering och lämnar inte ut
        dem till tredje part för deras egna ändamål. Rättslig grund är samtycke
        för förfrågningar och avtal för poster du själv bett om.
      </ProseSection>
      <ProseSection title="Kakor och ålderskontrollen">
        Sajten använder strikt nödvändiga kakor och lokal lagring — främst för
        att komma ihåg att du bekräftat att du är 18 år eller äldre — samt
        enkel, aggregerad besöksstatistik. Du kan när som helst radera eller
        blockera detta i webbläsarens inställningar.
      </ProseSection>
      <ProseSection title="Lagring utanför Sverige">
        Sajten levereras från global infrastruktur, så inskickade formulär kan
        lagras på servrar utanför Sverige och i vissa fall utanför EU/EES. Vi
        håller datamängden minimal just för att detta ska innebära så liten risk
        som möjligt.
      </ProseSection>
      <ProseSection title="Lagringstid">
        Förfrågningar sparas bara så länge det behövs för att hantera dem.
        Uppgifter kopplade till en publicerad post sparas så länge posten ligger
        uppe och raderas efter borttagning, om inte en rättslig skyldighet
        kräver längre lagring.
      </ProseSection>
      <ProseSection title="Dina rättigheter">
        Enligt GDPR har du rätt till registerutdrag, rättelse, radering och att
        invända mot behandlingen. Skicka din begäran via{" "}
        <Link to="/contact" className="text-primary hover:underline">
          kontaktformuläret
        </Link>
        , så svarar vi inom 30 dagar. Anser du att vi hanterat dina uppgifter
        felaktigt kan du klaga till Integritetsskyddsmyndigheten (IMY) — vi
        uppskattar möjligheten att först reda ut saken direkt.
      </ProseSection>
      <ProseSection title="Personuppgiftsansvarig">
        SverigeFans. Kontakta oss via{" "}
        <Link to="/contact" className="text-primary hover:underline">
          formuläret på sajten
        </Link>
        .
      </ProseSection>
    </div>
  );
}
