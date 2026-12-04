// TODO(legal): Machine-drafted Spanish adaptation — native-speaker AND legal
// review required before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Spain — terms-of-use body (European Spanish). */
export function TermsBodyEs() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Naturaleza del servicio">
        EspañolaFans es un directorio independiente que cataloga perfiles
        públicos de creadoras de la plataforma. No alojamos contenido para
        adultos de ningún tipo, no gestionamos pagos ni suscripciones y no
        intermediamos entre creadoras y suscriptores.
      </ProseSection>
      <ProseSection title="2. Acceso solo para mayores de edad">
        El acceso a EspañolaFans está reservado a personas mayores de 18 años.
        Al usar la web declaras que cumples ese requisito. Si no lo cumples,
        debes abandonar el sitio de inmediato.
      </ProseSection>
      <ProseSection title="3. Independencia">
        EspañolaFans no mantiene ninguna relación oficial con la plataforma ni
        con la sociedad Fenix International Limited. Las marcas citadas
        pertenecen a sus respectivos titulares y se mencionan únicamente con
        fines identificativos.
      </ProseSection>
      <ProseSection title="4. Contenido del directorio y enlaces externos">
        La información de las fichas (descripciones, categorías, precios
        orientativos) tiene carácter meramente informativo y puede quedar
        desactualizada. Al pulsar un enlace externo sales de EspañolaFans y
        pasas a regirte por los términos de la plataforma de destino.
      </ProseSection>
      <ProseSection title="5. Alta de perfiles">
        Al enviar una solicitud mediante el formulario «Añadir perfil»
        garantizas que eres la titular del perfil o que cuentas con autorización
        para usar los datos facilitados. Nos reservamos el derecho a rechazar o
        retirar cualquier ficha sin necesidad de justificación.
      </ProseSection>
      <ProseSection title="6. Limitación de responsabilidad">
        EspañolaFans no responde del contenido publicado en plataformas de
        terceros ni garantiza la exactitud, disponibilidad o vigencia de la
        información del directorio en cada momento. Usas la web bajo tu propia
        responsabilidad.
      </ProseSection>
      <ProseSection title="7. Cambios en estos términos">
        Podemos actualizar estos términos cuando sea necesario. La versión
        publicada en esta página es siempre la vigente, y seguir usando la web
        tras un cambio implica que lo aceptas.
      </ProseSection>
      <ProseSection title="8. Contacto">
        Para cualquier duda sobre estos términos, escríbenos desde la página{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>
        .
      </ProseSection>
    </div>
  );
}
