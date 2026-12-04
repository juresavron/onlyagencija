// TODO(legal): Machine-drafted Polish adaptation — native-speaker AND legal
// review (RODO / ustawa z 10 maja 2018 r. o ochronie danych osobowych,
// wytyczne Prezesa UODO) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Poland — privacy-policy body (Polish). */
export function PrivacyBodyPl() {
  return (
    <div className="space-y-5">
      <ProseSection title="Jakie dane zbieramy">
        Za pośrednictwem formularzy przekazujesz nam dane, które przesyłasz nam
        dobrowolnie za pomocą formularzy „
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        ” lub „Dodaj profil”: imię, adres e-mail oraz treść Twojej wiadomości.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Dane zbierane automatycznie">
        Przeglądanie serwisu powoduje też zapisanie odsłony strony. Taki wpis
        zawiera losowy identyfikator odwiedzającego przechowywany w pamięci
        lokalnej przeglądarki (to nie jest cookie), adres strony, witrynę
        odsyłającą, ciąg user-agent przeglądarki, ewentualne parametry kampanii
        w użytym linku oraz kraj, który nasz CDN ustala na podstawie adresu IP.
        Wykorzystujemy to wyłącznie po to, by wiedzieć, które strony i profile
        są przydatne. Nie sprzedajemy tych danych i nie budujemy na ich
        podstawie profili reklamowych.
      </ProseSection>
      <ProseSection title="Cel przetwarzania">
        Przetwarzamy Twoje dane wyłącznie w celu udzielenia odpowiedzi na Twoje
        zapytanie oraz prowadzenia katalogu, zgodnie z RODO (rozporządzenie UE
        2016/679). Nie sprzedajemy ani nie udostępniamy Twoich danych osobom
        trzecim.
      </ProseSection>
      <ProseSection title="Pliki cookie">
        Używamy niezbędnych plików cookie o charakterze technicznym (na przykład
        do potwierdzenia wieku 18+) oraz podstawowych statystyk ruchu. Możesz je
        w każdej chwili usunąć w ustawieniach swojej przeglądarki.
      </ProseSection>
      <ProseSection title="Twoje prawa">
        Na mocy RODO masz prawo dostępu do swoich danych, ich sprostowania oraz
        żądania ich usunięcia. Prześlij swoją prośbę za pośrednictwem strony{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>
        . Jeśli uważasz, że przetwarzanie narusza przepisy, możesz wnieść skargę
        do Prezesa Urzędu Ochrony Danych Osobowych.
      </ProseSection>
      <ProseSection title="Administrator danych">
        PolskaFans. Kontakt za pośrednictwem{" "}
        <Link to="/contact" className="text-primary hover:underline">
          formularza w serwisie
        </Link>
        .
      </ProseSection>
      {/* RETENTION-SECTION — GDPR Art. 13(2)(a) wants the storage period
          or the criteria for it, and this pack shipped without one while
          fifteen siblings had it. The page-view window is stated explicitly:
          it is the larger dataset and no pack gave it a bound. */}
      <ProseSection title="Jak długo przechowujemy dane">
        Zgłoszenia przechowujemy tylko tak długo, jak to konieczne do ich
        obsługi. Dane powiązane z opublikowanym profilem przechowujemy, dopóki
        profil jest dostępny, i usuwamy po jego zdjęciu. Zapisy odsłon stron
        przechowujemy maksymalnie 24 miesiące, a następnie usuwamy.
      </ProseSection>
    </div>
  );
}
