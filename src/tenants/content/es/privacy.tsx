// TODO(legal): Machine-drafted Spanish adaptation — native-speaker AND legal
// review (RGPD / LOPDGDD, Ley Orgánica 3/2018) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Spain — privacy-policy body (European Spanish). */
export function PrivacyBodyEs() {
  return (
    <div className="space-y-5">
      <ProseSection title="Responsable del tratamiento">
        El responsable del tratamiento de tus datos es EspañolaFans. Puedes
        contactar con nosotros para cualquier cuestión de privacidad a través
        del{" "}
        <Link to="/contact" className="text-primary hover:underline">
          formulario de la web
        </Link>
        .
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Datos que recogemos automáticamente">
        Al navegar por el sitio también se registra una visita de página. Ese
        registro incluye un identificador de visitante aleatorio guardado en el
        almacenamiento local de tu navegador (no es una cookie), la dirección de
        la página, el sitio que te trajo hasta aquí, la cadena user-agent de tu
        navegador, los parámetros de campaña que traiga el enlace y el país que
        nuestra CDN deduce de tu dirección IP. Lo usamos solo para saber qué
        páginas y perfiles resultan útiles. No se vende ni se utiliza para crear
        perfiles publicitarios.
      </ProseSection>
      <ProseSection title="Qué datos tratamos">
        Solo tratamos los datos que nos facilitas voluntariamente al usar los
        formularios de «
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>
        » o «Añadir perfil»: nombre, dirección de email y el contenido de tu
        mensaje. No te pedimos registro ni creamos cuentas de usuario.
      </ProseSection>
      <ProseSection title="Finalidad y base jurídica">
        Usamos tus datos exclusivamente para responder a tu solicitud y para
        administrar el directorio, sobre la base de tu consentimiento (art.
        6.1.a RGPD). No vendemos tus datos ni los cedemos a terceros, y no los
        usamos para publicidad.
      </ProseSection>
      <ProseSection title="Conservación">
        Conservamos los datos solo el tiempo necesario para gestionar tu
        solicitud y cumplir las obligaciones legales que nos apliquen. Después
        se eliminan.
      </ProseSection>
      <ProseSection title="Cookies">
        Utilizamos cookies estrictamente necesarias (por ejemplo, para recordar
        la verificación de edad 18+) y estadísticas básicas de visitas. Puedes
        borrarlas o bloquearlas en cualquier momento desde la configuración de
        tu navegador.
      </ProseSection>
      <ProseSection title="Tus derechos">
        Conforme al RGPD y a la LOPDGDD (Ley Orgánica 3/2018), puedes ejercer
        tus derechos de acceso, rectificación, supresión, oposición, limitación
        del tratamiento y portabilidad. Basta con que nos escribas desde la
        página de{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>{" "}
        indicando qué derecho quieres ejercer.
      </ProseSection>
      <ProseSection title="Reclamaciones">
        Si consideras que no hemos tratado tus datos correctamente, tienes
        derecho a presentar una reclamación ante la Agencia Española de
        Protección de Datos (AEPD), la autoridad de control competente en
        España.
      </ProseSection>
    </div>
  );
}
