// TODO(legal): Machine-drafted — review by a Belgian-qualified lawyer required
// before launch (Code de droit économique, livres VI, XI et XII). Not legal
// advice in its current form. Deliberately NOT a copy of content/fr/terms.tsx:
// the two sites share a language, so their legal prose must be independently
// drafted and reference Belgian law, not French law.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Belgium — terms-of-use body (French, fr-BE). */
export function TermsBodyBe() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Ce qu'est BelgiqueFans">
        BelgiqueFans est un annuaire en ligne indépendant recensant des profils
        de créatrices OnlyFans publiquement accessibles, établies en Belgique
        francophone. Nous n'exploitons aucun service d'abonnement, ne traitons
        aucun paiement et n'hébergeons aucun contenu pour adultes. Nous ne
        sommes ni affiliés à la plateforme vers laquelle nos fiches renvoient,
        ni approuvés par elle, ni liés à son exploitante, Fenix International
        Limited.
      </ProseSection>
      <ProseSection title="2. Réservé aux majeurs">
        Ce site s'adresse exclusivement aux personnes âgées de 18 ans ou plus.
        En y accédant, vous confirmez avoir atteint cet âge et que la
        consultation de tels contenus est licite là où vous vous trouvez. Si
        vous avez moins de 18 ans, vous devez quitter le site.
      </ProseSection>
      <ProseSection title="3. Portée géographique et linguistique">
        L'annuaire couvre la Belgique francophone — Bruxelles et la Wallonie.
        L'absence de créatrices flamandes est un choix éditorial lié à la langue
        du site et ne constitue ni une exclusion ni un jugement ; elle ne peut
        pas non plus être invoquée comme une garantie d'exhaustivité pour la
        partie du territoire que nous couvrons.
      </ProseSection>
      <ProseSection title="4. Exactitude des fiches">
        Les informations affichées — descriptions, catégories, indications de
        prix — proviennent de sources publiquement accessibles et des
        déclarations des créatrices elles-mêmes. Les prix et la disponibilité
        changent sans préavis sur la plateforme : le compte officiel de la
        créatrice fait donc toujours foi. Nous corrigeons ou retirons les fiches
        obsolètes dès que nous en avons connaissance, sans garantir qu'une fiche
        soit complète ou à jour à un instant donné.
      </ProseSection>
      <ProseSection title="5. Soumission d'un profil">
        En soumettant un profil via le formulaire « Ajouter un profil », vous
        garantissez que ce profil est le vôtre (ou que vous êtes habilitée à
        agir pour sa titulaire), que vous avez 18 ans ou plus et que vous
        détenez tous les droits nécessaires sur les éléments transmis. Nous
        pouvons retoucher une soumission pour la forme, la refuser ou retirer
        une fiche publiée à notre appréciation.
      </ProseSection>
      <ProseSection title="6. Usages interdits">
        Vous vous engagez à ne pas extraire, copier ou republier l'annuaire en
        masse, à ne pas y accéder par des moyens automatisés, et à ne pas
        utiliser les informations qui s'y trouvent pour harceler, traquer,
        usurper l'identité de quiconque ou tromper autrui.
      </ProseSection>
      <ProseSection title="7. Liens externes">
        Les fiches renvoient vers des sites tiers. En suivant un tel lien, vous
        quittez BelgiqueFans, et votre utilisation du site de destination est
        régie exclusivement par les conditions, tarifs et politiques de ce site,
        sur lesquels nous n'avons aucun contrôle.
      </ProseSection>
      <ProseSection title="8. Propriété intellectuelle">
        Le texte, la mise en page et la compilation propres à l'annuaire
        appartiennent à BelgiqueFans. Les noms, images et marques des créatrices
        restent la propriété de leurs titulaires respectifs et ne figurent ici
        qu'à des fins d'identification.
      </ProseSection>
      <ProseSection title="9. Responsabilité">
        BelgiqueFans est fourni gratuitement et « en l'état ». Dans les limites
        permises par le droit belge, nous excluons toute responsabilité pour les
        dommages résultant de l'utilisation du site, de la confiance accordée
        aux informations d'une fiche, ou de contenus hébergés sur des sites
        tiers. Rien dans les présentes conditions ne limite les droits auxquels
        il ne peut être renoncé, notamment les droits impératifs du
        consommateur prévus par le Code de droit économique.
      </ProseSection>
      <ProseSection title="10. Droit applicable et juridiction">
        Les présentes conditions sont régies par le droit belge. Tout litige
        relève des cours et tribunaux de l'arrondissement judiciaire de
        Bruxelles, section francophone.
      </ProseSection>
      <ProseSection title="11. Modifications et contact">
        Nous pouvons modifier ces conditions ; la version publiée sur cette page
        s'applique dès sa mise en ligne. Toute question est la bienvenue via la
        page{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>
        .
      </ProseSection>
    </div>
  );
}
