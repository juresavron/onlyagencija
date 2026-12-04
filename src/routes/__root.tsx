import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense, useEffect, useState } from "react";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  notFound,
  useRouter,
  useRouterState,
  Asset,
  useTags,
  Scripts,
} from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import "../styles.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getGeo, type GeoPayload } from "@/lib/geo.functions";
import { jsonLd, organizationSchema, websiteSchema } from "@/lib/seo";
import { getMessages, msg, tenantParams } from "@/i18n";
import { DEV_TENANT, localizedPath, type SiteConfig } from "@/tenants";
import { resolveCurrentTenant } from "@/lib/tenant.functions";
import { useT, useTenant } from "@/hooks/useTenant";
import { usePageViewTracking } from "@/hooks/usePageViewTracking";
import { SUPABASE_URL } from "@/integrations/supabase/_shared";
import { isAgencyPath } from "@/agency/identity";
import { AgencyFrame } from "@/agency/AgencyFrame";
import { resolveCurrentAgencyHost } from "@/agency/host.functions";

// Origin of the Supabase image CDN — preconnected so the first LCP creator
// image doesn't pay TLS setup on top of the fetch.
const supabaseImageOrigin = new URL(SUPABASE_URL).origin;

const DeferredToasters = lazy(() => import("@/components/DeferredToasters"));

function ProgressiveHead() {
  const tags = useTags();
  const nonce = useRouter().options.ssr?.nonce;
  // The tiny client entry imports the app after the first visible frame.
  // Eager modulepreloads would still fetch that whole graph alongside the
  // critical images/fonts, undoing the benefit of progressive startup.
  return tags
    .filter((tag) => tag.tag !== "link" || tag.attrs?.rel !== "modulepreload")
    .map((tag) => (
      <Asset {...tag} nonce={nonce} key={`tsr-meta-${JSON.stringify(tag)}`} />
    ));
}

function ClientEnhancements() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // Empty notification containers need no server markup. Load their code
    // after the first committed render instead of on the critical paint path.
    setReady(true);
  }, []);
  return ready ? (
    <Suspense fallback={null}>
      <DeferredToasters />
    </Suspense>
  ) : null;
}

