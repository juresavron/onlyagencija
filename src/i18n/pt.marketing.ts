import type { enMarketing } from "./en.marketing";

// European Portuguese (pt-PT) catalog — MARKETING area. Identical keys to
// en.marketing (enforced by the Record type below). Country-neutral:
// country/city flavor lives in the tenant content pack, not here.
export const ptMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — diretório de criadoras {demonym} | {site}",
  "home.meta.description":
    "OnlyFans {country} — Consulte descrições, preços e ligações disponíveis. Pesquise perfis por nome, categoria ou cidade.",
  "home.meta.collectionName": "OnlyFans {country} — Diretório de perfis",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Diretório",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Pesquise perfis por nome, categoria ou cidade. Consulte descrições, preços e ligações disponíveis.",
  "home.hero.searchPlaceholder": "Nome, utilizador ou categoria…",
  "home.hero.searchLabel": "Pesquisar",
  "home.hero.searchSubmit": "Pesquisar",
  "home.hero.quickPick": "Sugestões:",
  "home.hero.allCities": "todas as cidades →",
  "home.stats.creators": "Criadoras",
  "home.stats.cities": "Cidades",
  "home.stats.verified": "Verificadas",
  "home.stats.trending": "Tendências",

  // ----- Homepage: sections -----
  "home.viewAll": "Ver tudo",
  "home.trending.eyebrow": "Recomendados",
  "home.trending.title": "Recomendados",
  "home.trending.subtitle":
    "Perfis recomendados, incluindo posições promovidas.",
  "home.featured.eyebrow": "Diretório",
  "home.featured.title": "Perfis de criadoras",
  "home.featured.subtitle":
    "Perfis recomendados, incluindo posições promovidas.",
  "home.featured.empty": "Ainda não há perfis publicados.",
  "home.featured.openDirectory": "Abrir o diretório completo",
  "home.cities.eyebrow": "Cidades",
  "home.cities.title": "Por cidade",
  "home.cities.subtitle": "Pesquise perfis por nome, categoria ou cidade.",
  "home.cities.allCities": "Todas as cidades",
  "home.cities.cityLabel": "Cidade",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Porquê {site}",
  "home.why.title": "Diretório de perfis",
  "home.why.subtitle": "Pesquise perfis por nome, categoria ou cidade.",
  "home.why.card1.title": "{count}+ perfis",
  "home.why.card1.text": "Consulte descrições, preços e ligações disponíveis.",
  "home.why.card1.titleEmpty": "Perfis de criadoras",
  "home.why.card2.title": "Detalhes dos perfis",
  "home.why.card2.text":
    "Confirme os dados atuais na página oficial da criadora.",
  "home.why.card3.title": "Adicione o seu perfil",
  "home.why.card3.text": "Sugira um perfil ou uma correção.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Adicione o seu perfil",
  "home.cta.text":
    "É criadora OnlyFans {demonymSingular}? Envie o seu perfil para análise no {site}.",
  "home.cta.submit": "Enviar perfil",
  "home.cta.readFaq": "Ler as FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "Sobre o diretório",
  "home.intro.title": "OnlyFans {country} — Diretório de perfis",
  "home.intro.citiesTitle": "Explorar por cidade",

  // ----- FAQ page -----
  "faq.meta.title": "OnlyFans {country} — Perguntas frequentes (FAQ) | {site}",
  "faq.meta.description":
    "FAQ OnlyFans {country} — respostas às perguntas mais frequentes sobre as criadoras OnlyFans {demonym}, os pagamentos e o diretório {site}.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Perguntas frequentes",
  "faq.lead": "Tudo o que precisa de saber sobre a cena e o diretório {site}.",
  "faq.more.question": "Tem outra pergunta?",
  "faq.more.contact": "Contacte-nos",

  // ----- Contact page -----
  "contact.meta.title": "Contacto — {site}",
  "contact.meta.description":
    "Envie-nos uma mensagem. Colaboração, submissão de perfil ou dúvida — a equipa {site} responde o mais rapidamente possível.",
  "contact.title": "Contacte-nos",
  "contact.lead":
    "Uma dúvida, uma colaboração ou a submissão de um perfil? Escreva-nos e responder-lhe-emos o mais rapidamente possível.",
  "contact.success.title": "Obrigado pela sua mensagem!",
  "contact.success.text":
    "Recebemos a sua mensagem e responder-lhe-emos o mais rapidamente possível.",
  "contact.success.again": "Enviar outra mensagem",
  "contact.form.name": "Nome completo",
  "contact.form.namePlaceholder": "Maria Silva",
  "contact.form.email": "E-mail",
  "contact.form.emailPlaceholder": "voce@email.com",
  "contact.form.messenger": "WhatsApp ou Telegram",
  "contact.form.messengerPlaceholder": "@utilizador ou número de telefone",
  "contact.form.subject": "Assunto (opcional)",
  "contact.form.subjectPlaceholder":
    "Colaboração, submissão de perfil, dúvida…",
  "contact.form.message": "Mensagem",
  "contact.form.messagePlaceholder": "A sua mensagem…",
  "contact.form.sending": "A enviar...",
  "contact.form.send": "Enviar mensagem",
  "contact.form.consent":
    "Ao enviar esta mensagem, aceita que o contactemos no endereço de e-mail indicado.",
  "contact.validation.nameMin": "O nome deve conter pelo menos 2 caracteres",
  "contact.validation.email": "Endereço de e-mail inválido",
  "contact.validation.messenger":
    "Indica um número de WhatsApp ou um nome de utilizador do Telegram",
  "contact.validation.messageMin":
    "A mensagem deve conter pelo menos 10 caracteres",
  "contact.error.send":
    "Ocorreu um erro durante o envio. Por favor, tente novamente.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Adicione o seu perfil | {site}",
  "addProfile.meta.description":
    "É criadora OnlyFans {demonymSingular}? Envie o seu perfil para análise no {site}.",
  "addProfile.title": "Adicione o seu perfil",
  "addProfile.lead": "Sugira um perfil ou uma correção.",
  "addProfile.breadcrumb": "Adicionar perfil",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Condições de utilização — {site}",
  "terms.meta.description":
    "Condições de utilização do diretório {site}. Apenas para adultos (18+).",
  "terms.title": "Condições de utilização",
  "terms.breadcrumb": "Condições",
  "terms.lastUpdated": "Última atualização: {year}.",
  "privacy.meta.title": "Política de privacidade — {site}",
  "privacy.meta.description":
    "Política de privacidade do diretório {site} — que dados recolhemos e como os utilizamos (RGPD).",
  "privacy.title": "Política de privacidade",
  "privacy.breadcrumb": "Privacidade",
  "privacy.lead":
    "Em conformidade com o RGPD e a legislação aplicável em matéria de proteção de dados.",
  "dmca.meta.title": "DMCA e denúncias — {site}",
  "dmca.meta.description":
    "Como denunciar uma violação de direitos de autor (DMCA) ou um perfil incorreto no diretório {site}.",
  "dmca.title": "DMCA e denúncias",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: o resumo do site que os assistentes de IA leem -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "O {site} é um diretório independente de perfis OnlyFans. Consulta gratuita, apenas para maiores de 18 anos e sem associação ao OnlyFans.",
  "llms.pricingNote":
    "Os preços das subscrições são apresentados em dólares dos Estados Unidos porque o OnlyFans cobra em USD em todo o mundo; a conversão é feita pelo seu banco no momento do pagamento.",
  "llms.sectionMain": "Páginas principais",
  "llms.sectionCities": "Criadoras por cidade",
  "llms.sectionLegal": "Informação legal",
  "llms.sectionMachine": "Legível por máquinas",
  "llms.linkCreators": "Perfis de criadoras",
  "llms.linkCities": "explorar criadoras por cidade",
  "llms.linkBest": "Perfis recomendados, incluindo posições promovidas.",
  "llms.linkFree": "criadoras com teste gratuito ou subscrição gratuita",
  "llms.linkNew": "os perfis mais recentes adicionados ao diretório",
  "llms.linkAddProfile": "como uma criadora passa a estar listada",
  "llms.linkFaq": "como funciona o diretório, preços e legalidade",
  "llms.linkContact": "contactar a equipa",
  "llms.linkSitemap":
    "todas as páginas indexáveis com a data da última modificação",
  "llms.profileCount": "{count} perfis em {cities} cidades",
  "llms.updated": "Última atualização: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Guardado neste separador por até 24 horas. Evita dispositivos partilhados.",
  "advertise.newOrder": "Novo pedido",
  "advertise.meta.title": "Promova o seu perfil | {site}",
  "advertise.meta.description":
    "Destaque o seu perfil OnlyFans na nossa rede de diretórios por país.",
  "advertise.stepper.aria": "Progresso da encomenda",
  "advertise.stepper.s1": "Escolher o tipo",
  "advertise.stepper.s2": "Escolher o pacote",
  "advertise.stepper.s3": "Os seus dados",
  "advertise.stepper.s4": "Concluído",
  "advertise.s1.title": "Promova o seu perfil",
  "advertise.s1.intro":
    "Seja destacada na nossa rede de {count} diretórios por país. Diga-nos quem é para lhe mostrarmos os pacotes certos.",
  "advertise.s1.soloTitle": "Criadora independente",
  "advertise.s1.soloText":
    "Quero fazer crescer o meu perfil e a minha base de subscritores.",
  "advertise.s1.soloCta": "Sou criadora",
  "advertise.s1.agencyTitle": "Agência",
  "advertise.s1.agencyText":
    "Giro várias criadoras e quero destaque para a minha equipa. Desde {price}.",
  "advertise.s1.agencyCta": "Somos uma agência",
  "advertise.s1.freeLead": "Só quer uma listagem gratuita, sem promoção?",
  "advertise.s1.freeLink": "Envie o seu perfil",
  "advertise.s2.title": "Escolha o seu pacote",
  "advertise.s2.intro":
    "Cada pacote é destaque que gerimos nós próprios: listagens em destaque, o cartão de notificações ao vivo, prioridade no ranking e relatórios de tráfego reais. Pagamento único, 30 dias de duração — renove se resultar para si.",
  "advertise.s2.popular": "O mais popular",
  "advertise.s2.choose": "Escolher {name}",
  "advertise.s2.honesty":
    "Vendemos destaque na nossa própria rede — não prometemos posições no Google nem números de subscritores, porque ninguém pode. Em vez disso, recebe os números reais que a sua campanha produziu.",
  "advertise.pkg.starter.tagline": "1 site de país · 30 dias",
  "advertise.pkg.starter.i1":
    "Listagem em destaque em 1 site de país à sua escolha",
  "advertise.pkg.starter.i2":
    "Promoção no cartão de notificações ao vivo do site",
  "advertise.pkg.starter.i3": "Posição prioritária no ranking das melhores",
  "advertise.pkg.starter.i4":
    "Relatório de tráfego: visualizações de perfil e cliques reais para o OnlyFans",
  "advertise.pkg.professional.tagline": "Até 5 sites de país · 30 dias",
  "advertise.pkg.professional.i1": "Tudo do Starter, em até 5 sites",
  "advertise.pkg.professional.i2":
    "Texto de perfil escrito por país, no idioma local",
  "advertise.pkg.professional.i3":
    "Promoção nas notificações ao vivo nos 5 sites",
  "advertise.pkg.professional.i4":
    "No topo das sugestões de criadoras semelhantes",
  "advertise.pkg.professional.i5": "Relatório de tráfego por site",
  "advertise.pkg.elite.tagline": "Toda a rede · 30 dias",
  "advertise.pkg.elite.i1":
    "Em destaque em todos os sites de país ativos da rede",
  "advertise.pkg.elite.i2":
    "Tratamento completo: tendências, sugestões, notificações",
  "advertise.pkg.elite.i3": "Texto de perfil para cada país no seu idioma",
  "advertise.pkg.elite.i4": "Relatórios de tráfego semanais",
  "advertise.pkg.elite.i5": "Linha direta com o operador",
  "advertise.s3.title": "Os seus dados",
  "advertise.s3.introSolo": "Diga-nos como a contactar e que perfil promover.",
  "advertise.s3.introAgency":
    "Fale-nos da sua equipa e montamos um pacote à medida.",
  "advertise.form.name": "Nome",
  "advertise.form.email": "E-mail",
  "advertise.form.messenger": "WhatsApp ou Telegram",
  "advertise.form.messengerPlaceholder": "@utilizador ou número de telefone",
  "advertise.form.handleSolo": "Handle OnlyFans ou URL do perfil",
  "advertise.form.handleAgency": "Perfis OnlyFans a promover",
  "advertise.form.handlePlaceholder": "@oseuhandle",
  "advertise.form.notes": "Algo que devamos saber? (opcional)",
  "advertise.form.notesPhSolo": "Sites de país preferidos, data de início…",
  "advertise.form.notesPhAgency": "Quantas criadoras, que países…",
  "advertise.form.errName": "Indique o seu nome",
  "advertise.form.errEmail": "Indique um e-mail válido",
  "advertise.form.errMessenger":
    "Indica um número de WhatsApp ou um nome de utilizador do Telegram",
  "advertise.form.errHandle":
    "Indique o handle OnlyFans ou o URL do perfil a promover",
  "advertise.form.submit": "Fazer encomenda",
  "advertise.form.invoiceNote":
    "Sem pagamento agora. Enviamos instruções por email em 24 horas. Os 30 dias começam após confirmação do pagamento e da publicação.",
  "advertise.form.errRate":
    "Demasiados envios neste momento — tente novamente dentro de alguns minutos.",
  "advertise.form.errGeneric":
    "Algo correu mal. Tente novamente ou use o formulário de contacto.",
  "advertise.sum.title": "Resumo da encomenda",
  "advertise.sum.type": "Tipo",
  "advertise.sum.package": "Pacote",
  "advertise.sum.payment": "Pagamento",
  "advertise.sum.paymentValue": "Único · por fatura",
  "advertise.sum.total": "Total",
  "advertise.sum.from": "desde {price}",
  "advertise.sum.change": "Mudar de pacote",
  "advertise.s4.title": "Encomenda recebida",
  "advertise.s4.text1":
    "Obrigado, {name}! Enviaremos as instruções de pagamento em 24 horas para ",
  "advertise.s4.text2":
    " em 24 horas. Os 30 dias começam após confirmação do pagamento e da publicação.",
  "advertise.stepper.profile": "O seu perfil",
  "advertise.s3.continue": "Continuar",
  "advertise.p.title": "O seu perfil",
  "advertise.p.intro":
    "É isto que fica online no dia em que o pagamento for confirmado — sem trocas de e-mails, sem esperas. O que deixar em branco vamos nós buscar à sua página do OnlyFans.",
  "advertise.p.optional": "Opcional",
  "advertise.p.photos": "Fotografias",
  "advertise.p.photosHelp":
    "Carregue qualquer imagem: corta-a aqui e do formato e do tamanho tratamos nós.",
  "advertise.p.photo": "Foto de perfil",
  "advertise.p.cover": "Foto de capa",
  "advertise.p.basics": "Sobre si",
  "advertise.p.displayName": "Nome do perfil",
  "advertise.p.displayNamePh": "O nome que aparece no seu perfil",
  "advertise.p.age": "Idade",
  "advertise.p.city": "Cidade",
  "advertise.p.cityPh": "Onde vive",
  "advertise.p.bio": "Descrição breve",
  "advertise.p.bioPh":
    "Umas frases pelas suas palavras: o que publica, o seu estilo, o que leva quem subscreve.",
  "advertise.p.languages": "Idiomas que fala",
  "advertise.p.categories": "Categorias",
  "advertise.p.socials": "Os seus outros perfis",
  "advertise.p.socialsHelp":
    "Ficam ligados a partir do seu perfil, para que o tráfego que enviamos continue a trabalhar para si.",
  "advertise.p.stats": "A sua página do OnlyFans",
  "advertise.p.statsHelp":
    "Diretamente do seu perfil. Salte o que não quiser ir procurar — preenchemos nós.",
  "advertise.p.price": "Preço da subscrição (USD / mês)",
  "advertise.p.joined": "No OnlyFans desde",
  "advertise.p.subscribers": "Subscritores",
  "advertise.p.likes": "Gostos",
  "advertise.p.posts": "Publicações",
  "advertise.p.media": "Fotografias e vídeos",
  "advertise.p.freeTrial": "Ofereço um período experimental gratuito",
  "advertise.p.errPhoto": "Adicione uma foto de perfil",
  "advertise.p.errCover": "Adicione uma foto de capa",
  "advertise.p.errName": "Indique o nome do seu perfil",
  "advertise.p.errAge": "Tem de ter 18 anos ou mais",
  "advertise.p.errCity": "Indique a sua cidade",
  "advertise.p.errBio": "Escreva umas frases sobre si",
  "advertise.p.back": "Voltar",
  "advertise.p.consent":
    "Ao fazer a encomenda confirma que tem 18 anos ou mais, que as fotografias são suas e que as podemos publicar nos nossos sites.",
} as const;
