// TODO(legal): Machine-drafted Mexican-Spanish adaptation — native-speaker
// AND legal review (LFPDPPP — Ley Federal de Protección de Datos Personales
// en Posesión de los Particulares) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Mexico — privacy-policy body (Mexican Spanish). */
export function PrivacyBodyMx() {
  return (
    <div className="space-y-5">
      <ProseSection title="Responsable del tratamiento">
        MexicoFans es el responsable del tratamiento de los datos personales que
        se recaban a través de este sitio, en términos de la Ley Federal de
        Protección de Datos Personales en Posesión de los Particulares
        (LFPDPPP). Puedes contactarnos por el{" "}
        <Link to="/contact" className="text-primary hover:underline">
          formulario del sitio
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
      <ProseSection title="Qué datos recabamos">
        Únicamente los datos que tú nos compartes de manera voluntaria por los
        formularios de “
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>
        ” y “Agregar perfil”: nombre, correo electrónico y el contenido de tu
        mensaje. No pedimos datos financieros ni documentos de identidad para
        navegar el directorio.
      </ProseSection>
      <ProseSection title="Para qué usamos tus datos">
        Tus datos se utilizan solamente para responder a tu solicitud y para
        administrar el directorio. No vendemos, rentamos ni transferimos tus
        datos personales a terceros, salvo obligación legal.
      </ProseSection>
      <ProseSection title="Cookies">
        Usamos cookies estrictamente necesarias (por ejemplo, para recordar la
        verificación de mayoría de edad 18+) y estadísticas básicas de visitas.
        Puedes borrarlas o bloquearlas desde la configuración de tu navegador en
        cualquier momento.
      </ProseSection>
      <ProseSection title="Tus derechos ARCO">
        Conforme a la LFPDPPP tienes derecho de Acceso, Rectificación,
        Cancelación y Oposición (derechos ARCO) sobre tus datos personales, así
        como a revocar el consentimiento que nos hayas otorgado. Envía tu
        solicitud por la página de{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>{" "}
        y te responderemos en los plazos que marca la ley.
      </ProseSection>
      {/* RETENTION-SECTION — GDPR Art. 13(2)(a) wants the storage period
          or the criteria for it, and this pack shipped without one while
          fifteen siblings had it. The page-view window is stated explicitly:
          it is the larger dataset and no pack gave it a bound. */}
      <ProseSection title="Cuánto tiempo conservamos los datos">
        Las solicitudes se conservan solo el tiempo necesario para atenderlas.
        Los datos asociados a un perfil publicado se conservan mientras el
        perfil siga en línea y se eliminan tras su retiro. Los registros de
        visitas se conservan un máximo de 24 meses y después se eliminan.
      </ProseSection>
    </div>
  );
}
