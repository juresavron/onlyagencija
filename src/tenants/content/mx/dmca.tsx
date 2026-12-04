// TODO(legal): Machine-drafted Mexican-Spanish adaptation — native-speaker
// AND legal review required before launch (DMCA / Ley Federal del Derecho de
// Autor takedown wording).
import { Link } from "@tanstack/react-router";

/** Mexico — DMCA / content-report body (Mexican Spanish). */
export function DmcaBodyMx() {
  return (
    <>
      <p className="text-muted-foreground">
        MexicoFans es un directorio y no aloja contenido para adultos: todas las
        fotos y descripciones remiten a información disponible públicamente. Si
        quieres que retiremos tu perfil del directorio o necesitas reportar una
        infracción de derechos de autor, mándanos tu solicitud por el formulario
        de la página de{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>{" "}
        e incluye en tu mensaje:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>El URL del perfil en MexicoFans</li>
        <li>
          El motivo (titular del perfil, derechos de autor, datos incorrectos u
          otro)
        </li>
        <li>Comprobante de titularidad o de identidad (cuando aplique)</li>
        <li>Tu correo electrónico de contacto</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Atendemos todos los reportes. Los perfiles se retiran dentro de las 48
        horas siguientes a la verificación de la solicitud.
      </p>
    </>
  );
}
