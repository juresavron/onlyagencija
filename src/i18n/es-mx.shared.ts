import type { enShared } from "./en.shared";

// Mexican Spanish (es-MX) translations for the SHARED area — identical keys
// to en.shared (enforced by the Record type below). Country-neutral: no
// country/city names in strings; country flavor lives in the content pack.
// Machine-drafted; MUST be reviewed by a native speaker before launch
// (launch gate).
export const esMxShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — inicio",
  "shared.header.mainNav": "Navegación principal",
  "shared.header.mobileNav": "Navegación móvil",
  "shared.header.openMenu": "Abrir menú",
  "shared.header.closeMenu": "Cerrar menú",
  "shared.addProfile": "Agregar perfil",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — un directorio de creadoras {demonym} de OnlyFans por ciudad y categoría.",
  "shared.footer.colDirectory": "Directorio",
  "shared.footer.linkAllCreators": "Todas las creadoras",
  "shared.footer.linkByCity": "Creadoras por ciudad",
  "shared.footer.linkNew": "Creadoras nuevas",
  "shared.footer.linkPopular": "Creadoras populares",
  "shared.footer.colCities": "Creadoras por ciudad",
  "shared.footer.comingSoon": "Muy pronto",
  "shared.footer.colLegal": "Legal",
  "shared.footer.linkTerms": "Términos de uso",
  "shared.footer.linkPrivacy": "Privacidad",
  "shared.footer.linkDmca": "DMCA / Reportes",
  "shared.footer.copyright":
    "© {year} {site} — un directorio independiente. No tenemos afiliación oficial con la plataforma.",
  "shared.footer.backToTop": "Volver arriba",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Verificación de edad",
  "shared.ageGate.title": "¿Tienes 18 años o más?",
  "shared.ageGate.body1": "El contenido que estás a punto de ver es ",
  "shared.ageGate.bodyEmphasis": "solo para adultos",
  "shared.ageGate.body2":
    ". Al continuar confirmas que tienes al menos 18 años.",
  "shared.ageGate.confirm": "Tengo 18+ — continuar",
  "shared.ageGate.cancel": "Cancelar",
  "shared.ageGate.remember":
    "Recordaremos tu confirmación en este dispositivo.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "En vivo",
  "shared.activity.openedOf": "Alguien entró al OnlyFans de {name}",
  "shared.activity.subscribedOne": "Alguien se suscribió a {name}",
  "shared.activity.subscribedMany": "{count} personas se suscribieron a {name}",
  "shared.activity.cta": "Suscríbete tú también",
  "shared.activity.eyebrowSubs": "Nuevos suscriptores",
  "shared.activity.eyebrowFeatured": "Destacada",
  "shared.activity.featuredMsg": "Descubre a {name} en OnlyFans",
  "shared.activity.ctaPrice": "Suscríbete · {price}",
  "shared.activity.ctaTrial": "Prueba gratis",
  "shared.activity.ctaView": "Ver su OnlyFans",
  "shared.activity.verified": "Enlace del perfil comprobado",
  "shared.activity.pillAria": "Mostrar notificación",
  "shared.activity.justNow": "Ahora",
  "shared.activity.minAgo": "En la última hora",
  "shared.activity.hoursAgo": "Hace unas horas",
  "shared.activity.dismiss": "Ocultar notificaciones",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Nombre / alias",
  "shared.submit.form.namePlaceholder": "María K.",
  "shared.submit.form.handle": "@ handle",
  "shared.submit.form.handlePlaceholder": "@mariaonlyfans",
  "shared.submit.form.instagram": "Instagram (opcional)",
  "shared.submit.form.instagramPlaceholder": "@mariainstagram",
  "shared.submit.form.tiktok": "TikTok (opcional)",
  "shared.submit.form.tiktokPlaceholder": "@mariatiktok",
  "shared.submit.form.email": "Correo electrónico",
  "shared.submit.form.emailPlaceholder": "tu@correo.com",
  "shared.submit.form.messenger": "WhatsApp o Telegram",
  "shared.submit.form.messengerPlaceholder": "@usuario o número de teléfono",
  "shared.submit.form.city": "Ciudad",
  "shared.submit.form.cityPlaceholder": "Tu ciudad",
  "shared.submit.form.about": "Sobre ti / tu contenido",
  "shared.submit.form.aboutPlaceholder":
    "Una breve descripción de tu perfil y tu contenido…",
  "shared.submit.validation.nameMin":
    "El nombre debe tener al menos 2 caracteres",
  "shared.submit.validation.handle": "Escribe tu handle",
  "shared.submit.validation.email": "Correo electrónico no válido",
  "shared.submit.validation.messenger":
    "Ingresa un número de WhatsApp o un usuario de Telegram",
  "shared.messenger.private":
    "Únicamente para contactarte; nunca aparece en el sitio.",
  "shared.submit.validation.messageMin":
    "El mensaje debe tener al menos 10 caracteres",
  "shared.submit.subject": "Envío de perfil: @{handle}",
  "shared.submit.bodyHandle": "Handle de la creadora",
  "shared.submit.bodyCity": "Ciudad",
  "shared.submit.error":
    "Algo salió mal al enviar. Inténtalo de nuevo, por favor.",
  "shared.submit.success.title": "¡Gracias por tu envío!",
  "shared.submit.success.text":
    "Revisaremos tu perfil y te contactaremos lo antes posible.",
  "shared.submit.success.again": "Hacer otro envío",
  "shared.submit.sending": "Enviando…",
  "shared.submit.send": "Enviar solicitud",
  "shared.submit.consent":
    "Al enviar aceptas que podamos contactarte al correo que nos proporcionaste.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Te respondemos a {email} o al WhatsApp o Telegram que nos dejaste.",
  "shared.reply.spam":
    "Revisa también tu carpeta de spam: a veces ahí cae nuestra respuesta.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Selecciona…",
  "shared.multiSelect.searchPlaceholder": "Buscar…",
  "shared.multiSelect.loading": "Cargando…",
  "shared.multiSelect.noOptions": "No hay opciones.",
  "shared.multiSelect.noResults": "Sin resultados.",
  "shared.multiSelect.removeAria": "Quitar {label}",
  "shared.multiSelect.emptyHint": "Aún no se han agregado opciones.",
  "shared.multiSelect.manageList": "Administrar lista",

  // ----- Image upload -----
  "shared.upload.notImage": "El archivo debe ser una imagen",
  "shared.upload.reloadFailed":
    "No se pudo volver a cargar la imagen para recortarla (CORS).",
  "shared.upload.notSignedIn":
    "No has iniciado sesión — inicia sesión como administrador.",
  "shared.upload.noPermission":
    "No tienes permiso para subir archivos. Checa que tu cuenta sea de administrador.",
  "shared.upload.genericError": "Error al subir",
  "shared.upload.removeImage": "Quitar imagen",
  "shared.upload.dropFile": "Suelta el archivo…",
  "shared.upload.dragOrUpload": "Arrastra y suelta o sube un archivo",
  "shared.upload.uploading": "Subiendo…",
  "shared.upload.replaceImage": "Reemplazar imagen",
  "shared.upload.uploadImage": "Subir imagen",
  "shared.upload.editCrop": "Editar recorte",
  "shared.upload.hint":
    "Abre el editor de recorte — ves exactamente lo que se mostrará. Se guarda como WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Foto de perfil (4:5)",
  "shared.cropper.presetCover": "Imagen de portada (8:3)",
  "shared.cropper.loadError": "No se pudo cargar la imagen (¿CORS?)",
  "shared.cropper.canvasError": "El canvas no está disponible",
  "shared.cropper.encodeError": "Falló la codificación a WebP",
  "shared.cropper.title": "Recortar imagen",
  "shared.cropper.subtitle": "{preset} — salida {w}×{h} WebP",
  "shared.cropper.close": "Cerrar",
  "shared.dialog.close": "Cerrar",
  "shared.skipToContent": "Saltar al contenido",
  "shared.cropper.zoom": "Zoom",
  "shared.cropper.reset": "Restablecer",
  "shared.cropper.dragHint":
    "Arrastra la imagen para moverla; usa la rueda del mouse o el control deslizante para hacer zoom.",
  "shared.cropper.preview": "Vista previa",
  "shared.cropper.previewCard": "Tarjeta en la lista",
  "shared.cropper.previewAvatar": "Avatar en el perfil",
  "shared.cropper.previewMobileHero": "Portada en celular",
  "shared.cropper.previewDesktopHero": "Portada en escritorio",
  "shared.cropper.cancel": "Cancelar",
  "shared.cropper.saving": "Guardando…",
  "shared.cropper.save": "Guardar recorte",
  "shared.cropper.error": "Error",

  // ----- Root 404 -----
  "shared.notFound.title": "Página no encontrada",
  "shared.notFound.text":
    "La página que buscas no existe o se movió. Busca en el directorio o sigue explorando aquí abajo.",
  "shared.notFound.searchPlaceholder": "Buscar creadoras…",
  "shared.notFound.searchAria": "Buscar creadoras",
  "shared.notFound.search": "Buscar",
  "shared.notFound.allCreators": "Todas las creadoras",

  // ----- Root error screen -----
  "shared.error.title": "La página no se pudo cargar",
  "shared.error.text":
    "Algo salió mal. Inténtalo de nuevo o regresa al inicio.",
  "shared.error.retry": "Intentar de nuevo",
  "shared.error.backHome": "Volver al inicio",
};
