import type { enDirectory } from "./en.directory";

// Spanish (Spain) catalog for the DIRECTORY area — identical keys to
// en.directory.ts (enforced by the Record type below). Machine-drafted
// Castilian Spanish; MUST be reviewed by a native speaker before launch
// (launch gate). Tenant-injected {country}/{demonym} placeholders carry the
// country flavor; {city} interpolates tenant city names, so phrases use the
// preposition-safe "de {city}" construct throughout.
export const esDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Aún no hay perfiles publicados.",
  "dir.empty.launchBody": "Sugiere un perfil o una corrección.",
  "dir.creators.metaTitle":
    "OnlyFans {country} — Perfiles de creadoras | {site}",
  "dir.creators.metaDesc":
    "Explora el directorio completo de {site}. Filtra perfiles de OnlyFans {country} por nombre, ciudad o categoría y compara los precios disponibles.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Perfiles de creadoras",
  "dir.creators.lead": "{count} resultados en el directorio de {site}.",
  "dir.search.placeholder": "Busca por nombre, usuario o categoría…",
  "dir.search.label": "Buscar creadoras",
  "dir.search.clear": "Borrar búsqueda",
  "dir.sort.label": "Ordenar",
  "dir.sort.popular": "Recomendados",
  "dir.sort.new": "Más recientes",
  "dir.sort.priceAsc": "Precio: de menor a mayor",
  "dir.sort.priceDesc": "Precio: de mayor a menor",
  "dir.sort.alpha": "Alfabético",
  "dir.filter.city": "Ciudad",
  "dir.filter.category": "Categoría",
  "dir.filter.all": "Todas",
  "dir.filter.searchTerm": "«{q}»",
  "dir.filter.clearAll": "Borrar todo",
  "dir.results.one": "{count} resultado",
  "dir.results.many": "{count} resultados",
  "dir.empty.title": "Sin resultados",
  "dir.empty.body":
    "Prueba con otro término, otra ciudad u otra categoría — o borra todos los filtros.",
  "dir.empty.reset": "Restablecer filtros",
  "dir.backHome": "Volver al inicio",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Creadoras por ciudad | {site}",
  "dir.cities.metaDesc":
    "Busca perfiles por nombre, categoría o ciudad. Consulta descripciones, precios y enlaces disponibles.",
  "dir.cities.h1": "Creadoras por ciudad",
  "dir.cities.lead": "Explora creadoras por ubicación.",
  "dir.cities.empty": "Aún no hay perfiles publicados.",
  "dir.cities.profiles": "perfiles",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} perfiles publicados para {city} en {site}. Consulta descripciones, precios y enlaces disponibles.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} perfiles publicados para {city} en {site}. Consulta descripciones, precios y enlaces disponibles. Comprueba los datos actuales en la página oficial de la creadora.",
  "dir.city.sectionTitle": "Perfiles de creadoras",
  "dir.city.notFound": "Ciudad no encontrada",
  "dir.city.emptyTitle": "Aún no hay perfiles publicados.",
  "dir.city.emptyBody":
    "Aún no hay perfiles publicados. Sugiere un perfil o una corrección.",
  "dir.city.addProfile": "Añade tu perfil",
  "dir.city.allCities": "Ver todas las ciudades",
  "dir.city.meanwhileTitle": "Mientras tanto, descubre a estas creadoras",
  "dir.city.allCreators": "Todas las creadoras",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Consulta descripciones, precios y enlaces disponibles. {site}.",
  "dir.category.h1": "{category} — Perfiles de creadoras",
  "dir.category.lead":
    "{count} perfiles de {category} en el directorio de {site}.",
  "dir.category.empty": "Aún no hay perfiles publicados.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Gratis | {site}",
  "dir.free.metaDesc":
    "Gratis — Consulta descripciones, precios y enlaces disponibles. Comprueba los datos actuales en la página oficial de la creadora.",
  "dir.free.h1": "Gratis — Perfiles de creadoras",
  "dir.free.lead":
    "{count} creadoras con prueba gratuita o suscripción gratis.",
  "dir.free.empty": "No hay perfiles gratuitos publicados actualmente.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Últimas incorporaciones al directorio | {site}",
  "dir.new.metaDesc":
    "Últimas incorporaciones al directorio — {site}. Consulta descripciones, precios y enlaces disponibles.",
  "dir.new.h1": "Últimas incorporaciones al directorio",
  "dir.new.lead": "Las últimas incorporaciones al directorio de {site}.",
  "dir.new.addedOn": "Añadida el {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: cómo elegir los mejores perfiles | {site}",
  "dir.best.metaDesc":
    "Compara precios, enlaces oficiales y criterios para elegir perfiles. Las recomendaciones incluyen posiciones promocionadas.",
  "dir.best.h1": "OnlyFans {country}: cómo elegir los mejores perfiles",
  "dir.best.lead": "Nuestra selección de {count} perfiles en {site}.",
  "dir.best.methodology":
    "Las recomendaciones combinan selección editorial, posiciones pagadas y estadísticas públicas de los perfiles.",
  "dir.best.criterion":
    "Las recomendaciones combinan selección editorial, posiciones pagadas y estadísticas públicas de los perfiles.",
  "dir.best.rank": "Puesto {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} perfiles en el directorio {site}.",

  // ----- Creator card -----
  "dir.card.trending": "Destacado",
  "dir.card.free": "Gratis",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Enlace del perfil comprobado",
  "dir.card.viewProfile": "Ver perfil",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: perfil, información de suscripción y enlaces en {site}.",
  "profile.metaDesc.noCity":
    "{name}: perfil, información de suscripción y enlaces en {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Perfil no encontrado",
  "profile.loading": "Cargando…",
  "profile.breadcrumbAria": "Ruta de navegación",
  "profile.free": "Gratis",
  "profile.perMonth": "/mes",
  "profile.cta": "Contenido exclusivo",
  "profile.cta.free": "Contenido exclusivo · Gratis",
  "profile.cta.withPrice": "Contenido exclusivo · {price}",
  "profile.trialLabel": "Prueba gratuita",
  "profile.price.recordedNotice":
    "Precio indicado; confirma el precio actual y las condiciones de prueba en la cuenta oficial.",
  "profile.fact.checkedOn": "Comprobado el {date}.",
  "profile.fact.source": "Fuente",
  "profile.subscriptionLabel": "Suscripción mensual",
  "profile.stats.subscribers": "Suscriptores",
  "profile.stats.likes": "Me gusta",
  "profile.stats.posts": "Publicaciones",
  "profile.stats.media": "Multimedia",
  "profile.stats.response": "Respuesta",
  "profile.stats.languages": "Idiomas",
  "profile.stats.activeSince": "Activa desde",
  "profile.stats.undisclosed": "No disponible",
  "profile.linkSoon": "Enlace disponible próximamente",
  "profile.external": "Se abre en una plataforma externa",
  "profile.share": "Compartir",
  "profile.shareProfile": "Compartir perfil",
  "profile.copied": "Copiado",
  "profile.linkCopied": "Enlace copiado",
  "profile.about": "Sobre la creadora",
  "profile.bio.fallback":
    "{name}: perfil, información de suscripción y enlaces en {site}.",
  "profile.bio.speaks": ", habla {languages}",
  "profile.report": "Denunciar perfil",
  "profile.report.subject": "Denuncia de perfil: {name}",
  "profile.report.message": "Perfil: {url}",
  "profile.removal": "Solicitar eliminación",
  "profile.removal.subject": "Solicitud de eliminación de perfil: {name}",
  "profile.removal.confirm":
    "Soy la persona que aparece o su representante autorizada.",
  "profile.removal.intro":
    "Confirma tu identidad y revisaremos y eliminaremos este perfil. Las solicitudes verificadas se gestionan en 48 horas.",
  "profile.removal.message":
    "Solicito la eliminación de este perfil: {url}. Confirmo que soy la persona que aparece o su representante autorizada.",
  "profile.similar.discover": "Descubre",
  "profile.similar.moreFrom": "Más de {city}",
  "profile.similar.popular": "Recomendados",
  "profile.similar.title": "Creadoras similares",
  "profile.similar.seeAll": "Ver todas",
  "profile.verifiedPage": "Enlace del perfil comprobado",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "desde {year}",
  "profile.age": "{age} años",
};
