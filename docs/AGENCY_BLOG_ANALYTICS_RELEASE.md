# Agency blog and basic analytics

## Onlyworld referral follow-up — 7 December 2026

The reviewed follow-up adds `onlyworld` as one broad referral category, labelled
**Onlyworld network** in the existing private Analytics section. Only exact apex
and www hosts from the 25-market network are recognized. A referrer that the
browser withholds remains Direct / unknown; this does not measure unique people,
cross-site journeys or attribution to individual applications. Analytics payloads
and counter storage contain no paths, queries, fragments or raw hostnames. Normal
navigation can still send an origin-only Referer under the source site's
`strict-origin-when-cross-origin` policy; analytics POSTs use `no-referrer`.

Apply only
`supabase/migrations/20261207120000_onlyagencija_onlyworld_referrals.sql` to the
dedicated agency project **before** deploying this collector version. It expands
one existing CHECK constraint, preserving counters, grants, RLS and 12-month
retention. Existing Other totals are not reclassified or reconstructed. The
migration has been tested locally, including repeat application and denied
browser access; it has not been applied to production by this follow-up task.

Refresh any already-open admin tabs after deployment so their strict response
schema recognizes the new category. An old-build rollback after Onlyworld
counters have been collected cannot display those summaries until the current
build is restored; stored totals remain intact. Do not delete/relabel the new
rows or narrow the database constraint as a rollback shortcut.

Search Console account work and permissioned operator evidence are documented in
[SEARCH_CONSOLE_RELEASE.md](SEARCH_CONSOLE_RELEASE.md) and
[TRUST_INPUTS.md](TRUST_INPUTS.md).

## Product scope

The user asked for Onlyworld's design and analytics, then clarified that the priorities are simple analytics, blogs and stronger agency SEO. The private workspace has three sections: Applications, Analytics and Blog. It reuses Onlyworld's sidebar, topbar, cards and controls around the agency's existing server-verified session. Directory listings, promotion orders, creator imports and other directory business tools are excluded from this release.

## Publishing

The existing ten practical guides in each of the eight market packs remain source-managed, with their original URLs and language. The blog workspace links this inventory and manages new structured articles independently. Country sites use `/insights` and `/insights/<slug>`; central preview contexts use `/markets/<market>/insights`, with a neutral English `/insights`.

Drafts contain a title, search description, introduction, sections and links to the existing guides/services. Content is plaintext and rendered with escaped React nodes. Draft saving does not publish. Private preview uses the same article body renderer. Publish and unpublish are explicit actions; draft changes stay separate from the public snapshot. Revision comparisons prevent stale edits from replacing newer work. The first publication date is stable; public modification dates reflect real publication changes, never an ordinary draft save.

`onlyagencija_blog_posts` is RLS-protected, with no PUBLIC, anon or authenticated access. Only the server role can read/write it. The public endpoint returns selected published metadata or a published snapshot; it never returns drafts, actor IDs, revisions or private state. Country hosts determine their own market. Unpublished/unknown articles return 404, and CMS outages return a retryable service error. No server key reaches the client.

The launch content is reviewed in `content/agency-blog-launch.json`: a practical weekly OnlyFans content-calendar guide in English and the six released market languages, with native vocabulary and a shared translation key. It contains an illustrative planning template, concrete preparation/review steps and links to relevant services and existing guides. It does not invent clients, offices, income, legal advice or results. Publication is a separate verified operator step after the migration and code release.

## Search behavior

Each public article has its own title, description, canonical URL, language, social metadata, Article structured data and breadcrumbs. Published translation peers generate reciprocal hreflang links only for released country domains. Draft and future content is excluded. Country sitemaps include the live blog index and actual published article URLs with genuine modification dates. Existing source URLs remain discoverable if the publishing database is temporarily unavailable.

Argentina, Spain, Romania, Portugal, Poland and Greece remain released. Ukraine/UK and central workers.dev references remain noindexed; no UK domain or local office is invented. Public navigation links the new blog, and articles link relevant native guides, services and the application journey. SEO work follows Google's [people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [Article documentation](https://developers.google.com/search/docs/appearance/structured-data/article) and [localized-page guidance](https://developers.google.com/search/docs/specialty/international/localized-versions). This release does not claim measured ranking improvements.

## Analytics and retention

The first-party collector counts public page views, known published article slugs, broad referral categories and validated market/site context. It has a strict bounded schema, same-origin/HTTPS checks, bot filtering and Do Not Track/Global Privacy Control support. It stores daily dimensional counters without cookies, visitor/session IDs, fingerprints, IP addresses, user agents, full URLs, query strings or form entries. Hosting platforms separately process request metadata to deliver the service.

The private dashboard provides 7/30/90-day views, daily charts, top pages/articles, source/country breakdowns and aggregate CSV export. Unknown periods before the first retained observation are unavailable rather than fabricated zeros. Views count page loads, not unique people. Anonymous collectors cannot authenticate visitors, and aggregate counters are not an audited billing record.

Application metrics are labelled as **currently retained applications** within the selected period. Withdrawal and the 30-day retention process remove records, so these metrics cannot reconstruct all-time applications. No historical conversions or visitor-level funnel are invented.

`onlyagencija_daily_analytics` and its invoker RPCs are service-only, with RLS and browser grants revoked. Daily aggregate counters are retained for 12 months. A bounded cleanup runs alongside the existing hourly application retention; failures in either job do not prevent attempting the other. The 30-day application/photo policy is unchanged. The privacy notice describes the new aggregate analytics in every agency language.

## Release and validation

Deploy only to the dedicated `onlytop-agency` Worker using the separate native agency configuration, existing server-only binding and hourly schedule. Apply only the reviewed new blog/analytics migrations (including the additive guide-dimension expansion); do not rerun the previous audit or application-retention migrations. Keep the Onlyworld/fans-network project and its live data separate.

Verification covers Auth before private dispatch, source/private route isolation, published-only reads, revision conflicts, trigger/RLS privileges, country/translation metadata, draft denial, sitemap changes and outage handling, aggregate-only collection and article validation. Browser checks use an isolated local compiled preview with synthetic data and no production requests. After deployment, verify real native pages, published article metadata and sitemaps, private admin denial, aggregate data access and each real publication receipt. Credentials never belong in verification artifacts.
