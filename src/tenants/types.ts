/**
 * Multi-tenant site configuration. One SiteConfig per country domain,
 * statically defined in src/tenants/*.ts and resolved per-request from the
 * Host header. Everything that renders (brand, locale, SEO, slugs, theme)
 * lives here — the database `sites` table holds only { id, domain, name,
 * is_live } as the FK anchor and CORS source.
 */

/** Internal (English) route paths — the canonical file-route tree. */
export type InternalRouteKey =
  | "/" // home
  | "/creators" // directory listing
  | "/cities" // city index
  | "/city" // city detail segment (/city/$city)
  | "/creator" // creator profile segment (/creator/$slug/{-$src})
  | "/category" // category detail segment (/category/$cat)
  | "/free" // free-trial landing page
  | "/new" // newest-creators landing page
  | "/best" // ranked "best/top creators" landing page
  | "/add-profile"
  | "/faq"
  | "/contact"
  | "/terms"
  | "/privacy"
  | "/dmca";

export type SiteConfig = {
  /** Stable tenant key — matches sites.id in the database ('gr', 'rs', …). */
  key: string;
  /** Apex domain, no scheme ('greecefans.com'). */
  domain: string;
  /** Canonical origin ('https://greecefans.com'). */
  siteUrl: string;
  /** Brand name ('GreeceFans'). */
  name: string;
  /** Wordmark split for the two-tone logo: [prefix, accent]. */
  wordmark: [string, string];
  /** True once the site is launched; pre-live domains serve 503 + noindex. */
  live: boolean;

  locale: {
    /** <html lang> ('el'). */
    lang: string;
    /** hreflang value ('el-GR'). */
    hreflang: string;
    /** og:locale ('el_GR'). */
    ogLocale: string;
    /** Intl.* formatting locale ('el-GR'). */
    intl: string;
  };
  /**
   * Country tokens for catalog interpolation, written in the TENANT'S OWN
   * language ('Deutschland' / 'deutsche'). Language catalogs are shared per
   * cluster and stay country-neutral; these tokens carry the per-country SEO
   * keywords into titles, descriptions and H1s via {country} / {demonym}
   * placeholders. Grammar contract: `country` must read after "OnlyFans"
   * ("OnlyFans Schweiz"), `demonym` must read as the adjective of the
   * catalog's creator noun in its usual position ("deutsche Models",
   * "creadoras españolas").
   */
  seo: {
    country: string;
    demonym: string;
    /** Feminine singular for one creator, where it differs from the plural. */
    demonymSingular?: string;
  };
  /**
   * ISO 4217 currency of the market ('EUR'). NOTE: subscription prices are NOT
   * rendered in this currency — OnlyFans denominates and bills every sub in USD,
   * so the directory shows all prices in USD network-wide (see formatPrice).
   * Retained as market metadata and for the launch-readiness non-empty check.
   */
  currency: string;
  /** IANA timezone for analytics bucketing ('Europe/Athens'). */
  timezone: string;
  /** schema.org PostalAddress addressCountry ('GR'). */
  addressCountry: string;
  /** Default `languages` value for new creators ('EL'). */
  defaultCreatorLanguage: string;

  /** Browser theme-color. */
  themeColor: string;
  /** Brand accent as oklch hue/chroma. Lightness is fixed by the theme layer
   *  (styles.css) so every tenant passes contrast in both themes. */
  themeTokens: {
    /** oklch hue angle, 0–360. */
    accentHue: number;
    /** oklch chroma. Keep within 0.09–0.16. */
    accentChroma: number;
  };
  /** Own social profiles for Organization schema sameAs — never a sibling's. */
  socials: { x?: string; telegram?: string; instagram?: string };

  /**
   * Localized public URL segment per internal route. Latin-ASCII only
   * (transliterate non-Latin scripts), immutable after launch. The identity
   * mapping is valid (e.g. '/faq' -> '/faq').
   */
  routeSlugs: Record<InternalRouteKey, string>;

  /** Age-gate localStorage key — per tenant so shared devices don't leak. */
  ageGateStorageKey: string;
};
