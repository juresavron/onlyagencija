// TODO(legal): Machine-drafted German (Austrian) adaptation — native-speaker
// AND legal review required before launch. Not legal advice in its current
// form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Austria — terms-of-use body (Austrian German, informal "du"). */
export function TermsBodyAt() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Was ÖsterreichFans ist">
        ÖsterreichFans ist ein unabhängiges Verzeichnis, das öffentlich
        verfügbare Profile von OnlyFans-Creators aus Österreich sammelt und
        verlinkt. Wir hosten keine Erwachseneninhalte, betreiben keine Plattform
        und stehen in keiner offiziellen Verbindung zu OnlyFans oder deren
        Betreiberin.
      </ProseSection>
      <ProseSection title="2. Zugang nur ab 18">
        Diese Website richtet sich ausschließlich an volljährige Personen. Mit
        dem Besuch bestätigst du, dass du mindestens 18 Jahre alt bist. Bist du
        jünger, verlasse die Seite bitte umgehend.
      </ProseSection>
      <ProseSection title="3. Inhalte und externe Links">
        Alle Angaben im Verzeichnis (Beschreibungen, Bilder, Profildaten) dienen
        ausschließlich der Information. Wenn du einem externen Link folgst,
        verlässt du ÖsterreichFans — ab dann gelten die Bedingungen der
        jeweiligen Plattform, auf deren Inhalte wir keinen Einfluss haben.
      </ProseSection>
      <ProseSection title="4. Profileinträge">
        Wenn du über das Formular „Profil eintragen“ einen Eintrag einreichst,
        garantierst du, dass du Inhaber des Profils bist oder zur Einreichung
        berechtigt bist und dass die übermittelten Angaben stimmen. Wir prüfen
        Einreichungen und dürfen Einträge ohne Angabe von Gründen ablehnen oder
        entfernen.
      </ProseSection>
      <ProseSection title="5. Keine Gewähr, keine Beratung">
        Wir bemühen uns um aktuelle und richtige Angaben, können aber weder die
        Verfügbarkeit der Website noch die Richtigkeit aller Informationen zu
        jedem Zeitpunkt garantieren. Preise und Profildetails können sich auf
        der Plattform jederzeit ändern. Inhalte auf ÖsterreichFans sind keine
        Rechts- oder Steuerberatung.
      </ProseSection>
      <ProseSection title="6. Haftung">
        Für Inhalte externer Plattformen und für Schäden aus deren Nutzung
        übernehmen wir keine Haftung. Die Nutzung des Verzeichnisses erfolgt auf
        eigene Verantwortung.
      </ProseSection>
      <ProseSection title="7. Änderungen dieser Bedingungen">
        Wir können diese Nutzungsbedingungen anpassen, etwa wenn sich das
        Angebot oder die Rechtslage ändert. Es gilt die jeweils hier
        veröffentlichte Fassung.
      </ProseSection>
      <ProseSection title="8. Kontakt">
        Fragen zu diesen Bedingungen? Melde dich über die Seite{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
    </div>
  );
}
