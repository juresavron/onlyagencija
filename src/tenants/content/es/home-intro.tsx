import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroEs() {
  return (
    <>
      <p>
        {
          "OnlyFans España en EspañolaFans: un directorio independiente con una selección de perfiles públicos. Compara las cuentas por categoría, ciudad indicada y precio, y consulta el perfil oficial para conocer la oferta actual."
        }
      </p>
      <p>
        {
          "Las páginas de ciudades agrupan perfiles por la ubicación registrada. Una ubicación no declarada queda sin especificar. También pueden aparecer perfiles internacionales destacados; una ficha no acredita nacionalidad ni residencia."
        }
      </p>
      <p>
        {
          "Los precios son orientativos y están en dólares estadounidenses (USD). Comprueba la cuenta oficial antes de suscribirte: las tarifas y ofertas pueden cambiar. Una prueba gratuita temporal no es una suscripción gratuita permanente; los extras pueden tener coste."
        }
      </p>
      <p>
        {
          "Consultar el directorio es gratis y está reservado a mayores de 18 años. Las suscripciones y los pagos se gestionan en la plataforma externa."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Proponer un perfil"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Cómo funciona el directorio"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Condiciones de uso"}
        </Link>
      </p>
    </>
  );
}
