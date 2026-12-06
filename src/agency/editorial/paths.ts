import {
  GUIDE_IDS,
  EDITORIAL_SERVICE_IDS,
  type GuideId,
  type EditorialServiceId,
} from "./types.ts";

export type EditorialKind = "blog" | "article" | "services" | "service";
export type EditorialRoute = { kind: EditorialKind; id?: string };
type EditorialPaths = {
  blog: string;
  services: string;
  blogLabel: string;
  servicesLabel: string;
  viewServiceLabel: string;
  articleSlugs: Record<GuideId, string>;
  serviceSlugs: Record<EditorialServiceId, string>;
};

/** Small route registry only. Long native articles load per market on demand. */
export const editorialPaths: Record<string, EditorialPaths> = {
  argentina: {
    blog: "guias",
    services: "servicios",
    blogLabel: "Guías",
    servicesLabel: "Servicios",
    viewServiceLabel: "Ver servicio",
    articleSlugs: {
      "paid-subscribers": "como-conseguir-suscriptores-de-pago-onlyfans",
      "content-pricing": "como-poner-precio-al-contenido-onlyfans",
      "paid-vs-free": "onlyfans-de-pago-o-gratis",
      "top-percentile": "que-significa-top-0-01-onlyfans",
      "legal-basics": "aspectos-legales-basicos-onlyfans",
      "choose-agency": "elegir-agencia-onlyfans",
      fees: "costos-agencia-onlyfans",
      contracts: "contrato-agencia-onlyfans",
      "account-ownership": "control-cuenta-onlyfans",
      "starting-out": "empezar-onlyfans-sin-experiencia",
    },
    serviceSlugs: {
      strategy: "marca-y-estrategia",
      content: "planificacion-contenido",
      community: "audiencia-y-suscriptores",
      operations: "organizacion-trabajo",
    },
  },
  spain: {
    blog: "guias",
    services: "servicios",
    blogLabel: "Guías",
    servicesLabel: "Servicios",
    viewServiceLabel: "Ver servicio",
    articleSlugs: {
      "paid-subscribers": "como-conseguir-suscriptores-de-pago-onlyfans",
      "content-pricing": "como-poner-precio-al-contenido-onlyfans",
      "paid-vs-free": "onlyfans-de-pago-o-gratis",
      "top-percentile": "que-significa-top-0-01-onlyfans",
      "legal-basics": "aspectos-legales-basicos-onlyfans",
      "choose-agency": "elegir-agencia-onlyfans",
      fees: "precios-agencia-onlyfans",
      contracts: "contrato-agencia-onlyfans",
      "account-ownership": "propiedad-cuenta-onlyfans",
      "starting-out": "empezar-onlyfans-sin-experiencia",
    },
    serviceSlugs: {
      strategy: "marca-y-estrategia",
      content: "planificacion-contenido",
      community: "audiencia-y-suscriptores",
      operations: "organizacion-trabajo",
    },
  },
  ukraine: {
    blog: "poradnyky",
    services: "posluhy",
    blogLabel: "Поради",
    servicesLabel: "Послуги",
    viewServiceLabel: "Докладніше про послугу",
    articleSlugs: {
      "paid-subscribers": "yak-zaluchyty-platnykh-pidpysnykiv-onlyfans",
      "content-pricing": "yak-vstanovyty-tsinu-na-kontent-onlyfans",
      "paid-vs-free": "platnyi-chy-bezkoshtovnyi-akaunt-onlyfans",
      "top-percentile": "shcho-oznachaie-top-0-01-onlyfans",
      "legal-basics": "pravovi-osnovy-onlyfans",
      "choose-agency": "yak-obraty-ahentsiiu-onlyfans",
      fees: "vartist-posluh-ahentsii-onlyfans",
      contracts: "dohovir-z-ahentsiieiu-onlyfans",
      "account-ownership": "kontrol-akaunta-onlyfans",
      "starting-out": "onlyfans-bez-dosvidu",
    },
    serviceSlugs: {
      strategy: "brend-i-stratehiia",
      content: "planuvannia-kontentu",
      community: "audytoriia-i-pidpysnyky",
      operations: "orhanizatsiia-roboty",
    },
  },
  romania: {
    blog: "ghiduri",
    services: "servicii",
    blogLabel: "Ghiduri",
    servicesLabel: "Servicii",
    viewServiceLabel: "Vezi serviciul",
    articleSlugs: {
      "paid-subscribers": "cum-atragi-abonati-platitori-onlyfans",
      "content-pricing": "cum-stabilesti-pretul-continutului-onlyfans",
      "paid-vs-free": "cont-onlyfans-platit-sau-gratuit",
      "top-percentile": "ce-inseamna-top-0-01-onlyfans",
      "legal-basics": "aspecte-juridice-de-baza-onlyfans",
      "choose-agency": "cum-alegi-agentia-onlyfans",
      fees: "costuri-agentie-onlyfans",
      contracts: "contract-agentie-onlyfans",
      "account-ownership": "control-cont-onlyfans",
      "starting-out": "onlyfans-fara-experienta",
    },
    serviceSlugs: {
      strategy: "brand-si-strategie",
      content: "planificare-continut",
      community: "public-si-abonati",
      operations: "organizarea-activitatii",
    },
  },
  portugal: {
    blog: "guias",
    services: "servicos",
    blogLabel: "Guias",
    servicesLabel: "Serviços",
    viewServiceLabel: "Ver serviço",
    articleSlugs: {
      "paid-subscribers": "como-conseguir-subscritores-pagantes-onlyfans",
      "content-pricing": "como-definir-precos-para-conteudos-onlyfans",
      "paid-vs-free": "onlyfans-pago-ou-gratuito",
      "top-percentile": "o-que-significa-top-0-01-onlyfans",
      "legal-basics": "aspetos-legais-basicos-onlyfans",
      "choose-agency": "escolher-agencia-onlyfans",
      fees: "custos-agencia-onlyfans",
      contracts: "contrato-agencia-onlyfans",
      "account-ownership": "controlo-conta-onlyfans",
      "starting-out": "comecar-onlyfans-sem-experiencia",
    },
    serviceSlugs: {
      strategy: "marca-estrategia",
      content: "planeamento-conteudos",
      community: "publico-subscritores",
      operations: "organizacao-trabalho",
    },
  },
  poland: {
    blog: "poradniki",
    services: "uslugi",
    blogLabel: "Poradniki",
    servicesLabel: "Usługi",
    viewServiceLabel: "Poznaj usługę",
    articleSlugs: {
      "paid-subscribers": "jak-zdobyc-platnych-subskrybentow-onlyfans",
      "content-pricing": "jak-wycenic-tresci-onlyfans",
      "paid-vs-free": "platne-czy-darmowe-konto-onlyfans",
      "top-percentile": "co-oznacza-top-0-01-na-onlyfans",
      "legal-basics": "podstawy-prawne-onlyfans",
      "choose-agency": "jak-wybrac-agencje-onlyfans",
      fees: "oplaty-agencji-onlyfans",
      contracts: "umowa-z-agencja-onlyfans",
      "account-ownership": "wlasnosc-konta-onlyfans",
      "starting-out": "onlyfans-bez-doswiadczenia",
    },
    serviceSlugs: {
      strategy: "marka-i-strategia",
      content: "planowanie-tresci",
      community: "odbiorcy-i-subskrybenci",
      operations: "organizacja-pracy",
    },
  },
  greece: {
    blog: "odigoi",
    services: "ypiresies",
    blogLabel: "Οδηγοί",
    servicesLabel: "Υπηρεσίες",
    viewServiceLabel: "Δες την υπηρεσία",
    articleSlugs: {
      "paid-subscribers": "pos-na-apoktiseis-syndromites-me-pliromi-onlyfans",
      "content-pricing": "pos-na-timologiseis-periechomeno-onlyfans",
      "paid-vs-free": "onlyfans-me-syndromi-i-dorean",
      "top-percentile": "ti-simainei-top-0-01-onlyfans",
      "legal-basics": "vasika-nomika-themata-onlyfans",
      "choose-agency": "epilogi-agency-onlyfans",
      fees: "amoives-agency-onlyfans",
      contracts: "symvasi-agency-onlyfans",
      "account-ownership": "elegchos-logariasmou-onlyfans",
      "starting-out": "onlyfans-choris-empeiria",
    },
    serviceSlugs: {
      strategy: "taftotita-kai-stratigiki",
      content: "schediasmos-periechomenou",
      community: "koino-kai-syndromites",
      operations: "organosi-ergasias",
    },
  },
  "united-kingdom": {
    blog: "guides",
    services: "services",
    blogLabel: "Guides",
    servicesLabel: "Services",
    viewServiceLabel: "View service",
    articleSlugs: {
      "paid-subscribers": "how-to-get-paying-onlyfans-subscribers",
      "content-pricing": "how-to-price-onlyfans-content",
      "paid-vs-free": "paid-vs-free-onlyfans-account",
      "top-percentile": "onlyfans-top-0-01-percent",
      "legal-basics": "onlyfans-legal-basics",
      "choose-agency": "choosing-onlyfans-agency",
      fees: "onlyfans-agency-fees",
      contracts: "onlyfans-agency-contracts",
      "account-ownership": "onlyfans-account-ownership",
      "starting-out": "starting-onlyfans-without-experience",
    },
    serviceSlugs: {
      strategy: "brand-strategy",
      content: "content-planning",
      community: "audience-subscriber-experience",
      operations: "operations-planning",
    },
  },
};

