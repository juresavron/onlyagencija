// TODO(legal): Danish adaptation — native-speaker AND legal review (GDPR /
// Forordning (EU) 2016/679, databeskyttelsesloven, Datatilsynets vejledninger)
// required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Denmark — privacy-policy body (Danish). */
export function PrivacyBodyDk() {
  return (
    <div className="space-y-5">
      <ProseSection title="Hvilke data vi indsamler">
        Via formularerne giver du os selv de data, du sender til os, «{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        » eller « Tilføj profil »: navn, e-mailadresse og indholdet af din
        besked.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Data vi indsamler automatisk">
        Når du bruger siden, registrerer vi også en sidevisning. Registreringen
        indeholder et tilfældigt besøgs-id gemt i browserens local storage (ikke
        en cookie), sidens adresse, det site der henviste dig, browserens
        user-agent-streng, eventuelle kampagneparametre i linket og det land,
        vores CDN udleder af din IP-adresse. Vi bruger det udelukkende til at
        se, hvilke sider og profiler folk har gavn af. Det sælges ikke og bruges
        ikke til annonceprofiler.
      </ProseSection>
      <ProseSection title="Formål med behandlingen">
        Vi behandler kun dine data for at besvare din henvendelse og for at
        drive kataloget, i overensstemmelse med GDPR (Forordning (EU) 2016/679).
        Vi hverken sælger eller deler dine data med tredjeparter.
      </ProseSection>
      <ProseSection title="Cookies">
        Vi bruger nødvendige tekniske cookies (for eksempel til bekræftelse af
        alder 18+) og grundlæggende trafikstatistik. Du kan når som helst slette
        dem via indstillingerne i din browser.
      </ProseSection>
      <ProseSection title="Dine rettigheder">
        I henhold til GDPR har du ret til indsigt i dine data, til berigtigelse
        og til sletning. Send din anmodning via siden{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        . Mener du, at behandlingen strider mod reglerne, kan du indgive en
        klage til Datatilsynet.
      </ProseSection>
      <ProseSection title="Dataansvarlig">
        DanmarkFans. Kontakt via{" "}
        <Link to="/contact" className="text-primary hover:underline">
          sidens formular
        </Link>
        .
      </ProseSection>
      {/* RETENTION-SECTION — GDPR Art. 13(2)(a) wants the storage period
          or the criteria for it, and this pack shipped without one while
          fifteen siblings had it. The page-view window is stated explicitly:
          it is the larger dataset and no pack gave it a bound. */}
      <ProseSection title="Hvor længe vi opbevarer data">
        Henvendelser opbevares kun, så længe det er nødvendigt for at behandle
        dem. Data knyttet til en offentliggjort profil opbevares, så længe
        profilen ligger online, og slettes efter fjernelse. Registreringer af
        sidevisninger opbevares i højst 24 måneder og slettes derefter.
      </ProseSection>
    </div>
  );
}
