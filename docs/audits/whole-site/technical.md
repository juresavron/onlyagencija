# Technical, search and public-safety audit

Baseline findings and individual review evidence. See [the combined audit and final implementation status](../../WHOLE_SITE_AUDIT.md) for what changed and which checks passed.

Audit date: 7 December 2026 (client date). Baseline: `b20c0d5d9dda39123d7ca32bba928546bb4f7406`. This is a source review and bounded public-read audit, with two candidate fixes implemented locally. It is not a production deployment, authenticated admin test or Google indexing/ranking receipt.

## Scope and evidence

Reviewed the current six-domain contract, host/route registry, root and leaf heads, canonical/hreflang/schema helpers, published-blog loaders and query boundaries, crawl files, static headers, image/font sources, public analytics dimensions and private-route shielding. Newest AGENTS.md directions take priority over historical `.eu` and closed-intake notes.

Eight TLS-verified public page/machine GETs sampled the main homepage, main services index and strategy page, approach, markets, an English acquisition guide, the Ukrainian blog index and its sitemap. Five additional bounded GETs sampled the main HTML/entry and three financial statement assets. No Auth, admin, private application/photo endpoint, form submission, analytics POST, database key, migration or deployment operation was used. Full response evidence is outside git in `technical-pages.json`, `technical-assets.json` and `main-public.html`. Network response timestamps in those files are UTC.

The six approved public sites are main English and five country sites (Argentina, Greece, Poland, Romania, Ukraine). Spain, Portugal and the UK remain supported internal reading/application contexts. Their noindex state and the retired `.eu` domains are deliberate; they are not launch defects and must not be reattached as redirects during this task.

## Executive assessment

The technical foundation is substantially sound. Native page identity, host isolation, real content schemas and private/public separation are already implemented. The most useful immediate correction is consistency between the sitemap and the empty-blog indexability gate. English marketing metadata also needs to reflect the actual page when shared or searched, rather than inheriting the homepage wording.

No P0 technical/public-safety blocker was established in this audit. Two confirmed source defects were fixed in the candidate. A larger styling payload and coarse referral classification are follow-up opportunities, not evidence that the site has failed Core Web Vitals or lost Google rankings.

## Confirmed defects and candidate fixes

### T1 — P1: country sitemap advertises a noindexed empty blog collection

**Baseline evidence:** `https://onlytopagencyukraine.com/insights` returns 200 with `robots=noindex, nofollow`; its visible content explains that new articles are being prepared and links the ten existing guides. `https://onlytopagencyukraine.com/sitemap.xml` nevertheless includes `/insights`. The route registry always includes the blog collection, while `blogPageHead()` only allows its indexing when there is a real published post.

**Impact:** the canonical discovery file and the page's actual indexing instruction disagree. Search engines should not be directed to an intentionally noindexed empty destination as though it is an indexable canonical content URL. This is a discovery-quality issue, not proof of a ranking penalty.

**Candidate fix:** keep `/insights` in the routable country registry, but include it in `countryAgencySitemap()` only when there is a valid published summary for that country. Preserve the 17 source URLs during an empty collection or CMS outage; include collection plus actual article URLs once published. Foreign-market or invalid-date records cannot activate the collection. The blog outage handler still returns its real 503; no empty-content success is manufactured.

**Files:** `src/agency/seo.ts`, existing sitemap/deployment integration tests, and `scripts/test-agency-compiled.mjs`'s source-only expectation. Published-blog fixture expectations remain intact. The pure route registry still contains all 18 routes.

### T2 — P2: English marketing search/social metadata is inconsistent with the destination

**Baseline evidence:** the visible titles on `/services`, `/services/strategy`, `/approach` and `/markets` are distinct, but all four emit homepage `og:title`. Services and approach also use the generic homepage search description. Strategy has its actual search description from a leaf head but retains generic homepage Open Graph copy. These are HTTP-200, indexable, self-canonical pages, so the inconsistency reaches ordinary public destinations.

**Candidate fix:** a small `public-page-meta.ts` helper uses the real English page and service copy. Root search, Open Graph and Twitter fields now agree for the clean canonical public pages. The markets leaf imports the same helper instead of overriding its description with an old eight-country sentence. The markets copy distinguishes localized reading pages from the wider 25-market network. Existing titles and URLs remain unchanged.

The helper returns metadata only for the four real public marketing paths and the four registered service IDs. It does not assign marketing identity to applications, admin, unknown paths, source guides or CMS routes. Locale-specific country pages and private page metadata retain their current owners.

### T3 — P2: main marketing pages lack the agency entity graph already present elsewhere

**Baseline evidence:** sampled main homepage, services, approach and markets contain no JSON-LD. The sampled English guide correctly carries Organization, WebSite and Article, and native country pages have their own provider-linked structure.

