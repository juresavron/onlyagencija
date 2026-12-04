// TODO(legal): Machine-drafted Italian adaptation — native-speaker AND legal
// review (GDPR / Codice Privacy D.Lgs. 196/2003 come modificato dal
// D.Lgs. 101/2018, prassi del Garante) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Italy — privacy-policy body (Italian). */
export function PrivacyBodyIt() {
  return (
    <div className="space-y-5">
      <ProseSection title="Quali dati raccogliamo">
        Tramite i moduli ci fornisci i dati che ci invii volontariamente tramite
        i moduli «
        <Link to="/contact" className="text-primary hover:underline">
          Contatti
        </Link>
        » o «Aggiungi profilo»: nome, indirizzo email e il contenuto del tuo
        messaggio.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Dati che raccogliamo automaticamente">
        La navigazione del sito registra anche una visualizzazione di pagina. Il
        record contiene un identificativo casuale del visitatore salvato nella
        memoria locale del browser (non è un cookie), l'indirizzo della pagina,
        il sito che ti ha indirizzato qui, la stringa user-agent del browser,
        eventuali parametri di campagna presenti nel link e il paese che la
        nostra CDN ricava dal tuo indirizzo IP. Lo usiamo solo per capire quali
        pagine e quali profili risultano utili. Non viene venduto né usato per
        costruire profili pubblicitari.
      </ProseSection>
      <ProseSection title="Finalità del trattamento">
        Trattiamo i tuoi dati esclusivamente per rispondere alla tua richiesta e
        per la gestione della directory, in conformità al GDPR (Regolamento UE
        2016/679). Non vendiamo né condividiamo i tuoi dati con terzi.
      </ProseSection>
      <ProseSection title="Cookie">
        Utilizziamo cookie tecnici necessari (ad esempio per la conferma
        dell'età 18+) e statistiche di traffico essenziali. Puoi cancellarli in
        qualsiasi momento dalle impostazioni del tuo browser.
      </ProseSection>
      <ProseSection title="I tuoi diritti">
        Ai sensi del GDPR hai il diritto di accedere ai tuoi dati, di
        rettificarli e di chiederne la cancellazione. Invia la tua richiesta
        tramite la pagina{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contatti
        </Link>
        . Se ritieni che il trattamento violi la normativa, puoi presentare
        reclamo al Garante per la protezione dei dati personali.
      </ProseSection>
      <ProseSection title="Titolare del trattamento">
        ItaliaFans. Contatto tramite il{" "}
        <Link to="/contact" className="text-primary hover:underline">
          modulo del sito
        </Link>
        .
      </ProseSection>
      {/* RETENTION-SECTION — GDPR Art. 13(2)(a) wants the storage period
          or the criteria for it, and this pack shipped without one while
          fifteen siblings had it. The page-view window is stated explicitly:
          it is the larger dataset and no pack gave it a bound. */}
      <ProseSection title="Per quanto tempo conserviamo i dati">
        Le richieste sono conservate solo per il tempo necessario a gestirle. I
        dati legati a un profilo pubblicato sono conservati finché il profilo
        resta online e cancellati dopo la rimozione. I record delle
        visualizzazioni di pagina sono conservati al massimo 24 mesi, poi
        cancellati.
      </ProseSection>
    </div>
  );
}
