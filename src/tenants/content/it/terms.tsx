// TODO(legal): Machine-drafted Italian adaptation — native-speaker AND legal
// review required before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Italy — terms-of-use body (Italian). */
export function TermsBodyIt() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Il sito">
        ItaliaFans è una directory italiana indipendente che raccoglie profili
        di creatrici pubblicamente disponibili sulla piattaforma. Non abbiamo
        alcun legame ufficiale con la piattaforma e non ospitiamo contenuti per
        adulti di alcun tipo.
      </ProseSection>
      <ProseSection title="2. Età minima (18+)">
        L'accesso al sito è riservato esclusivamente ai maggiorenni (18+).
        Entrando confermi di avere almeno 18 anni.
      </ProseSection>
      <ProseSection title="3. Uso dei contenuti">
        Tutti i contenuti presenti su ItaliaFans (descrizioni, immagini, dati
        dei profili) sono forniti a solo scopo informativo. Cliccando sui link
        esterni lasci il nostro sito e sei soggetto ai termini della piattaforma
        di destinazione.
      </ProseSection>
      <ProseSection title="4. Invio del profilo">
        Inviando una richiesta tramite il modulo «Aggiungi profilo» garantisci
        di avere il diritto di utilizzare i dati che dichiari e di essere la
        titolare del profilo indicato.
      </ProseSection>
      <ProseSection title="5. Responsabilità">
        ItaliaFans non risponde dei contenuti pubblicati su piattaforme esterne.
        Non garantiamo la disponibilità né l'esattezza delle informazioni in
        ogni momento.
      </ProseSection>
      <ProseSection title="6. Contatti">
        Per domande su questi termini, usa la pagina{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contatti
        </Link>
        .
      </ProseSection>
    </div>
  );
}