**Candidate fix:** the same public marketing metadata path emits a minimal common Organization, WebSite and WebPage graph, linked by stable IDs and the real canonical URL. It adds no Person, office/address, review/rating, credentials, dates, fees or performance claims. The existing safe JSON-LD serializer handles authored strings. Article and country-specific structured data remain separate.

## Follow-up opportunities

### T4 — P2 follow-up: measure and separate the public styling payload

The sampled main HTML is **304,844 decoded bytes**. A single inline style block accounts for **266,491 bytes (87%)**. Services, approach and markets also return roughly 280–285 KB decoded HTML. Source explains the trade-off: `vite.config.ts` deliberately uses Start `inlineCss:true` and `cssCodeSplit:false` so the full stylesheet is in the first document and deferred imports do not duplicate it.

This is not a measured compressed-transfer budget, LCP/INP/CLS failure or field-data conclusion. Inline critical styles can help first paint, and the progressive client entry is only 3,111 decoded bytes. The sample entry is content-hashed and served with one-year immutable caching. The three lazy statement images are modest original files (54,615 / 15,822 / 57,821 bytes); there is no evidence that rewriting or recompressing those supplied proof images is necessary.

**Next controlled performance task:** collect browser cold/warm navigation measurements under a defined mobile connection, then separate public critical styles from unused inherited/admin/demonstration styles without introducing FOUC, duplicated route CSS or a slower hero. Compare compressed bytes and visual timing before changing production cache policy. Do not mix this architecture change into the localized-link/metadata release without those measurements.

### T5 — P2 follow-up: Onlyworld referral traffic is not its own analytics category

`analyticsSourceFor()` recognizes agency-internal hosts, search and selected social networks; the current allowed source enum has no Onlyworld category. A reported referrer from an Onlyworld tenant therefore becomes `other` (or `direct` if the browser supplies no referrer). The new recruitment links can still work correctly; the current dashboard cannot claim precise Onlyworld campaign attribution.

A future privacy-preserving enhancement could classify an exact allowlist of Onlyworld origins as one aggregate source. It would require an explicit additive analytics source constraint/migration plus corresponding contracts/labels/tests; changing only the client enum would silently break collection against the current database constraint. No visitor IDs, query strings, full referrers or applicant data should cross domains. That expansion is not required for the navigation connection and was not implemented here.

### T6 — P2 follow-up: search-console and substantive Ukrainian publishing are operational work

Correct robots/canonicals and a sitemap establish technical eligibility, not Google submission/indexing or rankings. No authenticated Search Console property, sitemap submission, URL inspection or field-data read was performed. The Ukrainian site already has ten native source guides; its empty additional-article collection should remain noindexed until a substantive, operator-approved published article exists. Do not create a thin placeholder or backdate a translation just to equalize sitemap counts.

A branded social-preview image could improve shared-link presentation later; it should use approved branding/photography, with correct locale/context, and is not a prerequisite for the current text metadata fix.

## Foundations verified in source or public samples

- Exact approved domains and host-to-market resolution prevent template, retired-domain and foreign-country identity leakage. Canonicalization uses the validated registry rather than arbitrary request/query hosts.
- Five purchased country locales form their released translated alternate cluster. Unsupported internal Spain/Portugal/UK contexts stay out of public country alternates. The neutral English site's separate language strategy is intentional; an x-default link is optional rather than a blocker.
- Source guides preserve topic-specific native canonicals and reciprocal links. Their Article entities do not invent publication dates or people. CMS articles use actual published snapshots/dates and real published translation peers.
- Published reads are market-scoped, bounded, require a selected published snapshot and current publication date, and expose chosen public fields rather than drafts, revisions or actor IDs. CMS outages are distinguished from a genuine missing post.
- Public/private operations have separate boundaries. The agency-only server intercepts inherited namespaces, country hosts deny private admin paths, private responses are no-store/noindex and admin authorization is server verified. This is a source conclusion, not an authenticated production penetration test.
- Native application context is allowlisted and country-host context wins. Direct main requests remain global; no unknown market is converted to the UK. The required private-photo pipeline and 30-day retention are unchanged by this audit.
- Analytics stores bounded aggregate dimensions, does not send form values/full URLs, respects DNT/GPC and omits credentials. This audit created no analytics events.
- Responsive real photos use capped/deduplicated WebP candidates; the main portrait is high priority while statement and testimonial imagery are lazy. Self-hosted font subsets are chosen by script. No AI or photographic alteration is introduced.
- Public proof remains company-supplied metrics/statements and the five operator-supplied initialled testimonials; source/schema do not invent independent verification or ratings.

## Validation and release boundary

The candidate's focused metadata/sitemap suite passes **154 tests across four files**, with the native runtime credential unset so no live CMS read is needed. Scoped ESLint, Prettier, diff checks and an initial full TypeScript check passed. The final markets helper/leaf alignment is limited to metadata values and one import; root owns the final full TypeScript/build, compiled source/blog and responsive release checks after all agents freeze.

