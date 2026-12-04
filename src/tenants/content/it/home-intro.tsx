import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroIt() {
  return (
    <>
      <p>
        {
          "OnlyFans Italia su ItaliaFans: una directory indipendente con una selezione di profili pubblici. Confronta gli account per categoria, città indicata e prezzo, poi consulta il profilo ufficiale per l’offerta attuale."
        }
      </p>
      <p>
        {
          "Le pagine delle città raggruppano i profili in base alla località registrata. Una località non dichiarata resta non specificata. Possono comparire anche profili internazionali in evidenza; una scheda non certifica nazionalità o residenza."
        }
      </p>
      <p>
        {
          "I prezzi sono indicativi e in dollari statunitensi (USD). Controlla l’account ufficiale prima di abbonarti: prezzi e offerte possono cambiare. Una prova gratuita temporanea non equivale a un abbonamento sempre gratuito; gli extra possono essere a pagamento."
        }
      </p>
      <p>
        {
          "La consultazione è gratuita e riservata a persone di almeno 18 anni. Abbonamenti e pagamenti avvengono sulla piattaforma esterna."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Proponi un profilo"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Come funziona la directory"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Condizioni d’uso"}
        </Link>
      </p>
    </>
  );
}
