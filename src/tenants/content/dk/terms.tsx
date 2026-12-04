// TODO(legal): Danish adaptation — native-speaker AND legal review required
// before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Denmark — terms-of-use body (Danish). */
export function TermsBodyDk() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Om siden">
        DanmarkFans er et uafhængigt dansk katalog, der lister profiler for
        modeller, som er offentligt tilgængelige på platformen. Vi har ingen
        officiel tilknytning til platformen og hoster intet indhold for voksne
        selv.
      </ProseSection>
      <ProseSection title="2. Aldersgrænse (18+)">
        Adgang til siden er strengt forbeholdt personer over 18 år. Når du går
        ind, bekræfter du, at du er mindst 18 år.
      </ProseSection>
      <ProseSection title="3. Brug af indhold">
        Alt indhold på DanmarkFans (beskrivelser, billeder, profildata) stilles
        udelukkende til rådighed til orientering. Når du klikker på eksterne
        links, forlader du vores side og er underlagt vilkårene på den platform,
        du sendes videre til.
      </ProseSection>
      <ProseSection title="4. Indsendelse af en profil">
        Ved at sende en anmodning via formularen Tilføj profil indestår du for,
        at du har ret til at bruge de oplysninger, du angiver, og at du er
        indehaver af den anførte profil.
      </ProseSection>
      <ProseSection title="5. Ansvar">
        DanmarkFans er ikke ansvarlig for indhold, der offentliggøres på eksterne
        platforme. Vi garanterer hverken for tilgængeligheden eller for, at
        oplysningerne til enhver tid er korrekte.
      </ProseSection>
      <ProseSection title="6. Kontakt">
        Har du spørgsmål til disse vilkår, kan du bruge siden{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
    </div>
  );
}
