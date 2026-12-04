import type { enShared } from "./en.shared";

// European Portuguese (pt-PT) catalog — SHARED area. Identical keys to
// en.shared (enforced by the Record type below). Country-neutral: country/city
// flavor lives in the tenant content pack, not here.
export const ptShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — início",
  "shared.header.mainNav": "Navegação principal",
  "shared.header.mobileNav": "Navegação móvel",
  "shared.header.openMenu": "Abrir menu",
  "shared.header.closeMenu": "Fechar menu",
  "shared.addProfile": "Adicionar perfil",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — um diretório de criadoras OnlyFans {demonym}, por cidade e categoria.",
  "shared.footer.colDirectory": "Diretório",
  "shared.footer.linkAllCreators": "Todas as criadoras",
  "shared.footer.linkByCity": "Criadoras por cidade",
  "shared.footer.linkNew": "Novas criadoras",
  "shared.footer.linkPopular": "Criadoras populares",
  "shared.footer.colCities": "Criadoras por cidade",
  "shared.footer.comingSoon": "Brevemente disponível",
  "shared.footer.colLegal": "Informação legal",
  "shared.footer.linkTerms": "Condições de utilização",
  "shared.footer.linkPrivacy": "Privacidade",
  "shared.footer.linkDmca": "DMCA / Denúncia",
  "shared.footer.copyright":
    "© {year} {site} — um diretório independente. Não estamos oficialmente associados à plataforma.",
  "shared.footer.backToTop": "Voltar ao topo",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Verificação de idade",
  "shared.ageGate.title": "Tem 18 anos ou mais?",
  "shared.ageGate.body1":
    "O conteúdo que está prestes a consultar destina-se a um público ",
  "shared.ageGate.bodyEmphasis": "estritamente adulto",
  "shared.ageGate.body2":
    ". Ao continuar, confirma que tem pelo menos 18 anos.",
  "shared.ageGate.confirm": "Tenho mais de 18 anos — continuar",
  "shared.ageGate.cancel": "Cancelar",
  "shared.ageGate.remember":
    "Memorizaremos a sua confirmação neste dispositivo.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Em direto",
  "shared.activity.openedOf": "Alguém entrou no OnlyFans de {name}",
  "shared.activity.subscribedOne": "Alguém subscreveu {name}",
  "shared.activity.subscribedMany": "{count} pessoas subscreveram {name}",
  "shared.activity.cta": "Subscreva também",
  "shared.activity.eyebrowSubs": "Novos subscritores",
  "shared.activity.eyebrowFeatured": "Em destaque",
  "shared.activity.featuredMsg": "Descubra {name} no OnlyFans",
  "shared.activity.ctaPrice": "Subscrever · {price}",
  "shared.activity.ctaTrial": "Experimentar grátis",
  "shared.activity.ctaView": "Ver o OnlyFans dela",
  "shared.activity.verified": "Ligação do perfil verificada",
  "shared.activity.pillAria": "Mostrar notificação",
  "shared.activity.justNow": "Agora",
  "shared.activity.minAgo": "Na última hora",
  "shared.activity.hoursAgo": "Há algumas horas",
  "shared.activity.dismiss": "Ocultar notificações",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Nome / pseudónimo",
  "shared.submit.form.namePlaceholder": "Maria S.",
  "shared.submit.form.handle": "@ utilizador",
  "shared.submit.form.handlePlaceholder": "@mariaonlyfans",
  "shared.submit.form.instagram": "Instagram (opcional)",
  "shared.submit.form.instagramPlaceholder": "@mariainstagram",
  "shared.submit.form.tiktok": "TikTok (opcional)",
  "shared.submit.form.tiktokPlaceholder": "@mariatiktok",
  "shared.submit.form.email": "E-mail",
  "shared.submit.form.emailPlaceholder": "voce@email.com",
  "shared.submit.form.messenger": "WhatsApp ou Telegram",
  "shared.submit.form.messengerPlaceholder":
    "@utilizador ou número de telefone",
  "shared.submit.form.city": "Cidade",
  "shared.submit.form.cityPlaceholder": "A sua cidade",
  "shared.submit.form.about": "Sobre si / os seus conteúdos",
  "shared.submit.form.aboutPlaceholder":
    "Uma breve descrição do seu perfil e dos seus conteúdos…",
  "shared.submit.validation.nameMin":
    "O nome deve conter pelo menos 2 caracteres",
  "shared.submit.validation.handle": "Introduza o seu utilizador",
  "shared.submit.validation.email": "Endereço de e-mail inválido",
  "shared.submit.validation.messenger":
    "Indica um número de WhatsApp ou um nome de utilizador do Telegram",
  "shared.messenger.private":
    "Usamos apenas para te contactar — nunca é mostrado no site.",
  "shared.submit.validation.messageMin":
    "A mensagem deve conter pelo menos 10 caracteres",
  "shared.submit.subject": "Submissão de perfil: @{handle}",
  "shared.submit.bodyHandle": "Utilizador da criadora",
  "shared.submit.bodyCity": "Cidade",
  "shared.submit.error":
    "Ocorreu um erro durante o envio. Por favor, tente novamente.",
  "shared.submit.success.title": "Obrigado pelo seu perfil!",
  "shared.submit.success.text":
    "Analisaremos o seu perfil e entraremos em contacto o mais rapidamente possível.",
  "shared.submit.success.again": "Enviar outro perfil",
  "shared.submit.sending": "A enviar…",
  "shared.submit.send": "Enviar perfil",
  "shared.submit.consent":
    "Ao enviar este formulário, aceita que o contactemos no endereço de e-mail indicado.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Respondemos para {email} ou para o WhatsApp ou Telegram que indicou.",
  "shared.reply.spam":
    "Verifique também a pasta de spam — a nossa resposta por vezes vai parar lá.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Selecionar…",
  "shared.multiSelect.searchPlaceholder": "Pesquisar…",
  "shared.multiSelect.loading": "A carregar…",
  "shared.multiSelect.noOptions": "Sem opções.",
  "shared.multiSelect.noResults": "Sem resultados.",
  "shared.multiSelect.removeAria": "Remover {label}",
  "shared.multiSelect.emptyHint": "Ainda não foi introduzida nenhuma opção.",
  "shared.multiSelect.manageList": "Gerir lista",

  // ----- Image upload -----
  "shared.upload.notImage": "O ficheiro deve ser uma imagem",
  "shared.upload.reloadFailed":
    "Não foi possível recarregar a imagem para recorte (CORS).",
  "shared.upload.notSignedIn":
    "Não tem sessão iniciada — inicie sessão como administrador.",
  "shared.upload.noPermission":
    "Não tem permissão para carregar ficheiros. Verifique se a sua conta é de administrador.",
  "shared.upload.genericError": "Falha no carregamento",
  "shared.upload.removeImage": "Remover imagem",
  "shared.upload.dropFile": "Largue o ficheiro…",
  "shared.upload.dragOrUpload": "Arraste e largue ou carregue",
  "shared.upload.uploading": "A carregar…",
  "shared.upload.replaceImage": "Substituir imagem",
  "shared.upload.uploadImage": "Carregar imagem",
  "shared.upload.editCrop": "Editar recorte",
  "shared.upload.hint":
    "Abre o editor de recorte — vê exatamente o que será apresentado. Guardado em formato WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Foto de perfil (4:5)",
  "shared.cropper.presetCover": "Imagem de capa (8:3)",
  "shared.cropper.loadError": "Não foi possível carregar a imagem (CORS?)",
  "shared.cropper.canvasError": "Canvas não disponível",
  "shared.cropper.encodeError": "Falha na codificação WebP",
  "shared.cropper.title": "Recortar imagem",
  "shared.cropper.subtitle": "{preset} — saída {w}×{h} WebP",
  "shared.cropper.close": "Fechar",
  "shared.dialog.close": "Fechar",
  "shared.skipToContent": "Saltar para o conteúdo",
  "shared.cropper.zoom": "Zoom",
  "shared.cropper.reset": "Repor",
  "shared.cropper.dragHint":
    "Arraste a imagem para a deslocar; use a roda do rato ou o cursor para ampliar.",
  "shared.cropper.preview": "Pré-visualização",
  "shared.cropper.previewCard": "Cartão na lista",
  "shared.cropper.previewAvatar": "Avatar no perfil",
  "shared.cropper.previewMobileHero": "Cabeçalho móvel",
  "shared.cropper.previewDesktopHero": "Cabeçalho desktop",
  "shared.cropper.cancel": "Cancelar",
  "shared.cropper.saving": "A guardar…",
  "shared.cropper.save": "Guardar recorte",
  "shared.cropper.error": "Erro",

  // ----- Root 404 -----
  "shared.notFound.title": "Página não encontrada",
  "shared.notFound.text":
    "A página que procura não existe ou foi movida. Pesquise no diretório ou continue a explorar abaixo.",
  "shared.notFound.searchPlaceholder": "Pesquisar criadoras…",
  "shared.notFound.searchAria": "Pesquisar criadoras",
  "shared.notFound.search": "Pesquisar",
  "shared.notFound.allCreators": "Todas as criadoras",

  // ----- Root error screen -----
  "shared.error.title": "Falha ao carregar a página",
  "shared.error.text":
    "Ocorreu um erro. Tente novamente ou regresse ao início.",
  "shared.error.retry": "Tentar novamente",
  "shared.error.backHome": "Voltar ao início",
} as const;
