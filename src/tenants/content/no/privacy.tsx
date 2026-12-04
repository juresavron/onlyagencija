// TODO(legal): Machine-drafted Bokmål — native-speaker AND legal review
// required before launch (GDPR / forordning (EU) 2016/679 as incorporated by
// personopplysningsloven, and Datatilsynets veiledninger). Not legal advice in
// its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Norway — privacy-policy body (Norwegian Bokmål). */
export function PrivacyBodyNo() {
  return (
    <div className="space-y-5">
      <ProseSection title="Utgangspunktet vårt">
        NorgeFans er bygget for å trenge så lite av dine data som mulig. Hele
        katalogen kan brukes uten konto, og de eneste personopplysningene vi
        sitter på, er dem du selv velger å sende oss. Behandlingen følger
        personvernforordningen (GDPR), slik den gjelder i Norge gjennom
        personopplysningsloven.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Data vi samler inn automatisk">
        Når du bruker nettstedet, registrerer vi også en sidevisning.
        Oppføringen inneholder en tilfeldig besøks-ID lagret i nettleserens
        local storage (ikke en informasjonskapsel), adressen til siden,
        nettstedet som henviste deg, nettleserens user-agent-streng, eventuelle
        kampanjeparametere i lenken og landet vårt CDN utleder av IP-adressen
        din. Vi bruker det bare til å se hvilke sider og profiler folk har nytte
        av. Det selges ikke og brukes ikke til annonseprofiler.
      </ProseSection>
      <ProseSection title="Hva vi samler inn">
        Når du bruker skjemaet{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        eller Legg til profil, mottar vi det du skriver inn — vanligvis navn
        eller alias, e-postadresse og innholdet i meldingen eller innsendingen.
        Å bla i katalogen krever verken registrering eller personopplysninger.
      </ProseSection>
      <ProseSection title="Hvorfor vi bruker det">
        Skjemadata brukes utelukkende til å besvare henvendelsen din eller til å
        vurdere, publisere og forvalte oppføringen din. Vi selger ikke
        personopplysninger, bruker dem ikke til annonsering og deler dem ikke
        med tredjeparter for deres egne formål. Behandlingsgrunnlaget er
        samtykket ditt for henvendelser, og avtale for oppføringer du selv har
        bedt om.
      </ProseSection>
      <ProseSection title="Informasjonskapsler og aldersporten">
        Nettstedet bruker strengt nødvendige informasjonskapsler og lokal
        lagring — først og fremst for å huske at du har bekreftet at du er 18 år
        eller eldre — i tillegg til enkel, aggregert besøksstatistikk. Du kan
        når som helst slette eller blokkere dette i nettleserinnstillingene.
      </ProseSection>
      <ProseSection title="Lagring utenfor Norge">
        Nettstedet leveres fra global infrastruktur, så innsendte skjemaer kan
        bli lagret på servere utenfor Norge, i noen tilfeller utenfor EØS. Vi
        holder datamengden minimal nettopp for at dette skal innebære minst
        mulig risiko.
      </ProseSection>
      <ProseSection title="Lagringstid">
        Henvendelser oppbevares bare så lenge det er nødvendig for å behandle
        dem. Data knyttet til en publisert oppføring beholdes så lenge
        oppføringen står, og slettes etter fjerning, med mindre en rettslig
        plikt krever lengre lagring.
      </ProseSection>
      <ProseSection title="Rettighetene dine">
        Etter GDPR har du rett til innsyn i opplysningene vi har om deg, til
        retting, til sletting og til å protestere mot behandlingen. Send
        forespørselen via{" "}
        <Link to="/contact" className="text-primary hover:underline">
          kontaktskjemaet
        </Link>
        , så svarer vi innen 30 dager. Mener du at vi har behandlet
        opplysningene dine feil, kan du klage til Datatilsynet — vi setter pris
        på muligheten til å rette opp i saken direkte først.
      </ProseSection>
      <ProseSection title="Behandlingsansvarlig">
        NorgeFans. Kontakt oss via{" "}
        <Link to="/contact" className="text-primary hover:underline">
          skjemaet på siden
        </Link>
        .
      </ProseSection>
    </div>
  );
}
