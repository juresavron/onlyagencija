import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroBe() {
  return (
    <>
      <p>
        {
          "OnlyFans Belgique avec BelgiqueFans : un annuaire indépendant proposant une sélection de profils publics. Comparez les comptes par catégorie, ville indiquée et prix, puis consultez le profil officiel pour connaître l’offre actuelle."
        }
      </p>
      <p>
        {
          "Les pages des villes regroupent les profils selon leur localisation enregistrée. Une localisation non communiquée reste indéterminée. Des profils internationaux mis en avant peuvent aussi apparaître ; une fiche ne prouve ni la nationalité ni la résidence."
        }
      </p>
      <p>
        {
          "Les prix sont indicatifs et affichés en dollars américains (USD). Vérifiez le compte officiel avant de vous abonner : tarifs et offres peuvent changer. Un essai gratuit temporaire diffère d’un abonnement durablement gratuit ; les suppléments peuvent être payants."
        }
      </p>
      <p>
        {
          "La consultation est gratuite et réservée aux personnes de 18 ans ou plus. Les abonnements et paiements se font sur la plateforme externe."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Proposer un profil"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Fonctionnement de l’annuaire"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Conditions d’utilisation"}
        </Link>
      </p>
    </>
  );
}
