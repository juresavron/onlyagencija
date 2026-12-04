// TODO(legal): Finnish adaptation — native-speaker AND legal review required
// before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Finland — terms-of-use body (Finnish). */
export function TermsBodyFi() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Sivusto">
        SuomiFans on riippumaton suomalainen hakemisto, joka listaa alustalla
        julkisesti saatavilla olevia mallien profiileja. Meillä ei ole
        virallista yhteyttä alustaan, emmekä säilytä minkäänlaista
        aikuisviihdesisältöä.
      </ProseSection>
      <ProseSection title="2. Ikäraja (18+)">
        Sivuston käyttö on ehdottomasti sallittu vain täysi-ikäisille (18+).
        Sisään tullessasi vahvistat olevasi vähintään 18-vuotias.
      </ProseSection>
      <ProseSection title="3. Sisällön käyttö">
        Kaikki SuomiFansissa esitettävä sisältö (kuvaukset, kuvat ja profiilien
        tiedot) on tarkoitettu ainoastaan tiedoksi. Kun klikkaat ulkoisia
        linkkejä, poistut sivustoltamme ja siirryt kohdealustan ehtojen
        piiriin.
      </ProseSection>
      <ProseSection title="4. Profiilin lähettäminen">
        Lähettäessäsi pyynnön Lisää profiili -lomakkeella vakuutat, että sinulla
        on oikeus käyttää ilmoittamiasi tietoja ja että olet kyseisen profiilin
        haltija.
      </ProseSection>
      <ProseSection title="5. Vastuu">
        SuomiFans ei vastaa ulkoisilla alustoilla julkaistusta sisällöstä. Emme
        takaa tietojen saatavuutta tai oikeellisuutta kaikkina hetkinä.
      </ProseSection>
      <ProseSection title="6. Yhteystiedot">
        Näihin ehtoihin liittyvissä kysymyksissä käytä sivua{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Yhteystiedot
        </Link>
        .
      </ProseSection>
    </div>
  );
}
