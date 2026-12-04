import type { enDirectory } from "./en.directory";

// European Portuguese (pt-PT) catalog — DIRECTORY area. Identical keys to
// en.directory (enforced by the Record type below). Country-neutral:
// country/city flavor lives in the tenant content pack, not here.
export const ptDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Ainda não há perfis publicados.",
  "dir.empty.launchBody": "Sugira um perfil ou uma correção.",
  "dir.creators.metaTitle": "OnlyFans {country} — Perfis de criadoras | {site}",
  "dir.creators.metaDesc":
    "Explore o diretório completo do {site}. Filtre perfis OnlyFans {country} por nome, cidade ou categoria e compare os preços disponíveis.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Perfis de criadoras",
  "dir.creators.lead": "{count} resultados no diretório {site}.",
  "dir.search.placeholder": "Pesquisar por nome, utilizador ou categoria…",
  "dir.search.label": "Pesquisar criadoras",
  "dir.search.clear": "Limpar pesquisa",
  "dir.sort.label": "Ordenar",
  "dir.sort.popular": "Recomendados",
  "dir.sort.new": "Mais recentes",
  "dir.sort.priceAsc": "Preço: do mais barato",
  "dir.sort.priceDesc": "Preço: do mais caro",
  "dir.sort.alpha": "Ordem alfabética",
  "dir.filter.city": "Cidade",
  "dir.filter.category": "Categoria",
  "dir.filter.all": "Todas",
  "dir.filter.searchTerm": "«{q}»",
  "dir.filter.clearAll": "Limpar tudo",
  "dir.results.one": "{count} resultado",
  "dir.results.many": "{count} resultados",
  "dir.empty.title": "Sem resultados",
  "dir.empty.body":
    "Experimente outro termo, outra cidade ou categoria — ou limpe todos os filtros.",
  "dir.empty.reset": "Repor filtros",
  "dir.backHome": "Voltar ao início",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Criadoras por cidade | {site}",
  "dir.cities.metaDesc":
    "Pesquise perfis por nome, categoria ou cidade. Consulte descrições, preços e ligações disponíveis.",
  "dir.cities.h1": "Criadoras por cidade",
  "dir.cities.lead": "Explore as criadoras por localização.",
  "dir.cities.empty": "Ainda não há perfis publicados.",
  "dir.cities.profiles": "perfis",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} perfis listados para {city} no {site}. Consulte descrições, preços e ligações disponíveis.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} perfis listados para {city} no {site}. Consulte descrições, preços e ligações disponíveis. Confirme os dados atuais na página oficial da criadora.",
  "dir.city.sectionTitle": "Perfis de criadoras",
  "dir.city.notFound": "Cidade não encontrada",
  "dir.city.emptyTitle": "Ainda não há perfis publicados.",
  "dir.city.emptyBody":
    "Ainda não há perfis publicados. Sugira um perfil ou uma correção.",
  "dir.city.addProfile": "Adicione o seu perfil",
  "dir.city.allCities": "Ver todas as cidades",
  "dir.city.meanwhileTitle": "Entretanto, descubra estas criadoras",
  "dir.city.allCreators": "Todas as criadoras",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Consulte descrições, preços e ligações disponíveis. {site}.",
  "dir.category.h1": "{category} — Perfis de criadoras",
  "dir.category.lead": "{count} perfis de {category} no diretório {site}.",
  "dir.category.empty": "Ainda não há perfis publicados.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Gratuito | {site}",
  "dir.free.metaDesc":
    "Gratuito — Consulte descrições, preços e ligações disponíveis. Confirme os dados atuais na página oficial da criadora.",
  "dir.free.h1": "Gratuito — Perfis de criadoras",
  "dir.free.lead":
    "{count} criadoras com teste gratuito ou subscrição gratuita.",
  "dir.free.empty": "Não há perfis gratuitos atualmente listados.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Últimas adições ao diretório | {site}",
  "dir.new.metaDesc":
    "Últimas adições ao diretório — {site}. Consulte descrições, preços e ligações disponíveis.",
  "dir.new.h1": "Últimas adições ao diretório",
  "dir.new.lead": "As últimas adições ao diretório {site}.",
  "dir.new.addedOn": "Adicionada em {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: como escolher os melhores perfis | {site}",
  "dir.best.metaDesc":
    "Compara preços, ligações oficiais e critérios para escolher perfis. As recomendações incluem posições promovidas.",
  "dir.best.h1": "OnlyFans {country}: como escolher os melhores perfis",
  "dir.best.lead": "A nossa seleção de {count} perfis em {site}.",
  "dir.best.methodology":
    "As recomendações combinam seleção editorial, posições pagas e estatísticas públicas dos perfis.",
  "dir.best.criterion":
    "As recomendações combinam seleção editorial, posições pagas e estatísticas públicas dos perfis.",
  "dir.best.rank": "Posição {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} perfis no diretório {site}.",

  // ----- Creator card -----
  "dir.card.trending": "Em destaque",
  "dir.card.free": "Gratuito",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Ligação do perfil verificada",
  "dir.card.viewProfile": "Ver perfil",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: perfil, informações de subscrição e ligações no {site}.",
  "profile.metaDesc.noCity":
    "{name}: perfil, informações de subscrição e ligações no {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Perfil não encontrado",
  "profile.loading": "A carregar…",
  "profile.breadcrumbAria": "Trilho de navegação",
  "profile.free": "Gratuito",
  "profile.perMonth": "/mês",
  "profile.cta": "Conteúdo exclusivo",
  "profile.cta.free": "Conteúdo exclusivo · Gratuito",
  "profile.cta.withPrice": "Conteúdo exclusivo · {price}",
  "profile.trialLabel": "Teste gratuito",
  "profile.price.recordedNotice":
    "Preço indicado; confirme o preço atual e as condições de teste na conta oficial.",
  "profile.fact.checkedOn": "Verificado em {date}.",
  "profile.fact.source": "Fonte",
  "profile.subscriptionLabel": "Subscrição mensal",
  "profile.stats.subscribers": "Subscritores",
  "profile.stats.likes": "Gostos",
  "profile.stats.posts": "Publicações",
  "profile.stats.media": "Multimédia",
  "profile.stats.response": "Resposta",
  "profile.stats.languages": "Idiomas",
  "profile.stats.activeSince": "Ativa desde",
  "profile.stats.undisclosed": "Não divulgado",
  "profile.linkSoon": "Ligação disponível em breve",
  "profile.external": "Abre numa plataforma externa",
  "profile.share": "Partilhar",
  "profile.shareProfile": "Partilhar perfil",
  "profile.copied": "Copiado",
  "profile.linkCopied": "Ligação copiada",
  "profile.about": "Sobre a criadora",
  "profile.bio.fallback":
    "{name}: perfil, informações de subscrição e ligações no {site}.",
  "profile.bio.speaks": ", fala {languages}",
  "profile.report": "Denunciar perfil",
  "profile.report.subject": "Denúncia de perfil: {name}",
  "profile.report.message": "Perfil: {url}",
  "profile.removal": "Pedir remoção",
  "profile.removal.subject": "Pedido de remoção de perfil: {name}",
  "profile.removal.confirm":
    "Sou a pessoa representada ou o seu representante autorizado.",
  "profile.removal.intro":
    "Confirme a sua identidade e analisaremos e removeremos esta ficha. Os pedidos verificados são tratados em 48 horas.",
  "profile.removal.message":
    "Peço a remoção deste perfil: {url}. Confirmo ser a pessoa representada ou o seu representante autorizado.",
  "profile.similar.discover": "Descobrir",
  "profile.similar.moreFrom": "Mais de {city}",
  "profile.similar.popular": "Recomendados",
  "profile.similar.title": "Criadoras semelhantes",
  "profile.similar.seeAll": "Ver tudo",
  "profile.verifiedPage": "Ligação do perfil verificada",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "desde {year}",
  "profile.age": "{age} anos",
} as const;
