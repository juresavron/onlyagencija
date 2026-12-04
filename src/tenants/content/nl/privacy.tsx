// TODO(legal): Dutch adaptation — legal review (GDPR / AVG, Uitvoeringswet
// AVG, richtlijnen van de Autoriteit Persoonsgegevens) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Netherlands — privacy-policy body (Dutch). */
export function PrivacyBodyNl() {
  return (
    <div className="space-y-5">
      <ProseSection title="Welke gegevens we verzamelen">
        Via de formulieren geef je ons de gegevens die je vrijwillig aan ons
        doorgeeft via de formulieren «
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>
        » of «Profiel toevoegen»: naam, e-mailadres en de inhoud van je bericht.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Gegevens die we automatisch verzamelen">
        Bij het bezoeken van de site leggen we ook een paginaweergave vast.
        Daarin staan een willekeurige bezoekers-ID in de local storage van je
        browser (geen cookie), het adres van de pagina, de site die je
        doorverwees, de user-agent van je browser, eventuele campagneparameters
        in de gebruikte link en het land dat onze CDN afleidt uit je IP-adres.
        We gebruiken dit alleen om te zien welke pagina's en profielen nuttig
        zijn. Het wordt niet verkocht en niet gebruikt voor
        advertentieprofielen.
      </ProseSection>
      <ProseSection title="Doel van de verwerking">
        We verwerken je gegevens uitsluitend om op je verzoek te reageren en om
        de directory te beheren, in overeenstemming met de AVG (Verordening (EU)
        2016/679). We verkopen je gegevens niet en delen ze niet met derden.
      </ProseSection>
      <ProseSection title="Cookies">
        We gebruiken noodzakelijke technische cookies (bijvoorbeeld voor de
        leeftijdsbevestiging 18+) en essentiële verkeersstatistieken. Je kunt ze
        op elk moment verwijderen via de instellingen van je browser.
      </ProseSection>
      <ProseSection title="Je rechten">
        Op grond van de AVG heb je het recht om je gegevens in te zien, te laten
        corrigeren en te laten verwijderen. Stuur je verzoek via de pagina{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>
        . Als je vindt dat de verwerking in strijd is met de wet, kun je een
        klacht indienen bij de Autoriteit Persoonsgegevens.
      </ProseSection>
      <ProseSection title="Verwerkingsverantwoordelijke">
        NederlandFans. Contact via het{" "}
        <Link to="/contact" className="text-primary hover:underline">
          formulier op de site
        </Link>
        .
      </ProseSection>
      {/* RETENTION-SECTION — GDPR Art. 13(2)(a) wants the storage period
          or the criteria for it, and this pack shipped without one while
          fifteen siblings had it. The page-view window is stated explicitly:
          it is the larger dataset and no pack gave it a bound. */}
      <ProseSection title="Hoe lang we gegevens bewaren">
        Verzoeken bewaren we alleen zolang dat nodig is om ze af te handelen.
        Gegevens bij een gepubliceerd profiel bewaren we zolang het profiel
        online staat; na verwijdering wissen we ze. Registraties van
        paginaweergaven bewaren we maximaal 24 maanden en wissen we daarna.
      </ProseSection>
    </div>
  );
}
