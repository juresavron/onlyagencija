// TODO(legal): Machine-drafted Italian adaptation — native-speaker AND legal
// review required before launch (DMCA / EU copyright takedown wording,
// L. 633/1941 sul diritto d'autore).
import { Link } from "@tanstack/react-router";

/** Italy — DMCA / content-report body (Italian). */
export function DmcaBodyIt() {
  return (
    <>
      <p className="text-muted-foreground">
        ItaliaFans è una directory e non ospita contenuti per adulti. Tutte le
        foto e le descrizioni rimandano a informazioni pubblicamente
        disponibili. Se vuoi far rimuovere il tuo profilo o segnalare una
        violazione del diritto d'autore, usa il modulo nella pagina{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contatti
        </Link>{" "}
        indicando nel messaggio:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>L'URL del profilo su ItaliaFans</li>
        <li>Il motivo (titolare del profilo, diritto d'autore, altro)</li>
        <li>Una prova di titolarità o di identità (se applicabile)</li>
        <li>Il tuo indirizzo email di contatto</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        I profili vengono rimossi entro 48 ore dalla verifica della richiesta.
      </p>
    </>
  );
}
