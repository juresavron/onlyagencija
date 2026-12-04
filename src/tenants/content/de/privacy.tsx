// TODO(legal): Machine-drafted German adaptation — native-speaker AND legal
// review (DSGVO / BDSG) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Germany — privacy-policy body (German, DSGVO framing). */
export function PrivacyBodyDe() {
  return (
    <div className="space-y-5">
      <ProseSection title="Verantwortlicher">
        Verantwortlich für die Datenverarbeitung auf dieser Website ist
        DeutschlandFans. Du erreichst uns über das{" "}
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
        Wir verarbeiten nur die Daten, die du uns selbst über das{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontaktformular
        </Link>{" "}
        oder die Seite „Profil eintragen“ schickst — also Name beziehungsweise
        Nutzername, E-Mail-Adresse und den Inhalt deiner Nachricht. Ein
        Nutzerkonto gibt es auf DeutschlandFans nicht.
      </ProseSection>
      <ProseSection title="Zwecke und Rechtsgrundlagen">
        Deine Angaben nutzen wir ausschließlich, um deine Anfrage zu beantworten
        und das Verzeichnis zu pflegen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
        DSGVO (Bearbeitung deiner Anfrage) beziehungsweise Art. 6 Abs. 1 lit. f
        DSGVO (berechtigtes Interesse am Betrieb des Verzeichnisses). Wir
        verkaufen keine Daten und geben sie nicht zu Werbezwecken an Dritte
        weiter.
      </ProseSection>
      <ProseSection title="Cookies und lokale Speicherung">
        Wir setzen nur technisch notwendige Speicherung ein — insbesondere merkt
        sich dein Browser lokal, dass du die Altersabfrage (18+) bestätigt hast
        — sowie grundlegende, pseudonymisierte Besuchsstatistiken. Beides kannst
        du jederzeit über die Einstellungen deines Browsers löschen.
      </ProseSection>
      <ProseSection title="Speicherdauer">
        Anfragen über das{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontaktformular
        </Link>{" "}
        speichern wir nur so lange, wie es für die Bearbeitung nötig ist, und
        löschen sie anschließend. Verzeichniseinträge bleiben bestehen, bis die
        Inhaberin oder der Inhaber die Entfernung verlangt.
      </ProseSection>
      <ProseSection title="Deine Rechte nach der DSGVO">
        Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung
        der Verarbeitung deiner Daten sowie auf Datenübertragbarkeit und
        Widerspruch. Außerdem kannst du dich bei einer
        Datenschutz-Aufsichtsbehörde beschweren. Für alle Anliegen genügt eine
        formlose Nachricht über die{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontaktseite
        </Link>
        .
      </ProseSection>
    </div>
  );
}
