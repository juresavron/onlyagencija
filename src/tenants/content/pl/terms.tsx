// TODO(legal): Machine-drafted Polish adaptation — native-speaker AND legal
// review required before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Poland — terms-of-use body (Polish). */
export function TermsBodyPl() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Serwis">
        PolskaFans to niezależny polski katalog, który zbiera publicznie
        dostępne profile modelek działających na platformie. Nie jesteśmy w
        żaden oficjalny sposób powiązani z platformą i nie hostujemy żadnych
        treści dla dorosłych.
      </ProseSection>
      <ProseSection title="2. Minimalny wiek (18+)">
        Dostęp do serwisu jest zastrzeżony wyłącznie dla osób pełnoletnich
        (18+). Wchodząc, potwierdzasz, że masz ukończone 18 lat.
      </ProseSection>
      <ProseSection title="3. Korzystanie z treści">
        Wszystkie treści w serwisie PolskaFans (opisy, zdjęcia, dane profili) są
        udostępniane wyłącznie w celach informacyjnych. Klikając linki
        zewnętrzne, opuszczasz nasz serwis i podlegasz warunkom platformy
        docelowej.
      </ProseSection>
      <ProseSection title="4. Zgłoszenie profilu">
        Wysyłając zgłoszenie za pomocą formularza „Dodaj profil”, gwarantujesz,
        że masz prawo do wykorzystania podawanych danych i że jesteś
        właścicielką wskazanego profilu.
      </ProseSection>
      <ProseSection title="5. Odpowiedzialność">
        PolskaFans nie odpowiada za treści publikowane na platformach
        zewnętrznych. Nie gwarantujemy dostępności ani poprawności informacji w
        każdym momencie.
      </ProseSection>
      <ProseSection title="6. Kontakt">
        W sprawie pytań dotyczących niniejszych warunków skorzystaj ze strony{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        .
      </ProseSection>
    </div>
  );
}
