// TODO(legal): Machine-drafted Swiss Standard German — native-speaker AND
// legal review (revidiertes Datenschutzgesetz revDSG/nDSG, plus DSGVO für
// EU-Besucher) required before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Switzerland — privacy-policy body (Swiss Standard German). */
export function PrivacyBodyCh() {
  return (
    <div className="space-y-5">
      <ProseSection title="Verantwortliche Stelle">
        Verantwortlich für die Datenbearbeitung auf dieser Website ist
        SchweizFans. Erreichbar sind wir über das{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontaktformular
        </Link>{" "}
        der Website.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Daten, die wir automatisch erfassen">
        Beim Besuch der Seite wird ein Seitenaufruf protokolliert. Dazu gehören
        eine zufällige Besucher-ID im lokalen Speicher Ihres Browsers (kein
        Cookie), die Adresse der Seite, die verweisende Website, die
        User-Agent-Kennung Ihres Browsers, etwaige Kampagnenparameter im
        aufgerufenen Link sowie das Land, das unser CDN aus Ihrer IP-Adresse
        ableitet. Wir nutzen das ausschließlich, um zu sehen, welche Seiten und
        Profile gefragt sind. Es wird nicht verkauft und nicht für Werbeprofile
        verwendet.
      </ProseSection>
      <ProseSection title="Rechtlicher Rahmen">
        Wir bearbeiten Personendaten nach dem revidierten Schweizer
        Datenschutzgesetz (revDSG). Für Besucherinnen und Besucher aus der EU
        beziehungsweise dem EWR beachten wir zusätzlich die Vorgaben der
        Datenschutz-Grundverordnung (DSGVO), soweit sie auf unser Angebot
        anwendbar ist.
      </ProseSection>
      <ProseSection title="Umfang der Datenbearbeitung">
        Grundsatz: so wenig wie möglich. Wir bearbeiten nur, was du uns selbst
        über das{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontaktformular
        </Link>{" "}
        oder das Formular «Profil eintragen» schickst — etwa Name
        beziehungsweise Künstlername, E-Mail-Adresse und den Inhalt deiner
        Nachricht. Ein Benutzerkonto gibt es auf SchweizFans nicht.
      </ProseSection>
      <ProseSection title="Zweck und Weitergabe">
        Deine Angaben verwenden wir ausschliesslich zur Beantwortung deiner
        Anfrage und zur Pflege des Verzeichnisses. Wir verkaufen keine Daten und
        geben sie nicht an Dritte weiter; eine Bekanntgabe erfolgt nur, wenn wir
        gesetzlich dazu verpflichtet sind.
      </ProseSection>
      <ProseSection title="Cookies und Altersfreigabe">
        Wir setzen technisch notwendige Cookies ein, insbesondere um deine
        Bestätigung der Altersabfrage (18+) im Browser zu speichern, sowie
        einfache, pseudonymisierte Besuchsstatistiken. Beides kannst du über die
        Einstellungen deines Browsers löschen; danach erscheint die
        Altersabfrage erneut.
      </ProseSection>
      <ProseSection title="Aufbewahrung">
        Wir behalten deine Angaben nur so lange, wie es für die Bearbeitung
        deines Anliegens und den Betrieb des Verzeichnisses nötig ist, und
        löschen sie danach.
      </ProseSection>
      <ProseSection title="Auskunft, Berichtigung, Löschung">
        Du hast das Recht auf Auskunft über die zu deiner Person bearbeiteten
        Daten sowie auf deren Berichtigung oder Löschung. Besucherinnen und
        Besucher aus der EU können sich zusätzlich auf die Rechte der DSGVO
        berufen, etwa auf Datenübertragbarkeit und Widerspruch. Richte dein
        Gesuch über das{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontaktformular
        </Link>{" "}
        an uns; zuständige Aufsichtsbehörde in der Schweiz ist der
        Eidgenössische Datenschutz- und Öffentlichkeitsbeauftragte (EDÖB).
      </ProseSection>
    </div>
  );
}
