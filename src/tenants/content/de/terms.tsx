// TODO(legal): Machine-drafted German adaptation — native-speaker AND legal
// review required before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Germany — terms-of-use body (German). */
export function TermsBodyDe() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Über DeutschlandFans">
        DeutschlandFans ist ein unabhängiges Verzeichnis öffentlich verfügbarer
        Creator-Profile aus Deutschland. Wir stehen in keiner geschäftlichen
        Verbindung zur verlinkten Plattform und hosten selbst keinerlei Inhalte
        für Erwachsene — sämtliche Einträge bestehen aus Profilangaben mit
        direktem Link zum Original-Account.
      </ProseSection>
      <ProseSection title="2. Zugang nur ab 18 Jahren">
        Diese Website richtet sich ausschließlich an volljährige Personen. Mit
        dem Aufruf der Seite bestätigst du, dass du mindestens 18 Jahre alt
        bist. Bist du minderjährig, verlasse die Seite bitte umgehend.
      </ProseSection>
      <ProseSection title="3. Informationszweck der Inhalte">
        Alle Angaben auf DeutschlandFans — Beschreibungen, Kategorien, Preise und
        Bilder — dienen ausschließlich der Information. Preise werden von der
        Plattform in US-Dollar berechnet und können sich jederzeit ändern;
        maßgeblich ist immer die Angabe auf dem verlinkten Original-Profil.
      </ProseSection>
      <ProseSection title="4. Externe Links">
        Beim Klick auf einen Profil-Link verlässt du DeutschlandFans. Für die
        Inhalte, Preise und Vertragsbedingungen der Zielplattform gelten
        ausschließlich deren eigene Nutzungsbedingungen — Abos und Zahlungen
        laufen komplett dort, nie über uns.
      </ProseSection>
      <ProseSection title="5. Profileinreichungen">
        Wenn du über die Seite „Profil eintragen“ einen Eintrag einreichst,
        sicherst du zu, dass du selbst Inhaberin oder Inhaber des Profils bist
        oder nachweislich berechtigt bist, die übermittelten Angaben zu
        verwenden. Wir behalten uns vor, Einreichungen ohne Angabe von Gründen
        abzulehnen oder Einträge wieder zu entfernen.
      </ProseSection>
      <ProseSection title="6. Haftung">
        DeutschlandFans übernimmt keine Haftung für die Inhalte externer Plattformen
        und keine Gewähr dafür, dass alle Verzeichnisangaben zu jedem Zeitpunkt
        vollständig und aktuell sind. Die Nutzung des Verzeichnisses erfolgt auf
        eigene Verantwortung.
      </ProseSection>
      <ProseSection title="7. Änderungen dieser Bedingungen">
        Wir können diese Nutzungsbedingungen anpassen, etwa wenn sich das
        Angebot oder die Rechtslage ändert. Es gilt jeweils die auf dieser Seite
        veröffentlichte Fassung.
      </ProseSection>
      <ProseSection title="8. Kontakt">
        Fragen zu diesen Bedingungen beantworten wir über die Seite{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
    </div>
  );
}
