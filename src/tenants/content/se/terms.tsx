// TODO(legal): Machine-drafted Swedish — native-speaker AND Swedish-qualified
// legal review required before launch (marknadsföringslagen, avtalslagen,
// upphovsrättslagen). Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Sweden — terms-of-use body (Swedish). */
export function TermsBodySe() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Vad SverigeFans är">
        SverigeFans är en oberoende svensk katalog över offentligt tillgängliga
        OnlyFans-profiler med anknytning till Sverige. Vi driver ingen
        prenumerationstjänst, hanterar inga betalningar och lagrar inget
        vuxeninnehåll. Vi har ingen koppling till plattformen vi länkar till,
        eller till bolaget bakom den, Fenix International Limited.
      </ProseSection>
      <ProseSection title="2. Åldersgräns (18+)">
        Webbplatsen vänder sig uteslutande till personer som fyllt 18 år. Genom
        att gå in bekräftar du att du uppnått denna ålder och att det är
        lagligt för dig att ta del av sådant material där du befinner dig. Är du
        under 18 måste du lämna sajten.
      </ProseSection>
      <ProseSection title="3. Posterna och deras riktighet">
        Uppgifterna i katalogen — beskrivningar, kategorier och prisindikationer
        — är hämtade från offentligt tillgängliga källor och från modellernas
        egna inskickade uppgifter. Priser och tillgänglighet ändras utan
        förvarning på plattformen, så modellens officiella konto är alltid den
        avgörande källan. Vi rättar eller tar bort inaktuella poster när vi får
        kännedom om dem, men garanterar inte att en post är fullständig eller
        aktuell vid varje given tidpunkt.
      </ProseSection>
      <ProseSection title="4. Inskickade profiler">
        Genom att skicka in en profil via formuläret Lägg till profil intygar du
        att profilen är din (eller att du har fullmakt från innehavaren), att du
        är 18 år eller äldre och att du har alla nödvändiga rättigheter till
        materialet du lämnar. Vi kan språkgranska en inskickad profil, avböja
        den eller ta bort en publicerad post efter eget omdöme.
      </ProseSection>
      <ProseSection title="5. Godtagbar användning">
        Du får inte skrapa, kopiera eller återpublicera katalogen i sin helhet,
        inte hämta den med automatiserade verktyg, och inte använda uppgifter
        härifrån för att trakassera, förfölja, utge dig för eller vilseleda
        någon.
      </ProseSection>
      <ProseSection title="6. Externa länkar">
        Posterna länkar till tredjeparts webbplatser. Följer du en sådan länk
        lämnar du SverigeFans, och din användning av målsidan styrs helt av den
        sajtens egna villkor, priser och riktlinjer, som vi inte råder över.
      </ProseSection>
      <ProseSection title="7. Immateriella rättigheter">
        Katalogens egen text, utformning och sammanställning tillhör
        SverigeFans. Modellnamn, bilder och varumärken tillhör sina respektive
        ägare och återges här enbart för identifiering.
      </ProseSection>
      <ProseSection title="8. Ansvar">
        SverigeFans tillhandahålls gratis och i befintligt skick. I den
        utsträckning svensk rätt tillåter friskriver vi oss från ansvar för
        skada som följer av din användning av sajten, av att du förlitat dig på
        uppgifter i en post, eller av innehåll på tredjeparts webbplatser.
        Inget i dessa villkor inskränker rättigheter som inte lagligen kan
        avtalas bort, inklusive tvingande konsumenträttigheter.
      </ProseSection>
      <ProseSection title="9. Tillämplig lag och tvister">
        Dessa villkor regleras av svensk rätt, och tvister prövas av svensk
        allmän domstol med Stockholms tingsrätt som första instans.
      </ProseSection>
      <ProseSection title="10. Ändringar och kontakt">
        Vi kan uppdatera villkoren från tid till annan; den version som är
        publicerad på den här sidan gäller från det ögonblick den visas. Frågor
        är välkomna via sidan{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
    </div>
  );
}
