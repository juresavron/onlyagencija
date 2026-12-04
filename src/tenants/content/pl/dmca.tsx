// TODO(legal): Machine-drafted Polish adaptation — native-speaker AND legal
// review required before launch (DMCA / EU copyright takedown wording,
// ustawa z 4 lutego 1994 r. o prawie autorskim i prawach pokrewnych).
import { Link } from "@tanstack/react-router";

/** Poland — DMCA / content-report body (Polish). */
export function DmcaBodyPl() {
  return (
    <>
      <p className="text-muted-foreground">
        PolskaFans jest katalogiem i nie hostuje treści dla dorosłych. Wszystkie
        zdjęcia i opisy odsyłają do publicznie dostępnych informacji. Jeśli
        chcesz usunąć swój profil lub zgłosić naruszenie praw autorskich,
        skorzystaj z formularza na stronie{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        i podaj w wiadomości:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>Adres URL profilu w serwisie PolskaFans</li>
        <li>Powód (właścicielka profilu, prawa autorskie, inne)</li>
        <li>Dowód własności lub tożsamości (jeśli dotyczy)</li>
        <li>Twój kontaktowy adres e-mail</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Profile są usuwane w ciągu 48 godzin od zweryfikowania prośby.
      </p>
    </>
  );
}
