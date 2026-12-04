// TODO(legal): Machine-drafted Mexican-Spanish adaptation — native-speaker
// AND legal review required before launch. Not legal advice in its current
// form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Mexico — terms-of-use body (Mexican Spanish). */
export function TermsBodyMx() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Qué es MexicoFans">
        MexicoFans es un directorio mexicano independiente que cataloga perfiles
        públicos de creadoras de la plataforma OnlyFans. No tenemos relación
        oficial con la plataforma ni con su empresa operadora, y no alojamos
        ningún tipo de contenido para adultos en nuestros servidores.
      </ProseSection>
      <ProseSection title="2. Solo mayores de edad (18+)">
        El acceso al sitio está permitido únicamente a personas mayores de edad.
        Al entrar y navegar confirmas que tienes al menos 18 años cumplidos.
      </ProseSection>
      <ProseSection title="3. Uso del directorio">
        Toda la información publicada en MexicoFans (descripciones, imágenes y
        datos de perfil) tiene fines exclusivamente informativos. Al dar clic en
        una liga externa sales de nuestro sitio y quedas sujeto a los términos y
        condiciones de la plataforma de destino.
      </ProseSection>
      <ProseSection title="4. Alta de perfiles">
        Al enviar una solicitud por el formulario de “Agregar perfil” garantizas
        que la cuenta que registras es tuya y que tienes derecho a usar los
        datos y las imágenes que nos proporcionas.
      </ProseSection>
      <ProseSection title="5. Límites de responsabilidad">
        MexicoFans no se hace responsable del contenido de plataformas externas
        ni garantiza que la información del directorio esté completa o
        actualizada en todo momento. Los precios de las suscripciones los fija
        cada creadora en dólares (USD) y pueden variar con el tipo de cambio; el
        importe final en pesos depende de tu banco.
      </ProseSection>
      <ProseSection title="6. Contacto">
        Si tienes dudas sobre estos términos, escríbenos por la página de{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>
        .
      </ProseSection>
    </div>
  );
}