function NotFoundComponent() {
  const t = useT();
  const tenant = useTenant();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  if (isAgencyPath(pathname))
    return (
      <AgencyFrame>
        <div className="section mx-auto max-w-xl px-4 text-center">
          <p className="eyebrow text-primary">404</p>
          <h1 className="h1 mt-3">This page could not be found.</h1>
          <p className="copy mt-4">
            Choose a supported market or return to the agency.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a className="btn btn-primary" href="/">
              Back to the agency
            </a>
            <a className="btn btn-secondary" href="/#markets">
              Explore markets
            </a>
          </div>
        </div>
      </AgencyFrame>
    );
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main
        id="main"
        className="flex flex-1 items-center justify-center px-4 py-16"
      >
        <div className="w-full max-w-lg text-center">
          <p className="eyebrow text-primary">404</p>
          <h1 className="h1 mt-3 text-balance">{t("shared.notFound.title")}</h1>
          <p className="copy mt-3">{t("shared.notFound.text")}</p>

          {/* Plain HTML GET form — the action must be the tenant's PUBLIC
              (localized) path, not the internal route path. Visual spec is
              identical to the hero search pill (HeroSection). */}
          <form
            action={localizedPath(tenant, "/creators")}
            method="get"
            className="mt-6 flex w-full items-center gap-1 rounded-full border border-border bg-card p-1.5 text-left shadow-[var(--shadow-2)] transition-[border-color,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out)] focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/15"
          >
            <Search className="ml-3 h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              type="search"
              name="q"
              placeholder={t("shared.notFound.searchPlaceholder")}
              aria-label={t("shared.notFound.searchAria")}
              className="field-text min-w-0 flex-1 bg-transparent px-2 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="submit"
              aria-label={t("shared.notFound.search")}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors duration-[var(--dur-fast)] hover:bg-[var(--primary-hover)]"
            >
              {/* Arrow Nudge */}
              <ArrowRight className="arrow-nudge h-4 w-4" />
            </button>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <Link to="/" className="btn btn-secondary btn-sm">
              {t("nav.home")}
            </Link>
            <Link to="/creators" className="btn btn-primary btn-sm">
              {t("shared.notFound.allCreators")}
            </Link>
            <Link to="/cities" className="btn btn-secondary btn-sm">
              {t("nav.cities")}
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const t = useT();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  if (isAgencyPath(pathname))
    return (
      <AgencyFrame>
        <div className="section mx-auto max-w-xl px-4 text-center">
          <h1 className="h1">Something went wrong.</h1>
          <p className="copy mt-4">
            Please try again, or return to the agency homepage.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              className="btn btn-primary"
              onClick={() => {
                router.invalidate();
                reset();
              }}
            >
              Try again
            </button>
            <a className="btn btn-secondary" href="/">
              Back to the agency
            </a>
          </div>
        </div>
      </AgencyFrame>
    );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main
        id="main"
        className="flex flex-1 items-center justify-center px-4 py-16"
      >
        <div className="w-full max-w-md text-center">
          <h1 className="h2 text-balance">{t("shared.error.title")}</h1>
          <p className="copy mt-3">{t("shared.error.text")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => {
                router.invalidate();
                reset();
              }}
              className="btn btn-primary"
            >
              {t("shared.error.retry")}
            </button>
            <a href="/" className="btn btn-secondary">
              {t("shared.error.backHome")}
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    // Resolve the tenant from the Host header (SSR) / hostname (client) and
    // expose it through router context. Unknown production hosts 404 — a
    // misconfigured domain must never render another tenant's identity.
    beforeLoad: ({ location }) => {
      const agencyHost = resolveCurrentAgencyHost();
      const tenant = resolveCurrentTenant();
      const agencyPage = isAgencyPath(location.pathname);
      if (!tenant && !(agencyHost && agencyPage)) throw notFound();
      return {
        // The agency does not need the reference directory's tenant record.
        // Omit it from serialized router state as well as visible metadata.
        tenant: agencyPage ? undefined : tenant,
        designLanguage: location.pathname === "/design-language",
        agencyPage,
        agencyHost,
      };
    },
    // Resolve geo on the server (where cf-ipcountry / equivalents are reliable)
    // so client tracking calls to Supabase edge functions can forward it. Never
    // throws — failure returns `{ country: null }`.
    loader: async ({ context }): Promise<{ geo: GeoPayload }> => {
      if (context.agencyPage)
        return { geo: { country: null, source: "unknown" } };
      try {
        const geo = await getGeo();
        return { geo };
      } catch {
        return { geo: { country: null, source: "unknown" } };
      }
    },
    head: ({ match }) => {
      // The agency's design workspace has its own identity. Do not inherit
      // the template directory's country branding, social cards or schemas.
      if (match.context.agencyPage) {
        return {
          meta: [
            { charSet: "utf-8" },
            {
              name: "viewport",
              content: "width=device-width, initial-scale=1",
            },
            {
              title: match.context.designLanguage
                ? "Onlytop Agency — Design foundations"
                : match.context.agencyHost?.kind === "country"
                  ? `Onlytop Agency — ${match.context.agencyHost.market.label}`
                  : "Onlytop Agency — Creator management built around you.",
            },
            { name: "robots", content: "noindex, nofollow" },
            { name: "theme-color", content: "#ffffff" },
            {
              name: "description",
              content: match.context.designLanguage
                ? "The Onlytop Agency design language: creator-first identity, foundations and reusable interface components."
                : "Creator management built around you. Explore brand strategy, content direction and practical support across Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece and the United Kingdom.",
            },
          ],
          links: [
            ...(match.context.agencyHost?.kind === "country"
              ? [
                  {
                    rel: "canonical",
                    href: `https://${match.context.agencyHost.canonicalHostname}/`,
                  },
                ]
              : []),
            { rel: "icon", type: "image/svg+xml", href: "/agency/mark.svg" },
            {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              href: "/fonts/Inter-var-latin.woff2",
              crossOrigin: "anonymous",
            },
            {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              href: "/fonts/SpaceGrotesk-var-latin.woff2",
              crossOrigin: "anonymous",
            },
          ],
        };
      }
      const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
      // Preload the Inter subsets this tenant actually renders on the critical
      // text path. Every page shows base-latin glyphs ("OnlyFans", @handles,
      // URLs), so `latin` is always preloaded; the tenant's script adds one
      // more subset (Greek text, or the Balkan latin-ext diacritics č/ć/š/ž/đ).
      // Preloading only the script subset (or only latin) left the other one to
      // be discovered late via the CSS @font-face — a render-path stall.
      // Localized one-paragraph definition of the site, shared by the schema
      // entity nodes and llms.txt so retrieval sees ONE self-description per
      // tenant rather than three competing ones.
      const selfDescription = msg(getMessages(t.locale.lang), "llms.summary", {
        ...tenantParams(t),
      });
      const interSubsets =
        t.locale.lang === "el"
          ? ["latin", "greek"]
          : ["hr", "bs", "sr"].includes(t.locale.lang)
            ? ["latin", "balkan"]
            : ["latin"];
      return {
        meta: [
          { charSet: "utf-8" },
          { name: "viewport", content: "width=device-width, initial-scale=1" },
          { title: t.name },
          {
            name: "robots",
            content: "index, follow, max-image-preview:large, max-snippet:-1",
          },
          {
            name: "googlebot",
            content: "index, follow, max-image-preview:large, max-snippet:-1",
          },
          { name: "theme-color", content: t.themeColor },
          { property: "og:site_name", content: t.name },
          { property: "og:locale", content: t.locale.ogLocale },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          // Per-tenant 1200×630 share card (generated alongside the favicons)
          // — every social share carries THIS tenant's brand, never a
          // sibling's (the old shared og-default.jpg was Croatia-branded).
          { property: "og:image", content: `${t.siteUrl}/og/${t.key}.jpg` },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
          {
            property: "og:image:alt",
            content: `${t.name} — OnlyFans ${t.seo.country}`,
          },
          { name: "twitter:image", content: `${t.siteUrl}/og/${t.key}.jpg` },
          { name: "format-detection", content: "telephone=no" },
          { name: "google", content: "notranslate" },
          // Self-label as adult so SafeSearch classifies deliberately.
          // The RTA label is the parental-filter industry equivalent; it MUST
          // use the uppercase "RATING" name — head meta is deduped by exact
          // name, so emitting both as "rating" silently dropped the first.
          { name: "rating", content: "adult" },
          { name: "RATING", content: "RTA-5042-1996-1400-1577-RTA" },
        ],
        links: [
          // Per-tenant favicons: the SVG route renders the resolved tenant's
          // wordmark initials + accent (see routes/icon[.]svg.tsx), and the
          // raster set under /icons/{key}-*.png is generated per tenant
          // (scripts/generate-brand-assets.mjs) so raster-preferring pickers
          // (Google's SERP favicon among them) also get THIS tenant's mark —
          // never the legacy shared "HF" PNG.
          { rel: "icon", type: "image/svg+xml", href: "/icon.svg" },
          {
            rel: "icon",
            type: "image/png",
            sizes: "32x32",
            href: `/icons/${t.key}-32.png`,
          },
          // Google requires a SQUARE favicon of at least 48x48 and ignores
          // anything smaller. Until now the only raster we declared was the
          // 32x32 — under that floor — so Google had nothing usable to adopt
          // and kept serving the favicon it had already cached, which is the
          // legacy shared "HF" mark from before per-tenant icons existed.
          // The 192 is generated already; it just was never linked.
          {
            rel: "icon",
            type: "image/png",
            sizes: "192x192",
            href: `/icons/${t.key}-192.png`,
          },
          {
            rel: "apple-touch-icon",
            sizes: "180x180",
            href: `/icons/${t.key}-180.png`,
          },
          { rel: "manifest", href: "/site.webmanifest" },
          // The curated LLM index. Root-path convention is how llms.txt-aware
          // crawlers find it, but nothing in the HTML pointed at it, so any
          // agent that reads the head first had no signal it exists.
          {
            rel: "alternate",
            type: "text/markdown",
            href: "/llms.txt",
            title: "LLM index",
          },
          // Warm the connection to the Supabase image origin that serves every
          // LCP creator image (directory cards, city pages, profile hero).
          //
          // Deliberately NOT crossorigin. A CORS preconnect and a plain request
          // occupy different connection-pool entries, and every creator <img>
          // here is a plain src with no crossorigin attribute — so the
          // anonymous variant warmed a socket nothing ever used while the
          // images still paid full connection setup. Lighthouse reported both
          // halves of that at once: "unused preconnect" AND the same origin
          // listed as a preconnect candidate worth ~360ms of LCP.
          { rel: "preconnect", href: supabaseImageOrigin },
          { rel: "dns-prefetch", href: supabaseImageOrigin },
          // Preload the fonts on the critical text path (body face + H1 display
          // face) so font-display:swap settles before LCP. Inter is preloaded
          // per the subsets this tenant renders (see interSubsets above).
          ...interSubsets.map((subset) => ({
            rel: "preload",
            as: "font",
            type: "font/woff2",
            href: `/fonts/Inter-var-${subset}.woff2`,
            crossOrigin: "anonymous" as const,
          })),
          {
            rel: "preload",
            as: "font",
            type: "font/woff2",
            href: "/fonts/SpaceGrotesk-var-latin.woff2",
            crossOrigin: "anonymous",
          },
          // Balkan tenants render č/ć/š/ž/đ in headings, which live in the
          // display face's latin-ext subset — without this preload it was
          // discovered late via @font-face and stalled heading paint. (Greek
          // needs nothing extra: Space Grotesk has no Greek, so Greek
          // headings intentionally fall back to Inter — see --font-display.)
          ...(["hr", "bs", "sr"].includes(t.locale.lang)
            ? [
                {
                  rel: "preload",
                  as: "font",
                  type: "font/woff2",
                  href: "/fonts/SpaceGrotesk-var-balkan.woff2",
                  crossOrigin: "anonymous" as const,
                },
              ]
            : []),
          // hreflang: different-language tenants emit no alternates (their
          // pages are not duplicates — <html lang> + canonical carry the
          // signal). Same-language sibling clusters (gb/ie, de/at/ch, es/mx)
          // DO emit correct page-level alternates via buildMeta →
          // hreflangLinks (src/lib/seo.ts); nothing is emitted from the root
          // because a root-level pair pointed every page at the homepage —
          // the original malformed-noise bug.
        ],
        // WebSite + Organization entity nodes on EVERY page: leaf schemas
        // (CollectionPage.isPartOf, ProfilePage.isPartOf, publisher) all
        // reference these @ids, which previously resolved only on the
        // homepage and dangled everywhere else.
        // Entity nodes on every page, with the tenant's own-language
        // self-definition attached so an AI assistant reading any single
        // page can state what this site is without inferring it.
        scripts: [
          jsonLd(websiteSchema(t, selfDescription)),
          jsonLd(organizationSchema(t, selfDescription)),
        ],
      };
    },
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: React.ReactNode }) {
  const ctx = Route.useRouteContext() as
    | { tenant?: SiteConfig; designLanguage?: boolean; agencyPage?: boolean }
    | undefined;
  // Per-tenant brand accent (oklch hue/chroma) stamped inline so it is
  // SSR-correct; styles.css derives --primary and friends from these vars,
  // with a :root fallback for the rare case the attribute is absent.
  return (
    <html
      lang={
        ctx?.agencyPage
          ? "en"
          : (ctx?.tenant?.locale.lang ?? DEV_TENANT.locale.lang)
      }
      style={
        ctx?.agencyPage
          ? undefined
          : ({
              "--brand-h": String(
                (ctx?.tenant ?? DEV_TENANT).themeTokens.accentHue,
              ),
              "--brand-c": String(
                (ctx?.tenant ?? DEV_TENANT).themeTokens.accentChroma,
              ),
            } as React.CSSProperties)
      }
    >
      <head>
        <ProgressiveHead />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient, agencyPage } = Route.useRouteContext();
  const { geo } = Route.useLoaderData();

  // Expose SSR-resolved country to the client tracking layer. The Supabase
  // edge functions don't see Cloudflare's cf-ipcountry header, so without
  // this they fall back to ipapi.co (rate-limited) and frequently stamp
  // `country=null` on legitimate rows (notably SI visitors).
  //
  // Set during render, NOT in an effect: a child route's effect (e.g. the
  // profile page's trackView) runs BEFORE this parent's effect would, so an
  // effect here leaves the first profile view of a cold page load without geo.
  // A render-time assignment is in place before any child effect fires — it is
  // an idempotent global write, SSR-guarded.
  if (typeof window !== "undefined") {
    (window as Window & { __GEO__?: GeoPayload }).__GEO__ = geo;
  }

  // Site-wide traffic, including the homepage. Mounted here so it survives
  // every navigation; the __GEO__ assignment above already ran, so the first
  // page view of a cold load carries the SSR-resolved country like the
  // creator events do.
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      {/* Live-activity toasts (bottom-right, all public pages). Mounted at
          the root so pacing/session caps survive navigation; renders nothing
          for bots, on /admin, or when there is no real recent activity. */}
      {!agencyPage && <DirectoryEnhancements />}
    </QueryClientProvider>
  );
}

function DirectoryEnhancements() {
  usePageViewTracking();
  return <ClientEnhancements />;
}
