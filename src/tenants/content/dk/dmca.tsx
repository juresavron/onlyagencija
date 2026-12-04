// TODO(legal): Danish adaptation — native-speaker AND legal review required
// before launch (DMCA / EU copyright takedown wording, ophavsretsloven).
import { Link } from "@tanstack/react-router";

/** Denmark — DMCA / content-report body (Danish). */
export function DmcaBodyDk() {
  return (
    <>
      <p className="text-muted-foreground">
        DanmarkFans er et katalog og hoster intet indhold for voksne. Alle
        billeder og beskrivelser henviser til offentligt tilgængelige
        oplysninger. Vil du have din profil fjernet eller indberette en
        krænkelse af ophavsret, så brug formularen på siden{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Kontakt
        </Link>{" "}
        og angiv i din besked:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>URL'en på profilen på DanmarkFans</li>
        <li>Årsagen (indehaver af profilen, ophavsret, andet)</li>
        <li>Dokumentation for indehaverskab eller identitet (hvis relevant)</li>
        <li>Din e-mailadresse til kontakt</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Profiler fjernes inden for 48 timer, efter at anmodningen er bekræftet.
      </p>
    </>
  );
}
