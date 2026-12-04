# Local agency SEO release

## Scope

The seven purchased country domains are agency websites. Their homepages explain the actual planning offer in es-AR, es-ES, uk-UA, ro-RO, pt-PT, pl-PL and el-GR. The UK has an en-GB internal market page; its domain remains unset. The public brand is Onlytop Agency. Germany and Onlyworld's directory domains are outside this release.

Each homepage uses the shared six-section layout: offer, concrete service outputs, explicitly illustrative brief, responsibilities and fees/access/exit disclosures, FAQs, and application. There are no invented offices, clients, testimonials, earnings or local service-language promises. Search phrases are editorial hypotheses; no search volume or ranking result is claimed.

Country applications and legal notices continue on the central Worker with validated market context. The same catalog language covers navigation, validation, photo selection/inspection, review, recovery, confirmation and legal copy. Known-country applications infer the market; generic applications retain the country selector. Private photo storage and the real write-only API are unchanged. The illustrative demo remains separate and never submits.

## Technical structure

- `src/agency/locales` holds typed country landing and application/legal catalogs.
- `locale.ts` gives host identity priority over queries. Unknown countries never fall back to another market.
- `seo.ts` supplies native titles/descriptions, HTML language, Open Graph, self-canonicals, actual equivalent-page alternates, truthful shared Organization/WebSite/Service data, and database-independent country robots/sitemaps.
- Each country initially has one substantive canonical content URL, `/`. No speculative service, city, directory or profile pages are added to its sitemap.
- Only verified indexable peers participate in reciprocal hreflang, including self. The UK is excluded while its domain is unset. Query-prefilled application states and demos stay noindex.
- Ukrainian uses licensed self-hosted Inter Cyrillic; Greek, Polish and Romanian load the appropriate existing script subsets.

## Publication state

Country launch code was merged in PR #4 (`a7176bd`). This does **not** establish deployed domains. Cloudflare was signed out during preparation and native Wrangler was unauthenticated. The GitHub deployment run [47443034081](https://github.com/juresavron/onlyagencija/actions/runs/47443034081) could not start because of the account billing lock; it never uploaded a Worker.

No country routes are configured yet in `wrangler.jsonc`; `src/agency/seo-release.ts` therefore has an empty `INDEXABLE_AGENCY_MARKETS` allowlist. Staged country HTML stays noindex, while robots permits crawlers to read that directive. Sitemap entries and language alternates appear only after deliberate indexing release.

Public DNS preflight found delegated Cloudflare zones but no apex address answers for six domains. Ukraine returned NXDOMAIN; its registration/delegation/account state needs authenticated verification. No DNS records were changed. Domain ownership, active zones and exact apex/www Worker bindings must be checked in the owner's Cloudflare account.

## Release sequence

1. Restore Cloudflare access. Verify the dedicated account and the seven exact zones; resolve Ukraine's observed DNS state without assuming registration failure. Never deploy the inherited `fans-network` Worker or change Onlyworld domains.
2. Configure only verified complete apex/www `custom_domain` pairs for `onlytop-agency`. Build, run the deployment guard and read-only zone preflight, then deploy the native content with indexing still staged. See `PRODUCTION.md` for credential handling and commands.
3. Check actual HTTPS HTML per domain: native content/lang, canonical redirects, metadata, assets/hydration, application context, robots, sitemap and failure behavior. Verify the real private application storage separately; mocked browser saves do not prove production persistence. Existing missing operator/contact/retention facts remain disclosed in the application privacy notice.
4. Add only successfully verified market IDs to `INDEXABLE_AGENCY_MARKETS`, rebuild and deploy. The guard rejects an indexing release without its configured apex/www pair. Recheck that successful homepages are indexable, private/error/preview pages are not, and hreflang is reciprocal among released peers.
5. Verify the domains in Google Search Console, submit each actual sitemap and inspect its canonical homepage. Measure local creator-intent impressions, clicks and qualified applications. First place is the objective; deployment and structured data do not establish it.

The earlier inventory and content rationale are in `LOCAL_AGENCY_SEO_PLAN.md`. Native editorial/SERP review, real approved creator evidence and actual operator/contact facts remain separate inputs; they have not been fabricated to fill the page.

## Verification

- Production build, TypeScript and changed-source ESLint passed.
- The full test suite passed: 1,068 tests, with two existing skips across 74 files.
- The artifact-only Miniflare harness dispatches actual HTTPS URLs for all seven country hosts, with external network access blocked. It checks raw SSR language/H1, unique canonical/description, native metadata/entities, real font bytes, staging/index policy, crawler files and redirects. Run `node scripts/test-agency-compiled.mjs` after a fresh build.
- Browser checks covered 40 country layouts across all eight markets, including narrow phones and 200% text, plus eight keyboard/mobile-menu journeys. No overflow or runtime errors were observed.
- Native application/validation/privacy/terms/receipt journeys passed in all eight markets using mocked API responses. Photo-error/retry behavior and the legacy saved-market conflict regression also passed. No real applications were sent by those checks.
- Representative captures: [Spain desktop](screenshots/local-agency-spain-desktop.png) and [Ukraine mobile](screenshots/local-agency-ukraine-mobile.png).

These are local code/artifact checks. They do not verify deployed HTTPS, real production storage, Google indexing or rankings.