Implemented files: `src/agency/seo.ts`, `src/agency/public-page-meta.ts`, `src/agency/public-page-meta.test.ts`, `src/agency/seo.test.ts`, `src/agency/production.server.test.ts`, `src/agency/blog/production.integration.test.ts`, `src/routes/markets.index.tsx`, `scripts/test-agency-compiled.mjs`.

No branch push, merge, production publication, DNS/domain change, credential read, migration, private record or actual application submission was performed by this audit agent.

## T4 measured follow-up — 7 December 2026

The requested performance investigation is now implemented locally as a bounded **styling payload reduction**, preserving the original inline delivery and approved design. `src/styles.css` no longer asks Tailwind to scan every inherited source tree. It retains all agency, demo, private-admin and route-local source, the complete shared UI folder, required public/admin/analytics primitives, and root fallback/deferred presentation. All authored styles remain intact. `vite.config.ts` still uses `inlineCss:true` and `cssCodeSplit:false`; the progressive client entry is unchanged.

A read-only import inventory found 259 agency-reachable source files with no omitted class-bearing dependency. The focused `src/agency/style-sources.test.ts` regression follows real local imports and checks the resolved Tailwind source files so a future shared-component import cannot silently lose its utility styles. Conditional utilities use full literal tokens; generated admin status names refer to explicit authored CSS rather than a Tailwind safelist.

### Controlled compressed transfer evidence

Baseline was the built audit commit `985332a`, copied before performance edits. The candidate contains the frozen current application/analytics work plus the source-scan reduction. Both artifacts were served through the same local Worker/static-asset preview with actual gzip level 6 HTTP encoding. No API/private call or real form write was permitted; the preview rejects `/api/` and non-GET traffic and blocks runtime outbound requests. These are local lab results, not production Cloudflare or Core Web Vitals measurements.

| Resource                            | Original inline CSS | Retained narrower scan | Change |
| ----------------------------------- | ------------------: | ---------------------: | -----: |
| CSS in each document, decoded bytes |             267,418 |                229,220 | −14.3% |
| Homepage HTML, gzip bytes           |              52,993 |                 48,049 |  −9.3% |
| Services HTML, gzip bytes           |              48,294 |                 43,349 | −10.2% |
| Homepage HTML, decoded bytes        |             306,765 |                268,567 | −12.5% |
| Services HTML, decoded bytes        |             286,832 |                248,634 | −13.3% |

The document remains no-store and repeats inline CSS on navigation; the reduction therefore applies on both first and later page requests. The accepted change introduces no extra stylesheet request. Main and services snapshots retained one inline sheet, identical measured headline geometry and first-paint font/blue values, no horizontal overflow, no failed images and no browser runtime errors. The final broader no-JS/hydrated locale/article/demo/admin fixture checks belong to the combined release validation.

### Cold/warm timing trade-off and rejected experiment

Three fresh-browser trials used Chromium at 390 × 1000, mobile/touch, 80 ms simulated latency, 200,000 B/s download, 75,000 B/s upload and 4× CPU slowdown. Each context loaded a cold homepage, a warm services page and a warm homepage. Browser caching was enabled and there was no route interception. First-contentful-paint medians were:

| Navigation    | Original inline | Rejected blocking external CSS | Retained narrower inline |
| ------------- | --------------: | -----------------------------: | -----------------------: |
| Cold homepage |        1,204 ms |                       2,108 ms |                 1,300 ms |
| Warm services |          576 ms |                         352 ms |                   556 ms |
| Warm homepage |          660 ms |                         520 ms |                   452 ms |

The external-CSS experiment preserved the exact original CSS SHA-256 and styled first paint, reduced document transfer to roughly 9.3 KB/4.6 KB and reused the stylesheet from cache on warm requests. However, the extra blocking cold request materially worsened this lab's cold paint. That experiment was discarded; no external-delivery config or entry change remains.

The retained candidate's cold timings varied from 936 to 2,648 ms, with a 1,300 ms median, while the baseline ranged from 1,168 to 1,436 ms. The small sample, local Worker startup, process scheduling and browser variation do **not** establish a reliable cold-paint improvement. The defensible result is the measured payload reduction with unchanged delivery semantics; warm medians improved in this sample, but no universal speedup, production ranking benefit or field-vitals pass is claimed. Monitor real production CWV/field data before attempting a more complex critical-style split.

Build, the focused source-coverage regression, scoped ESLint and formatting checks passed for this change. The final combined exact-source build/TypeScript/compiled suites are recorded by the parent release review. Reproducible local artifacts, raw ResourceTiming/paint records, screenshots, compression server and benchmark scripts are outside git at `/workspace/design-references/agency-whole-site-audit/performance/`; `final-comparison.json` and `source-coverage.md` summarize them.
