// TODO(legal): French adaptation — native-speaker AND legal review (RGPD /
// Règlement UE 2016/679, loi Informatique et Libertés, recommandations de la
// CNIL) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** France — privacy-policy body (French). */
export function PrivacyBodyFr() {
  return (
    <div className="space-y-5">
      <ProseSection title="Quelles données nous collectons">
        Vous nous transmettez volontairement les données suivantes via les
        formulaires «{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>
        » ou « Ajouter un profil » : nom, adresse e-mail et le contenu de votre
        message.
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
      <ProseSection title="Finalités du traitement">
        Nous traitons vos données uniquement pour répondre à votre demande et
        pour la gestion de l'annuaire, conformément au RGPD (Règlement UE
        2016/679). Nous ne vendons ni ne partageons vos données avec des tiers.
      </ProseSection>
      <ProseSection title="Cookies">
        Nous utilisons des cookies techniques nécessaires (par exemple pour la
        confirmation de l'âge 18+) et des statistiques de trafic essentielles.
        Vous pouvez les supprimer à tout moment depuis les paramètres de votre
        navigateur.
      </ProseSection>
      <ProseSection title="Vos droits">
        Au titre du RGPD, vous disposez d'un droit d'accès à vos données, de
        rectification et de suppression. Envoyez votre demande via la page{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>
        . Si vous estimez que le traitement enfreint la réglementation, vous
        pouvez introduire une réclamation auprès de la CNIL (Commission
        nationale de l'informatique et des libertés).
      </ProseSection>
      <ProseSection title="Responsable du traitement">
        FranceFans. Contact via le{" "}
        <Link to="/contact" className="text-primary hover:underline">
          formulaire du site
        </Link>
        .
      </ProseSection>
      {/* RETENTION-SECTION — GDPR Art. 13(2)(a) wants the storage period
          or the criteria for it, and this pack shipped without one while
          fifteen siblings had it. The page-view window is stated explicitly:
          it is the larger dataset and no pack gave it a bound. */}
      <ProseSection title="Durée de conservation">
        Les demandes ne sont conservées que le temps nécessaire à leur
        traitement. Les données liées à une fiche publiée sont conservées tant
        que la fiche est en ligne et supprimées après son retrait. Les
        enregistrements de consultation sont conservés 24 mois au maximum, puis
        supprimés.
      </ProseSection>
    </div>
  );
}
