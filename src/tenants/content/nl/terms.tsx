// TODO(legal): Dutch adaptation — legal review required before launch. Not
// legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Netherlands — terms-of-use body (Dutch). */
export function TermsBodyNl() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. De site">
        NederlandFans is een onafhankelijke Nederlandse directory die openbaar
        beschikbare profielen van modellen op het platform verzamelt. We hebben
        geen enkele officiële band met het platform en hosten geen enkele vorm
        van content voor volwassenen.
      </ProseSection>
      <ProseSection title="2. Minimumleeftijd (18+)">
        De toegang tot de site is uitsluitend voorbehouden aan volwassenen
        (18+). Door binnen te komen bevestig je dat je minstens 18 jaar oud
        bent.
      </ProseSection>
      <ProseSection title="3. Gebruik van de content">
        Alle content op NederlandFans (beschrijvingen, afbeeldingen,
        profielgegevens) wordt uitsluitend ter informatie aangeboden. Als je op
        externe links klikt, verlaat je onze site en gelden de voorwaarden van
        het platform van bestemming.
      </ProseSection>
      <ProseSection title="4. Aanmelding van een profiel">
        Door een aanvraag te versturen via het formulier «Profiel toevoegen»
        garandeer je dat je het recht hebt om de opgegeven gegevens te gebruiken
        en dat je de eigenaar bent van het vermelde profiel.
      </ProseSection>
      <ProseSection title="5. Aansprakelijkheid">
        NederlandFans is niet verantwoordelijk voor content die op externe
        platforms wordt gepubliceerd. We garanderen niet dat de informatie op
        elk moment beschikbaar of juist is.
      </ProseSection>
      <ProseSection title="6. Contact">
        Voor vragen over deze voorwaarden kun je de pagina{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        gebruiken.
      </ProseSection>
    </div>
  );
}
