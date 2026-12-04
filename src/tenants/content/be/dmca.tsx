// TODO(legal): Machine-drafted — Belgian legal review required before launch
// (notice-and-takedown au sens du livre XII du Code de droit économique et du
// règlement sur les services numériques ; droit d'auteur : livre XI).
// Deliberately NOT a copy of content/fr/dmca.tsx.
import { Link } from "@tanstack/react-router";

/** Belgium — DMCA / content-report body (French, fr-BE). */
export function DmcaBodyBe() {
  return (
    <>
      <p className="text-muted-foreground">
        BelgiqueFans est un annuaire, pas un hébergeur : chaque image et chaque
        description renvoie à des éléments publiquement accessibles sur le
        compte officiel de la créatrice. Nous prenons néanmoins la question des
        droits au sérieux. Si une fiche est votre profil et que vous souhaitez
        son retrait, si elle reprend des éléments sur lesquels vous détenez des
        droits d'auteur, ou si quelque chose d'autre y est inexact, adressez-nous
        un signalement via la page{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contact
        </Link>{" "}
        en y indiquant :
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>L'URL de la fiche sur BelgiqueFans</li>
        <li>
          Le fondement de votre demande — titulaire du profil, titulaire de
          droits, ou autre
        </li>
        <li>
          Un justificatif de titularité ou d'identité, lorsque votre demande
          repose dessus
        </li>
        <li>Une adresse e-mail à laquelle vous répondre</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Tout signalement reçoit une réponse. Une fois la demande vérifiée, la
        fiche concernée est retirée dans les 48 heures.
      </p>
    </>
  );
}
