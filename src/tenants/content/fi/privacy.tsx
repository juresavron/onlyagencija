// TODO(legal): Finnish adaptation — native-speaker AND legal review (GDPR /
// EU 2016/679, tietosuojalaki 1050/2018, tietosuojavaltuutetun ohjeet)
// required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Finland — privacy-policy body (Finnish). */
export function PrivacyBodyFi() {
  return (
    <div className="space-y-5">
      <ProseSection title="Mitä tietoja keräämme">
        Lomakkeiden kautta annat meille ne tiedot, jotka luovutat meille
        vapaaehtoisesti lomakkeilla «{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Yhteystiedot
        </Link>
        » tai « Lisää profiili »: nimen, sähköpostiosoitteen ja viestisi
        sisällön.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Tiedot, jotka keräämme automaattisesti">
        Sivuston selaaminen tallentaa myös sivunäytön. Tietue sisältää
        satunnaisen kävijätunnisteen selaimen paikallisessa tallennustilassa (ei
        eväste), sivun osoitteen, sinut ohjanneen sivuston, selaimen
        user-agent-merkkijonon, linkissä mahdollisesti olleet kampanjaparametrit
        sekä maan, jonka CDN-palvelumme päättelee IP-osoitteestasi. Käytämme
        näitä vain nähdäksemme, mitkä sivut ja profiilit ovat hyödyllisiä.
        Tietoja ei myydä eikä käytetä mainosprofilointiin.
      </ProseSection>
      <ProseSection title="Käsittelyn tarkoitukset">
        Käsittelemme tietojasi ainoastaan pyyntöösi vastaamiseksi ja hakemiston
        ylläpitämiseksi yleisen tietosuoja-asetuksen (GDPR, EU 2016/679)
        mukaisesti. Emme myy emmekä jaa tietojasi kolmansille osapuolille.
      </ProseSection>
      <ProseSection title="Evästeet">
        Käytämme välttämättömiä teknisiä evästeitä (esimerkiksi 18+
        -ikävahvistukseen) ja olennaisia kävijätilastoja. Voit poistaa ne
        milloin tahansa selaimesi asetuksista.
      </ProseSection>
      <ProseSection title="Oikeutesi">
        GDPR:n nojalla sinulla on oikeus saada pääsy tietoihisi sekä oikaista ja
        poistaa ne. Lähetä pyyntösi sivun{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Yhteystiedot
        </Link>{" "}
        kautta. Jos katsot, että tietojen käsittely rikkoo säännöksiä, voit
        tehdä kantelun tietosuojavaltuutetun toimistolle.
      </ProseSection>
      <ProseSection title="Rekisterinpitäjä">
        SuomiFans. Yhteydenotot{" "}
        <Link to="/contact" className="text-primary hover:underline">
          sivuston lomakkeen
        </Link>{" "}
        kautta.
      </ProseSection>
      {/* RETENTION-SECTION — GDPR Art. 13(2)(a) wants the storage period
          or the criteria for it, and this pack shipped without one while
          fifteen siblings had it. The page-view window is stated explicitly:
          it is the larger dataset and no pack gave it a bound. */}
      <ProseSection title="Kuinka kauan säilytämme tietoja">
        Yhteydenotot säilytetään vain niin kauan kuin niiden käsittely
        edellyttää. Julkaistuun profiiliin liittyvät tiedot säilytetään niin
        kauan kuin profiili on esillä ja poistetaan sen poistamisen jälkeen.
        Sivunäyttötietoja säilytetään enintään 24 kuukautta, minkä jälkeen ne
        poistetaan.
      </ProseSection>
    </div>
  );
}
