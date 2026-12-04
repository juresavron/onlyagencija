// TODO(legal): French adaptation — native-speaker AND legal review required
// before launch (DMCA / EU copyright takedown wording, Code de la propriété
// intellectuelle).
import { Link } from "@tanstack/react-router";

/** France — DMCA / content-report body (French). */
export function DmcaBodyFr() {
  return (
    <>
      <p className="text-muted-foreground">
        FranceFans est un annuaire et n'héberge aucun contenu pour adultes.
        Toutes les photos et descriptions renvoient à des informations
        publiquement disponibles. Si vous souhaitez faire retirer votre profil
        ou signaler une violation de droits d'auteur, utilisez le formulaire de
        la page{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        en précisant dans votre message :
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>L'URL du profil sur FranceFans</li>
        <li>Le motif (titulaire du profil, droits d'auteur, autre)</li>
        <li>Une preuve de titularité ou d'identité (le cas échéant)</li>
        <li>Votre adresse e-mail de contact</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Les profils sont retirés sous 48 heures après vérification de la
        demande.
      </p>
    </>
  );
}