function pathsForMarket(marketId: string) {
  return Object.hasOwn(editorialPaths, marketId)
    ? editorialPaths[marketId]
    : undefined;
}

export function agencyEditorialHref(
  marketId: string,
  kind: EditorialKind,
  id?: string,
  countryHost = true,
): string | undefined {
  const paths = pathsForMarket(marketId);
  if (!paths || !["blog", "article", "services", "service"].includes(kind))
    return undefined;
  const detail = kind === "article" || kind === "service";
  const guides = kind === "blog" || kind === "article";
  const valid =
    !detail ||
    (guides ? GUIDE_IDS : EDITORIAL_SERVICE_IDS).some((item) => item === id);
  if (!valid) return undefined;
  const base = countryHost
    ? `/${guides ? paths.blog : paths.services}`
    : `/markets/${marketId}/${guides ? "guides" : "services"}`;
  if (!detail) return base;
  const slug = countryHost
    ? guides
      ? paths.articleSlugs[id as GuideId]
      : paths.serviceSlugs[id as EditorialServiceId]
    : id;
  return `${base}/${slug}`;
}

/** Resolve only actual editorial pages, never an unknown slug or foreign
 * market alias. Public country URLs and internal router URLs share IDs. */
export function resolveEditorialPath(
  marketId: string,
  pathname: string,
): EditorialRoute | undefined {
  const paths = pathsForMarket(marketId);
  if (!paths) return undefined;
  // Old agency navigation becomes a canonical local page. Directory/profile
  // article names never match the finite agency topic IDs here.
  if (pathname === "/blog") return { kind: "blog" };
  if (pathname === "/services") return { kind: "services" };
  for (const id of GUIDE_IDS)
    if (pathname === `/blog/${id}`) return { kind: "article", id };
  for (const id of EDITORIAL_SERVICE_IDS)
    if (pathname === `/services/${id}`) return { kind: "service", id };
  for (const country of [true, false]) {
    if (pathname === agencyEditorialHref(marketId, "blog", undefined, country))
      return { kind: "blog" };
    if (
      pathname === agencyEditorialHref(marketId, "services", undefined, country)
    )
      return { kind: "services" };
    for (const id of GUIDE_IDS)
      if (pathname === agencyEditorialHref(marketId, "article", id, country))
        return { kind: "article", id };
    for (const id of EDITORIAL_SERVICE_IDS)
      if (pathname === agencyEditorialHref(marketId, "service", id, country))
        return { kind: "service", id };
  }
  return undefined;
}

export function isAgencyEditorialPath(pathname: string) {
  const match = pathname.match(
    /^\/markets\/([^/]+)\/(?:guides|services)(?:\/[^/]+)?$/,
  );
  return !!match && !!resolveEditorialPath(match[1], pathname);
}

export function agencyEditorialRoutes(marketId: string): EditorialRoute[] {
  if (!pathsForMarket(marketId)) return [];
  return [
    { kind: "blog" },
    ...GUIDE_IDS.map((id) => ({ kind: "article" as const, id })),
    { kind: "services" },
    ...EDITORIAL_SERVICE_IDS.map((id) => ({ kind: "service" as const, id })),
  ];
}
