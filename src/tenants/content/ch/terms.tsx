// TODO(legal): Machine-drafted Swiss Standard German — native-speaker AND
// legal review (Swiss OR/UWG context) required before launch. Not legal
// advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Switzerland — terms-of-use body (Swiss Standard German). */
export function TermsBodyCh() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Geltungsbereich">
        Diese Nutzungsbedingungen gelten für sämtliche Besuche von SchweizFans.
        Mit dem Aufruf der Seite erklärst du dich mit ihnen einverstanden; bist
        du nicht einverstanden, verzichte bitte auf die Nutzung.
      </ProseSection>
      <ProseSection title="2. Zugang nur für Erwachsene">
        SchweizFans richtet sich ausschliesslich an volljährige Personen. Mit
        deinem Besuch bestätigst du, mindestens 18 Jahre alt zu sein. Wir setzen
        eine Altersabfrage ein und behalten uns vor, den Zugang ohne Angabe von
        Gründen zu verweigern.
      </ProseSection>
      <ProseSection title="3. Charakter des Angebots">
        SchweizFans ist ein reines Verzeichnis: Wir listen öffentlich
        zugängliche Profilinformationen von Creators aus der Schweiz und
        verlinken auf deren offizielle Accounts. Wir hosten keine
        Erwachseneninhalte, wickeln keine Zahlungen ab und stehen in keiner
        offiziellen Verbindung zur verlinkten Plattform oder deren Betreiberin
        Fenix International Limited.
      </ProseSection>
      <ProseSection title="4. Verlinkte Plattformen">
        Links auf externe Seiten führen aus unserem Angebot hinaus. Ab dem Klick
        gelten die Bedingungen und Preise der jeweiligen Plattform —
        einschliesslich der dort in US-Dollar abgerechneten Abos. Für externe
        Inhalte übernehmen wir keine Verantwortung.
      </ProseSection>
      <ProseSection title="5. Einträge und Richtigkeit der Angaben">
        Wer über die Seite{" "}
        <Link to="/add-profile" className="text-primary hover:underline">
          Profil eintragen
        </Link>{" "}
        einen Eintrag einreicht, sichert zu, Inhaberin oder Inhaber des Profils
        zu sein und über alle Rechte an den übermittelten Angaben und Bildern zu
        verfügen. Wir prüfen Einreichungen vor der Veröffentlichung, können aber
        die dauerhafte Richtigkeit der Angaben nicht garantieren.
      </ProseSection>
      <ProseSection title="6. Gewährleistung und Haftung">
        SchweizFans wird ohne Gewähr bereitgestellt. Soweit gesetzlich zulässig,
        schliessen wir jede Haftung für Schäden aus der Nutzung des
        Verzeichnisses oder der verlinkten Angebote aus. Preise, Verfügbarkeit
        und Inhalte der gelisteten Profile können sich jederzeit ändern.
      </ProseSection>
      <ProseSection title="7. Anpassungen">
        Wir können diese Bedingungen jederzeit anpassen. Massgeblich ist die
        jeweils auf dieser Seite veröffentlichte Fassung.
      </ProseSection>
      <ProseSection title="8. Anwendbares Recht und Kontakt">
        Es gilt schweizerisches Recht. Fragen zu diesen Bedingungen richtest du
        an uns über die Seite{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
    </div>
  );
}
