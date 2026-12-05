# Localized agency guides and services

## Content

Each of the eight markets has five creator-facing guides: choosing an agency, understanding fees, reviewing a contract, account ownership/access, and starting without experience. Four dedicated pages explain the actual planning offer: brand strategy, content planning, audience/subscriber experience and operations planning. Guides link to relevant service pages and related guides; service pages link back to useful reading.

The offer remains planning support. Production, editing, posting and inbox coverage require an explicitly agreed scope. No rate, commission, legal rule, platform permission, local office, client outcome or professional credential is invented. Articles give practical questions/checklists and identify when the actual agreement needs qualified review. Byline is the brand Onlytop Agency. Publication/review dates are omitted until there is an actual publication/review record.

All UI labels and content use the market language, including distinct Argentine/Spain wording, European Portuguese and Ukrainian. Applications remain closed; editorial status links say so. No application API, schema, storage, release gate, domain activation or DNS configuration is changed by this work.

## URL and loading model

`src/agency/editorial/paths.ts` is the lightweight native URL registry. It maps stable topic/service IDs to localized ASCII or transliterated slugs. For example, Spain's fee guide is `/guias/precios-agencia-onlyfans`; Argentina's equivalent is `/guias/costos-agencia-onlyfans`.

Internal routes are `/markets/{market}/guides`, `/markets/{market}/guides/{topic}`, `/markets/{market}/services`, and `/markets/{market}/services/{service}`. Country router rewrites map native public URLs to those routes and back symmetrically. Exact known old agency `/blog` and `/services` aliases redirect to the native counterpart. Unknown, directory/profile and foreign-market slugs do not become agency articles.

Long content lives in `editorial/packs/{market}.ts`. Root SSR loads the relevant pack before generating metadata; hydration preloads that same pack before rendering. Caches are keyed by market and concurrent loads share a promise. A reader loads one market's articles rather than every language. Homepage navigation uses only the lightweight registry and the existing landing catalog.

## Search and publication

Each released country sitemap contains twelve canonical URLs: homepage, guide index, five guides, service index and four services. Hreflang maps the same topic/service across actual released peers, including self. Canonicals use the full native path and discard query state. Articles use truthful brand-authored Article data; services describe the planning scope. Native breadcrumbs and common Organization/WebSite identities remain consistent.

The approved release list remains Argentina, Spain, Romania, Portugal, Poland and Greece. Ukraine stays noindex and outside reciprocal alternates; the UK has no country domain and remains an internal noindex preview. Six approved sitemaps can be submitted after this content is deployed and verified. This development change does not itself submit anything to Google or establish rankings.

## Checks

Content/route tests verify complete topic/service sets, valid related links, host/context isolation, unknown-slug behavior, symmetric URL rewrites and concurrent market caches. SEO/server tests check actual native canonicals, equivalent alternates, schemas, crawler files and release boundaries. The compiled Worker harness checks all twelve pages for each purchased country host with outbound networking blocked. Browser checks cover native reading layouts, TOC links, discovery links and mobile navigation.

Verified for this change: production build, TypeScript, changed-source ESLint and 1,127 tests passed (two existing skips). All 84 compiled country pages and the internal UK preview passed. Browser checks passed 96 responsive layouts, eight enlarged-text menu journeys, and six compiled native-host viewport journeys across Spain, Portugal and Greece. The native-host checks used 184 local artifact GETs, with no external requests, writes or runtime errors. Native articles load only the current market pack. Representative captures: [guide index desktop](screenshots/localized-guides-desktop.png) and [article mobile](screenshots/localized-article-mobile.png).

Company/privacy details, real private storage verification and Ukraine domain activation remain separate launch work. A human native/editorial review can refine wording before promotion; the content does not claim that such a review has already occurred.
