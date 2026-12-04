// TODO(legal): Machine-drafted Spanish adaptation — native-speaker AND legal
// review required before launch (DMCA / EU copyright takedown wording).
import { Link } from "@tanstack/react-router";

/** Spain — DMCA / content-report body (European Spanish). */
export function DmcaBodyEs() {
  return (
    <>
      <p className="text-muted-foreground">
        EspañolaFans es un directorio: no alojamos contenido para adultos y toda
        la información de las fichas procede de fuentes públicas. Si eres la
        titular de un perfil y quieres que lo retiremos, o si crees que alguna
        ficha vulnera tus derechos de autor o de imagen, envíanos una solicitud
        desde la página{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>{" "}
        incluyendo estos datos:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>La URL de la ficha afectada en EspañolaFans</li>
        <li>
          El motivo de la solicitud (titular del perfil, derechos de autor,
          derecho de imagen u otro)
        </li>
        <li>Alguna prueba de titularidad o identidad, cuando proceda</li>
        <li>Un email de contacto para responderte</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Revisamos todas las solicitudes y retiramos las fichas afectadas en un
        plazo máximo de 48 horas desde que verificamos la petición.
      </p>
    </>
  );
}
