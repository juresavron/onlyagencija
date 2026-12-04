// TODO(legal): Machine-drafted Bokmål — native-speaker AND Norwegian-qualified
// legal review required before launch (markedsføringsloven, avtaleloven,
// åndsverkloven). Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Norway — terms-of-use body (Norwegian Bokmål). */
export function TermsBodyNo() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Hva NorgeFans er">
        NorgeFans er en uavhengig norsk katalog over offentlig tilgjengelige
        OnlyFans-profiler med tilknytning til Norge. Vi driver ingen
        abonnementstjeneste, behandler ingen betalinger og hoster ikke innhold
        for voksne. Vi har ingen tilknytning til plattformen vi lenker til,
        eller til selskapet bak den, Fenix International Limited.
      </ProseSection>
      <ProseSection title="2. Aldersgrense (18+)">
        Nettstedet er utelukkende beregnet på personer som har fylt 18 år. Ved å
        gå inn bekrefter du at du har nådd denne alderen, og at det er lovlig
        for deg å se slikt materiale der du befinner deg. Er du under 18, må du
        forlate siden.
      </ProseSection>
      <ProseSection title="3. Oppføringene og hvor nøyaktige de er">
        Opplysningene i katalogen — beskrivelser, kategorier og prisindikasjoner
        — er hentet fra offentlig tilgjengelige kilder og fra modellenes egne
        innsendinger. Priser og tilgjengelighet endres uten varsel på
        plattformen, så modellens offisielle konto er alltid den autoritative
        kilden. Vi retter eller fjerner utdaterte oppføringer når vi blir
        oppmerksomme på dem, men garanterer ikke at en oppføring til enhver tid
        er fullstendig eller oppdatert.
      </ProseSection>
      <ProseSection title="4. Innsending av profil">
        Ved å sende inn en profil via skjemaet Legg til profil innestår du for
        at profilen er din (eller at du har fullmakt fra innehaveren), at du er
        18 år eller eldre, og at du har alle nødvendige rettigheter til
        materialet du oppgir. Vi kan redigere en innsending språklig, avslå den
        eller fjerne en publisert oppføring etter eget skjønn.
      </ProseSection>
      <ProseSection title="5. Akseptabel bruk">
        Du kan ikke skrape, kopiere eller republisere katalogen i sin helhet,
        ikke hente den ut med automatiserte verktøy, og ikke bruke opplysninger
        herfra til å trakassere, forfølge, utgi deg for eller villede noen.
      </ProseSection>
      <ProseSection title="6. Eksterne lenker">
        Oppføringene lenker til tredjeparts nettsteder. Følger du en slik lenke,
        forlater du NorgeFans, og bruken din av målsiden reguleres i sin helhet
        av det nettstedets egne vilkår, priser og retningslinjer, som vi ikke
        har kontroll over.
      </ProseSection>
      <ProseSection title="7. Immaterielle rettigheter">
        Katalogens egen tekst, utforming og sammenstilling tilhører NorgeFans.
        Modellnavn, bilder og varemerker tilhører sine respektive eiere og
        gjengis her utelukkende for identifikasjon.
      </ProseSection>
      <ProseSection title="8. Ansvar">
        NorgeFans tilbys gratis og «som det er». Så langt norsk rett tillater
        det, fraskriver vi oss ansvar for tap som følger av bruken av
        nettstedet, av at du har basert deg på opplysninger i en oppføring,
        eller av innhold på tredjeparts nettsteder. Ingenting i disse vilkårene
        begrenser rettigheter som ikke lovlig kan fraskrives, herunder
        ufravikelige forbrukerrettigheter.
      </ProseSection>
      <ProseSection title="9. Lovvalg og verneting">
        Disse vilkårene reguleres av norsk rett, og Oslo tingrett vedtas som
        verneting for eventuelle tvister.
      </ProseSection>
      <ProseSection title="10. Endringer og kontakt">
        Vi kan oppdatere vilkårene fra tid til annen; versjonen som er publisert
        på denne siden, gjelder fra det øyeblikket den vises. Spørsmål er
        velkomne via siden{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
    </div>
  );
}
