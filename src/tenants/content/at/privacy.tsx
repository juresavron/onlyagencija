// TODO(legal): Machine-drafted German (Austrian) adaptation — native-speaker
// AND legal review (DSGVO / österreichisches Datenschutzgesetz, DSG) required
// before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Austria — privacy-policy body (Austrian German, informal "du"). */
export function PrivacyBodyAt() {
  return (
    <div className="space-y-5">
      <ProseSection title="Verantwortlicher">
        Verantwortlich für die Datenverarbeitung auf dieser Website ist
        ÖsterreichFans. Du erreichst uns über das{" "}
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
      <ProseSection title="Welche Daten wir verarbeiten">
        Wir verarbeiten nur, was du uns selbst schickst: die Angaben aus dem{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontaktformular
        </Link>{" "}
        bzw. dem Formular „Profil eintragen“ (etwa Name, E-Mail-Adresse und der
        Inhalt deiner Nachricht). Ein Benutzerkonto gibt es auf ÖsterreichFans
        nicht.
      </ProseSection>
      <ProseSection title="Zwecke und Rechtsgrundlagen">
        Deine Daten verwenden wir ausschließlich, um deine Anfrage zu
        beantworten und das Verzeichnis zu betreiben (Art. 6 Abs. 1 lit. b und f
        DSGVO). Wir verkaufen keine Daten und geben sie nicht an Dritte weiter.
      </ProseSection>
      <ProseSection title="Cookies und Altersbestätigung">
        Wir setzen nur technisch notwendige Cookies bzw. lokale Speicherung ein
        — etwa um deine Altersbestätigung (18+) zu merken — sowie einfache,
        pseudonymisierte Zugriffsstatistiken. Du kannst diese Daten jederzeit
        über die Einstellungen deines Browsers löschen.
      </ProseSection>
      <ProseSection title="Speicherdauer">
        Anfragen speichern wir nur so lange, wie es für die Bearbeitung
        notwendig ist oder gesetzliche Aufbewahrungspflichten bestehen. Danach
        werden die Daten gelöscht.
      </ProseSection>
      <ProseSection title="Deine Rechte">
        Nach der DSGVO und dem österreichischen Datenschutzgesetz (DSG) hast du
        das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der
        Verarbeitung und Widerspruch. Schick uns dein Anliegen über das{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontaktformular
        </Link>
        . Außerdem kannst du dich bei der österreichischen Datenschutzbehörde
        beschweren, wenn du der Meinung bist, dass die Verarbeitung deiner Daten
        gegen geltendes Recht verstößt.
      </ProseSection>
    </div>
  );
}
