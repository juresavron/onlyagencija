// TODO(legal): Machine-drafted — Belgian legal review required before launch
// (RGPD / Règlement UE 2016/679, loi du 30 juillet 2018 relative à la
// protection des personnes physiques à l'égard des traitements de données à
// caractère personnel, recommandations de l'APD/GBA). Not legal advice in its
// current form. Deliberately NOT a copy of content/fr/privacy.tsx — the
// supervisory authority, the implementing statute and the structure differ.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Belgium — privacy-policy body (French, fr-BE). */
export function PrivacyBodyBe() {
  return (
    <div className="space-y-5">
      <ProseSection title="Notre principe">
        BelgiqueFans est conçu pour avoir besoin du minimum de données vous
        concernant. L'annuaire se consulte intégralement sans compte, et les
        données personnelles que vous nous confiez se limitent à ce que vous
        choisissez de nous transmettre ; s'y ajoute le journal de consultation
        décrit ci-dessous. Nous les traitons conformément au RGPD (Règlement UE
        2016/679) et à la loi belge du 30 juillet 2018.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Données que nous collectons automatiquement">
        La consultation du site enregistre également une vue de page. Cet
        enregistrement contient un identifiant de visiteur aléatoire stocké dans
        le stockage local de votre navigateur (ce n'est pas un cookie),
        l'adresse de la page, le site qui vous a orienté ici, la chaîne
        user-agent de votre navigateur, les éventuels paramètres de campagne du
        lien emprunté et le pays que notre CDN déduit de votre adresse IP. Nous
        l'utilisons uniquement pour savoir quelles pages et quels profils sont
        utiles. Ces données ne sont ni vendues ni utilisées pour constituer des
        profils publicitaires.
      </ProseSection>
      <ProseSection title="Ce que nous collectons">
        Lorsque vous utilisez le formulaire{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        ou « Ajouter un profil », nous recevons ce que vous y saisissez :
        généralement un nom ou un pseudonyme, une adresse e-mail et le contenu
        de votre message ou de votre fiche. La simple consultation du site ne
        requiert ni inscription ni donnée personnelle.
      </ProseSection>
      <ProseSection title="Pourquoi nous les utilisons">
        Les données de formulaire servent uniquement à répondre à votre demande
        ou à examiner, publier et gérer votre fiche dans l'annuaire. Nous ne
        vendons aucune donnée personnelle, ne les utilisons pas à des fins
        publicitaires et ne les communiquons à aucun tiers pour ses propres
        finalités. La base légale est votre consentement pour les demandes
        d'information, et l'exécution d'une mesure précontractuelle pour les
        fiches que vous nous demandez de publier.
      </ProseSection>
      <ProseSection title="Cookies et contrôle d'âge">
        Le site utilise des cookies strictement nécessaires et le stockage local
        — principalement pour mémoriser que vous avez confirmé avoir 18 ans ou
        plus — ainsi que des statistiques de fréquentation agrégées et basiques.
        Vous pouvez les effacer ou les bloquer à tout moment depuis les
        paramètres de votre navigateur.
      </ProseSection>
      <ProseSection title="Hébergement hors de Belgique">
        Le site est diffusé depuis une infrastructure mondiale : les formulaires
        que vous envoyez peuvent donc être stockés sur des serveurs situés hors
        de Belgique, et dans certains cas hors de l'Espace économique européen.
        Nous limitons volontairement le volume de données précisément pour que
        ce point présente le moins de risque possible.
      </ProseSection>
      <ProseSection title="Durée de conservation">
        Les messages sont conservés uniquement le temps nécessaire à leur
        traitement. Les données liées à une fiche publiée sont conservées tant
        que la fiche reste en ligne, puis supprimées après son retrait, sauf
        obligation légale de conservation plus longue.
      </ProseSection>
      <ProseSection title="Vos droits et l'autorité compétente">
        Le RGPD vous donne un droit d'accès, de rectification, d'effacement, de
        limitation et d'opposition. Adressez votre demande via le{" "}
        <Link to="/contact" className="text-primary hover:underline">
          formulaire de contact
        </Link>
        , nous répondons dans les 30 jours. Si vous estimez que vos données ont
        été mal traitées, vous pouvez introduire une réclamation auprès de
        l'Autorité de protection des données (APD / GBA), rue de la Presse 35 à
        1000 Bruxelles — nous apprécierions toutefois de pouvoir régler le
        problème directement avec vous d'abord.
      </ProseSection>
      <ProseSection title="Responsable du traitement">
        BelgiqueFans. Contact via le{" "}
        <Link to="/contact" className="text-primary hover:underline">
          formulaire du site
        </Link>
        .
      </ProseSection>
    </div>
  );
}
