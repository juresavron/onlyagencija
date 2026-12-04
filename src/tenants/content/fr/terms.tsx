// TODO(legal): French adaptation — native-speaker AND legal review required
// before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** France — terms-of-use body (French). */
export function TermsBodyFr() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Le site">
        FranceFans est un annuaire français indépendant qui répertorie des
        profils de créatrices publiquement disponibles sur la plateforme. Nous
        n'avons aucun lien officiel avec la plateforme et n'hébergeons aucun
        contenu pour adultes.
      </ProseSection>
      <ProseSection title="2. Âge minimum (18+)">
        L'accès au site est strictement réservé aux personnes majeures (18+). En
        entrant, vous confirmez avoir au moins 18 ans.
      </ProseSection>
      <ProseSection title="3. Utilisation des contenus">
        Tous les contenus présents sur FranceFans (descriptions, images, données
        des profils) sont fournis à titre purement informatif. En cliquant sur
        les liens externes, vous quittez notre site et êtes soumis aux
        conditions de la plateforme de destination.
      </ProseSection>
      <ProseSection title="4. Envoi d'un profil">
        En envoyant une demande via le formulaire « Ajouter un profil », vous
        garantissez disposer du droit d'utiliser les informations que vous
        déclarez et être la titulaire du profil indiqué.
      </ProseSection>
      <ProseSection title="5. Responsabilité">
        FranceFans n'est pas responsable des contenus publiés sur des
        plateformes externes. Nous ne garantissons ni la disponibilité ni
        l'exactitude des informations à tout moment.
      </ProseSection>
      <ProseSection title="6. Contact">
        Pour toute question relative à ces conditions, utilisez la page{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>
        .
      </ProseSection>
    </div>
  );
}
