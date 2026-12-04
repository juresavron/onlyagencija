import type { enMarketing } from "./en.marketing";

// Spanish (Spain) catalog for the MARKETING area — identical keys to
// en.marketing.ts (enforced by the Record type below). Machine-drafted
// Castilian Spanish in the informal "tú" register; MUST be reviewed by a
// native speaker before launch (launch gate). Tenant-injected {country} and
// {demonym} placeholders carry the country flavor (e.g. "España"/"españolas");
// long-form copy still lives in per-tenant content packs.
export const esMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — directorio de creadoras {demonym} | {site}",
  "home.meta.description":
    "OnlyFans {country} — Consulta descripciones, precios y enlaces disponibles. Busca perfiles por nombre, categoría o ciudad.",
  "home.meta.collectionName": "OnlyFans {country} — Directorio de perfiles",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Directorio",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Busca perfiles por nombre, categoría o ciudad. Consulta descripciones, precios y enlaces disponibles.",
  "home.hero.searchPlaceholder": "Nombre, usuario o categoría…",
  "home.hero.searchLabel": "Buscar",
  "home.hero.searchSubmit": "Buscar",
  "home.hero.quickPick": "Sugerencias rápidas:",
  "home.hero.allCities": "todas las ciudades →",
  "home.stats.creators": "Creadoras",
  "home.stats.cities": "Ciudades",
  "home.stats.verified": "Verificadas",
  "home.stats.trending": "En tendencia",

  // ----- Homepage: sections -----
  "home.viewAll": "Ver todas",
  "home.trending.eyebrow": "Recomendados",
  "home.trending.title": "Recomendados",
  "home.trending.subtitle":
    "Perfiles recomendados, incluidas posiciones promocionadas.",
  "home.featured.eyebrow": "Directorio",
  "home.featured.title": "Perfiles de creadoras",
  "home.featured.subtitle":
    "Perfiles recomendados, incluidas posiciones promocionadas.",
  "home.featured.empty": "Aún no hay perfiles publicados.",
  "home.featured.openDirectory": "Abrir el directorio completo",
  "home.cities.eyebrow": "Ciudades",
  "home.cities.title": "Por ciudad",
  "home.cities.subtitle": "Busca perfiles por nombre, categoría o ciudad.",
  "home.cities.allCities": "Todas las ciudades",
  "home.cities.cityLabel": "Ciudad",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Por qué {site}",
  "home.why.title": "Directorio de perfiles",
  "home.why.subtitle": "Busca perfiles por nombre, categoría o ciudad.",
  "home.why.card1.title": "{count}+ perfiles",
  "home.why.card1.text":
    "Consulta descripciones, precios y enlaces disponibles.",
  "home.why.card1.titleEmpty": "Perfiles de creadoras",
  "home.why.card2.title": "Detalles de los perfiles",
  "home.why.card2.text":
    "Comprueba los datos actuales en la página oficial de la creadora.",
  "home.why.card3.title": "Añade tu perfil",
  "home.why.card3.text": "Sugiere un perfil o una corrección.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Añade tu perfil",
  "home.cta.text": "Sugiere un perfil o una corrección.",
  "home.cta.submit": "Enviar perfil",
  "home.cta.readFaq": "Leer las preguntas frecuentes",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "Sobre el directorio",
  "home.intro.title": "OnlyFans {country} — Directorio de perfiles",
  "home.intro.citiesTitle": "Explora por ciudad",

  // ----- FAQ page -----
  "faq.meta.title": "OnlyFans {country} — preguntas frecuentes (FAQ) | {site}",
  "faq.meta.description":
    "FAQ de OnlyFans {country} — respuestas a las preguntas más habituales sobre las creadoras {demonym} de OnlyFans, los pagos y el directorio de {site}.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Preguntas frecuentes",
  "faq.lead":
    "Todo lo que quieres saber sobre la escena y el directorio de {site}.",
  "faq.more.question": "¿Tienes otra pregunta?",
  "faq.more.contact": "Escríbenos",

  // ----- Contact page -----
  "contact.meta.title": "Contacto — {site}",
  "contact.meta.description":
    "Envíanos un mensaje. Colaboraciones, altas de perfil o dudas — el equipo de {site} responde lo antes posible.",
  "contact.title": "Contacta con nosotros",
  "contact.lead":
    "¿Dudas, colaboración o quieres proponer un perfil? Escríbenos y te responderemos lo antes posible.",
  "contact.success.title": "¡Gracias por tu mensaje!",
  "contact.success.text":
    "Hemos recibido tu mensaje y te responderemos lo antes posible.",
  "contact.success.again": "Enviar otro",
  "contact.form.name": "Nombre completo",
  "contact.form.namePlaceholder": "María García",
  "contact.form.email": "Email",
  "contact.form.emailPlaceholder": "tu@email.com",
  "contact.form.messenger": "WhatsApp o Telegram",
  "contact.form.messengerPlaceholder": "@usuario o número de teléfono",
  "contact.form.subject": "Asunto (opcional)",
  "contact.form.subjectPlaceholder": "Colaboración, alta de perfil, duda…",
  "contact.form.message": "Mensaje",
  "contact.form.messagePlaceholder": "Tu mensaje…",
  "contact.form.sending": "Enviando...",
  "contact.form.send": "Enviar mensaje",
  "contact.form.consent":
    "Al enviar el mensaje aceptas que podamos escribirte al email que nos facilitas.",
  "contact.validation.nameMin": "El nombre debe tener al menos 2 caracteres",
  "contact.validation.email": "Dirección de email no válida",
  "contact.validation.messenger":
    "Introduce un número de WhatsApp o un usuario de Telegram",
  "contact.validation.messageMin":
    "El mensaje debe tener al menos 10 caracteres",
  "contact.error.send": "Algo ha ido mal al enviar. Inténtalo de nuevo.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Añade tu perfil | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Sugiere un perfil o una corrección. {site}.",
  "addProfile.title": "Añade tu perfil",
  "addProfile.lead": "Sugiere un perfil o una corrección.",
  "addProfile.breadcrumb": "Añadir perfil",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Condiciones de uso — {site}",
  "terms.meta.description":
    "Condiciones de uso del directorio {site}. Solo para adultos (18+).",
  "terms.title": "Condiciones de uso",
  "terms.breadcrumb": "Condiciones",
  "terms.lastUpdated": "Última actualización: {year}.",
  "privacy.meta.title": "Política de privacidad — {site}",
  "privacy.meta.description":
    "Política de privacidad del directorio {site} — qué datos recogemos y cómo los usamos (RGPD).",
  "privacy.title": "Política de privacidad",
  "privacy.breadcrumb": "Privacidad",
  "privacy.lead": "Conforme al RGPD y a la legislación vigente.",
  "dmca.meta.title": "DMCA y denuncias de contenido — {site}",
  "dmca.meta.description":
    "Cómo denunciar una infracción de derechos de autor (DMCA) o un perfil incorrecto en el directorio {site}.",
  "dmca.title": "DMCA y denuncias",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: el resumen del sitio que leen los asistentes de IA -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} es un directorio independiente de perfiles de OnlyFans. Navegación gratuita, solo para mayores de 18 años y sin afiliación con OnlyFans.",
  "llms.pricingNote":
    "Los precios de suscripción se muestran en dólares estadounidenses porque OnlyFans cobra en USD en todo el mundo; tu banco hace la conversión al pagar.",
  "llms.sectionMain": "Principal",
  "llms.sectionCities": "Creadoras por ciudad",
  "llms.sectionLegal": "Legal",
  "llms.sectionMachine": "Legible por máquinas",
  "llms.linkCreators": "Perfiles de creadoras",
  "llms.linkCities": "explora creadoras por ciudad",
  "llms.linkBest": "Perfiles recomendados, incluidas posiciones promocionadas.",
  "llms.linkFree": "creadoras con prueba gratuita o suscripción gratis",
  "llms.linkNew": "los perfiles más recientes del directorio",
  "llms.linkAddProfile": "cómo se incluye a una creadora",
  "llms.linkFaq": "cómo funciona el directorio, los precios y la legalidad",
  "llms.linkContact": "escribe al equipo",
  "llms.linkSitemap":
    "todas las páginas indexables con su fecha de última modificación",
  "llms.profileCount": "{count} perfiles en {cities} ciudades",
  "llms.updated": "Última actualización: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Se guarda en esta pestaña hasta 24 horas. Evita dispositivos compartidos.",
  "advertise.newOrder": "Nuevo pedido",
  "advertise.meta.title": "Promociona tu perfil | {site}",
  "advertise.meta.description":
    "Destaca tu perfil de OnlyFans en nuestra red de directorios por país.",
  "advertise.stepper.aria": "Progreso del pedido",
  "advertise.stepper.s1": "Elige el tipo",
  "advertise.stepper.s2": "Elige el paquete",
  "advertise.stepper.s3": "Tus datos",
  "advertise.stepper.s4": "Listo",
  "advertise.s1.title": "Promociona tu perfil",
  "advertise.s1.intro":
    "Destaca en nuestra red de {count} directorios por país. Cuéntanos quién eres para mostrarte los paquetes adecuados.",
  "advertise.s1.soloTitle": "Creadora independiente",
  "advertise.s1.soloText":
    "Quiero hacer crecer mi propio perfil y mi base de suscriptores.",
  "advertise.s1.soloCta": "Soy creadora",
  "advertise.s1.agencyTitle": "Agencia",
  "advertise.s1.agencyText":
    "Gestiono varias creadoras y quiero visibilidad para mi equipo. Desde {price}.",
  "advertise.s1.agencyCta": "Soy una agencia",
  "advertise.s1.freeLead": "¿Solo quieres un listado gratuito sin promoción?",
  "advertise.s1.freeLink": "Envía tu perfil",
  "advertise.s2.title": "Elige tu paquete",
  "advertise.s2.intro":
    "Cada paquete es visibilidad que gestionamos nosotros mismos: listados destacados, la tarjeta de notificaciones en vivo, prioridad en el ranking e informes de tráfico reales. Pago único, 30 días de duración — renueva si te funciona.",
  "advertise.s2.popular": "El más popular",
  "advertise.s2.choose": "Elegir {name}",
  "advertise.s2.honesty":
    "Vendemos visibilidad en nuestra propia red — no prometemos posiciones en Google ni números de suscriptores, porque nadie puede. A cambio recibes las cifras reales que produjo tu campaña.",
  "advertise.pkg.starter.tagline": "1 sitio de país · 30 días",
  "advertise.pkg.starter.i1":
    "Listado destacado en 1 sitio de país a tu elección",
  "advertise.pkg.starter.i2":
    "Promoción en la tarjeta de notificaciones en vivo del sitio",
  "advertise.pkg.starter.i3":
    "Posición prioritaria en el ranking de las mejores",
  "advertise.pkg.starter.i4":
    "Informe de tráfico: vistas de perfil y clics a OnlyFans reales",
  "advertise.pkg.professional.tagline": "Hasta 5 sitios de país · 30 días",
  "advertise.pkg.professional.i1": "Todo lo de Starter, en hasta 5 sitios",
  "advertise.pkg.professional.i2":
    "Texto de perfil redactado por país, en el idioma local",
  "advertise.pkg.professional.i3":
    "Promoción en notificaciones en vivo en los 5 sitios",
  "advertise.pkg.professional.i4":
    "Primera posición en las sugerencias de creadoras similares",
  "advertise.pkg.professional.i5": "Informe de tráfico por sitio",
  "advertise.pkg.elite.tagline": "Toda la red · 30 días",
  "advertise.pkg.elite.i1":
    "Destacada en todos los sitios de país activos de la red",
  "advertise.pkg.elite.i2":
    "Tratamiento completo: trending, sugerencias, notificaciones",
  "advertise.pkg.elite.i3": "Texto de perfil para cada país en su idioma",
  "advertise.pkg.elite.i4": "Informes de tráfico semanales",
  "advertise.pkg.elite.i5": "Línea directa con el operador",
  "advertise.s3.title": "Tus datos",
  "advertise.s3.introSolo": "Dinos cómo contactarte y qué perfil promocionar.",
  "advertise.s3.introAgency":
    "Cuéntanos sobre tu equipo y armaremos un paquete a medida.",
  "advertise.form.name": "Nombre",
  "advertise.form.email": "Email",
  "advertise.form.messenger": "WhatsApp o Telegram",
  "advertise.form.messengerPlaceholder": "@usuario o número de teléfono",
  "advertise.form.handleSolo": "Handle de OnlyFans o URL del perfil",
  "advertise.form.handleAgency": "Perfiles de OnlyFans a promocionar",
  "advertise.form.handlePlaceholder": "@tuhandle",
  "advertise.form.notes": "¿Algo que debamos saber? (opcional)",
  "advertise.form.notesPhSolo": "Sitios de país preferidos, fecha de inicio…",
  "advertise.form.notesPhAgency": "Cuántas creadoras, qué países…",
  "advertise.form.errName": "Escribe tu nombre",
  "advertise.form.errEmail": "Escribe un email válido",
  "advertise.form.errMessenger":
    "Introduce un número de WhatsApp o un usuario de Telegram",
  "advertise.form.errHandle":
    "Escribe el handle de OnlyFans o la URL del perfil a promocionar",
  "advertise.form.submit": "Realizar pedido",
  "advertise.form.invoiceNote":
    "No pagas ahora. Enviamos instrucciones de pago por correo en 24 horas. Los 30 días empiezan tras confirmar el pago y la publicación.",
  "advertise.form.errRate":
    "Demasiados envíos ahora mismo — inténtalo de nuevo en unos minutos.",
  "advertise.form.errGeneric":
    "Algo salió mal. Inténtalo de nuevo o usa el formulario de contacto.",
  "advertise.sum.title": "Resumen del pedido",
  "advertise.sum.type": "Tipo",
  "advertise.sum.package": "Paquete",
  "advertise.sum.payment": "Pago",
  "advertise.sum.paymentValue": "Único · por factura",
  "advertise.sum.total": "Total",
  "advertise.sum.from": "desde {price}",
  "advertise.sum.change": "Cambiar paquete",
  "advertise.s4.title": "Pedido recibido",
  "advertise.s4.text1":
    "¡Gracias, {name}! Te enviaremos instrucciones de pago en 24 horas a ",
  "advertise.s4.text2":
    " en 24 horas. Los 30 días empiezan tras confirmar el pago y la publicación.",
  "advertise.stepper.profile": "Tu perfil",
  "advertise.s3.continue": "Continuar",
  "advertise.p.title": "Tu perfil",
  "advertise.p.intro":
    "Esto es lo que se publica el día que se confirma tu pago — sin correos de ida y vuelta, sin esperas. Lo que dejes en blanco lo sacamos nosotros de tu página de OnlyFans.",
  "advertise.p.optional": "Opcional",
  "advertise.p.photos": "Fotos",
  "advertise.p.photosHelp":
    "Sube cualquier imagen: tú la recortas aquí y nosotros la convertimos y le ajustamos el tamaño.",
  "advertise.p.photo": "Foto de perfil",
  "advertise.p.cover": "Foto de portada",
  "advertise.p.basics": "Sobre ti",
  "advertise.p.displayName": "Nombre del perfil",
  "advertise.p.displayNamePh": "El nombre que aparece en tu perfil",
  "advertise.p.age": "Edad",
  "advertise.p.city": "Ciudad",
  "advertise.p.cityPh": "Dónde vives",
  "advertise.p.bio": "Descripción breve",
  "advertise.p.bioPh":
    "Unas frases con tus palabras: qué publicas, tu estilo, qué se lleva quien se suscribe.",
  "advertise.p.languages": "Idiomas que hablas",
  "advertise.p.categories": "Categorías",
  "advertise.p.socials": "Tus otros perfiles",
  "advertise.p.socialsHelp":
    "Se enlazan desde tu perfil, para que el tráfico que te mandamos siga trabajando para ti.",
  "advertise.p.stats": "Tu página de OnlyFans",
  "advertise.p.statsHelp":
    "Directo de tu perfil. Salta lo que no te apetezca buscar: ya lo completamos nosotros.",
  "advertise.p.price": "Precio de suscripción (USD / mes)",
  "advertise.p.joined": "En OnlyFans desde",
  "advertise.p.subscribers": "Suscriptores",
  "advertise.p.likes": "Me gusta",
  "advertise.p.posts": "Publicaciones",
  "advertise.p.media": "Fotos y vídeos",
  "advertise.p.freeTrial": "Ofrezco prueba gratuita",
  "advertise.p.errPhoto": "Añade una foto de perfil",
  "advertise.p.errCover": "Añade una foto de portada",
  "advertise.p.errName": "Escribe el nombre de tu perfil",
  "advertise.p.errAge": "Tienes que ser mayor de 18 años",
  "advertise.p.errCity": "Escribe tu ciudad",
  "advertise.p.errBio": "Escribe un par de frases sobre ti",
  "advertise.p.back": "Atrás",
  "advertise.p.consent":
    "Al hacer el pedido confirmas que tienes 18 años o más, que las fotos son tuyas y que podemos publicarlas en nuestros sitios.",
};
