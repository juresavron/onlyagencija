# Onlytop Agency production deployment

## Current domain state — 6 December 2026

At the user's request, all eight Onlytop domains are disconnected from websites:
`onlytop.eu`, `onlytopargentina.eu`, `onlytopspain.eu`, `onlytopukraine.eu`,
`onlytopromania.eu`, `onlytopportugal.eu`, `onlytoppoland.eu` and
`onlytopgreece.eu`. The twelve attached country apex/www Worker custom domains
were detached through the authenticated Cloudflare API. The base domain and
Ukraine were already unattached. All eight zones remain present, and existing
verification TXT records were preserved. No zone or registration was deleted.

Verified afterward: no matching Worker custom domains, no zone Worker routes,
and no apex/www/wildcard website A/AAAA/CNAME records remain. The saved deployment
now has `routes: []`, and the source indexing release allowlist is empty. Tests
for released-domain behavior use explicit fixtures rather than assuming the live
deployment still has attached country hosts. The central Worker and its content,
applications, private admin, secrets and retention schedule were not redeployed
or changed by this connection removal. Older release records below are historical.

The dedicated Cloudflare Worker is **`onlytop-agency`**, with `workers_dev: true`.
The user has authorized launching the global agency and all seven purchased
country **agency websites**. These hosts serve local agency homepages, not
creator directories. Native agency pages and editorial SEO are live on the six released country domains.
Onlyworld's 25 tenant websites, its `fans-network` Worker and their domain
bindings are excluded from this release. Public branding is Onlytop Agency;
internal `ONLYAGENCIJA_*` bindings and application storage names remain unchanged.

## Current release

[PR #16](https://github.com/juresavron/onlyagencija/pull/16), merged as `5b6342a97233c7eb4f0f04dfe0b309d039a4616a`, combines the existing course/photography/application work from PRs #14–15 with the focused Applications, Analytics and Blog workspace. The merged application tree matched the validated local tree `782aa6c9942ba6884c3011243b3553c67154b2bf` exactly. An authenticated Cloudflare connection deployed it to the dedicated agency Worker; the earlier GitHub billing lock did not block this deployment path.

The initial rollout at **2026-12-06 17:41:05 UTC** was Worker version `af77b879-693c-4f6f-8127-57415b18155d`, deployment `f19807a9-5dc0-4245-bb5f-97cd6645af6e`, serving 100% of traffic. This is the initial rollout receipt, not a claim that no later asset-header correction exists. Authenticated checks confirmed the existing server-only binding, dedicated Supabase URL, compatibility flags and hourly `15 * * * *` cleanup schedule. The six active country zones and all twelve apex/www Worker bindings were verified; no domain or DNS change was required.

The six released countries now have ten source guides each, four service pages, a blog index and a published native content-calendar article. Ten neutral English guides and an additional English content-calendar article are available centrally. The seven new articles were published through the verified agency-admin API, after confirming their drafts were private, with genuine publication dates and separate public snapshots. Country article translations link reciprocally and each country sitemap contains nineteen canonical URLs. Central English and Ukraine/UK remain noindexed; Ukraine/UK are not activated.

Private owner sign-in, all three analytics periods and the seven-article admin list returned successful responses. Unauthenticated central private APIs returned 401; country hosts deny admin routes. The release session was signed out after verification. Analytics begin with real collection and do not invent historical traffic. The new blog/analytics migrations and additive guide-key constraint were applied with RLS and browser access denial verified; previous audit/retention migrations were not rerun. No server secret was retrieved or replaced. See [the publishing and analytics contract](AGENCY_BLOG_ANALYTICS_RELEASE.md).

Applications remain open for three agency-wide places, with selection underway. The current three-step journey requires at least one private portfolio photo, with one to three JPEG/PNG/WebP files allowed. The operator is Only Agency, applications/photos retain their 30-day policy, and on-site withdrawal remains available. No application was submitted during this release's live checks.

Validation passed 1,537 unit tests (two existing skips), TypeScript, changed-file lint/format and the production build. Compiled checks passed 119 native source pages, eleven neutral global guide pages, 77 country-host isolation probes and 29 blog/security groups. Live checks verified the six country sites, seven published articles, all sixty released native guides, eleven global guide pages, dated sitemaps and matching deployed assets. A photo-notice content-type issue found during live checks is corrected by explicit HTML response rules in `public/_headers`, including normalized extensionless notice URLs. Search Console submission and ranking improvements are not claimed.

See [the earlier course release attempt and its resolution](COURSE_RELEASE_STATUS.md). Onlyworld remains outside this deployment.

## Historical releases through PR #9

The design polish from [PR #9](https://github.com/juresavron/onlyagencija/pull/9)
was published as Worker version **`608125f4-ad86-4e16-9991-7016516e5dbc`**, deployed
on 2026-12-05 at 21:15 CET (20:15 UTC) and serving 100% of production traffic.
Cloudflare deployment ID: `9e7ced1c-76a0-4557-bd06-a8ed715eecec`.
The source audit commit `a0b6839a2e34f6e1cb4c785c80b7f7e07550dabb` was
squash-merged as `36f0fa9ca7820a2ceb71597ef58a446daa910754`; the merged tree
was verified identical to the freshly built and tested source.

This release improves mobile actions/layouts, typography, native copy,
dark-preference readability, neutral global guides, and truthful closed-intake
and demo feedback. Responsive WebP derivatives serve the same licensed photos.
The six active country apex/www bindings were verified in the intended
Cloudflare account and left unchanged. Ukraine/UK and application release gates
were not opened. Onlyworld resources were outside this deployment.

Release validation:

- Fresh production build, TypeScript, changed-source ESLint and diff checks passed.
  All **1,130 tests passed**, with two existing credential-gated skips.
- Compiled checks passed **84 country pages**, **six neutral global guide pages**
  and **42 country-host isolation probes**, with external networking blocked.
- The PR audit recorded **250 passing standard viewport visits** plus enlarged
  text, dark-preference and keyboard review. Those viewport sweeps were
  predeployment checks and were not claimed as a fresh live browser sweep.
- Live HTTPS checks passed **all 72 public country pages**, checking native
  language, one H1, self-canonicals and indexability. **149 referenced asset
  responses matched the validated local build byte for byte**, including
  responsive photos, magazine marks, styles, fonts and JavaScript.
- All **12 HTTP/www redirects**, **six unknown-route 404s**, **six localized
  noindexed closed-application pages**, the central homepage and neutral global
  guides passed. No application was submitted.
- Cloudflare confirmed the new version at 100% traffic after upload. The prior
  version `a7e4cc63-5bff-4aec-bf29-b810a31ae959` remains the rollback reference.

See [the detailed design audit](FULL_DESIGN_POLISH_REVIEW.md). At that release, public intake
remained closed while operator/privacy/retention details
and private production persistence verification were outstanding. Search Console
submission and rankings are not claimed. The audit's documented primary-button
contrast constraint remains.

The preceding photographic production design was shared by the global and
native country homepages. Worker version **`a7e4cc63-5bff-4aec-bf29-b810a31ae959`**
was published earlier on 2026-12-05, superseding the editorial-only version
below. It includes the localized phone/photo collage, sourced magazine marks,
service cards, illustrative brief views, responsibilities, native guide previews
and clear closed-application navigation. See
[the full design/release record](PRODUCTION_VISUAL_RELEASE.md).

The localized editorial release from PR #6 is now live on the six active country
domains. Each sitemap contains twelve canonical URLs: the agency homepage,
guide/service indexes, five guides and four service pages. The final Worker
version is **`70fe23d9-9848-4184-9044-2ce37c1a2b02`**, published on 2026-12-05
through the authenticated API, including the Spain Spanish wording refinement.
All 72 public country pages passed live HTTPS/content/SEO checks; a browser
journey verified guide → article → service → localized closed application.
See [the editorial release record](LOCALIZED_EDITORIAL.md). Search Console
still requires Google sign-in, so no sitemap submission is recorded.

The central preview is **https://onlytop-agency.worldfans.workers.dev/** and remains
noindexed. On 2026-12-05, authenticated Cloudflare API deployment published the
native country pages and attached the twelve verified apex/www custom domains
for Argentina, Spain, Romania, Portugal, Poland and Greece. Their homepages were
checked over public HTTPS before enabling their indexing allowlist, sitemaps and
reciprocal language links. Ukraine's zone is pending and has no configured route;
its homepage stays noindexed. The UK domain remains unset.

At that release, applications were closed through `src/agency/application-release.ts`. The page
showed a localized status and the server rejected submissions before reading their
body. Intake has since opened as described in Current release above.
Google Search Console submission awaits sign-in. See
[the release record](LOCAL_AGENCY_SEO_RELEASE.md) for validation and current limits.

## Approved country hosts

| Market    | Agency hostname       | Alternate hostname        |
| --------- | --------------------- | ------------------------- |
| Argentina | `onlytopargentina.eu` | `www.onlytopargentina.eu` |
| Spain     | `onlytopspain.eu`     | `www.onlytopspain.eu`     |
| Ukraine   | `onlytopukraine.eu`   | `www.onlytopukraine.eu`   |
| Romania   | `onlytopromania.eu`   | `www.onlytopromania.eu`   |
| Portugal  | `onlytopportugal.eu`  | `www.onlytopportugal.eu`  |
| Poland    | `onlytoppoland.eu`    | `www.onlytoppoland.eu`    |
| Greece    | `onlytopgreece.eu`    | `www.onlytopgreece.eu`    |

The United Kingdom remains a supported market without a purchased hostname.
Do not infer one. `src/agency/markets.ts` still stores the approved names in the
internal `directoryDomain` field; that historical identifier does not make the
new websites directories. [DOMAINS.md](DOMAINS.md) retains the purchase and DNS
history. Its older directory-launch wording is superseded by this agency launch.

The recorded public DNS check on 2026-12-04 showed Cloudflare nameservers for
six domains and no apex A/AAAA answers. Ukraine returned `NXDOMAIN` from two
resolvers. These are dated public observations, not proof of account ownership,
active zones, current DNS state or certificate readiness. Ukraine's registration
and delegation remain unresolved until checked again with authenticated access
and public DNS.

## Manual deployment

Create the GitHub environment **`onlytop-agency-production`** and configure these
environment secrets from the verified intended Cloudflare account:

| Environment secret              | Purpose                                                                                                       |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `ONLYTOP_CLOUDFLARE_ACCOUNT_ID` | Explicit 32-character ID of the intended account                                                              |
| `ONLYTOP_CLOUDFLARE_API_TOKEN`  | Token permitted to deploy Workers and read the selected zones, DNS records and Workers custom-domain bindings |

Run the **Deploy Onlytop Agency** workflow manually. Pushes do not deploy.
The workflow typechecks, tests, builds and validates the generated
`dist/server/wrangler.json` before running Wrangler against that exact file.
The artifact guard requires the dedicated name, enabled `workers.dev`, agency
isolation, the agency Supabase project and the explicit account. It permits
`routes: []` or any complete selection of approved apex/`www` pairs, with
`custom_domain: true` on each route. Unknown or legacy domains, duplicates,
wildcards, paths, protocols, unpaired hosts and zone overrides fail the guard.
The workflow then performs a read-only preflight for configured country zones
before deploying. Empty routes need no zone requests. The preflight performs
no writes. The deployment itself attaches only the configured, verified custom
domains through Wrangler; there are no separate DNS cleanup, zone-setting or
Worker-secret commands.

Before adding the approved pairs to `wrangler.jsonc`, run the authenticated
read-only check for all seven zones:

```sh
node scripts/check-agency-deployment.mjs zones
```

It requires an explicit `CLOUDFLARE_ACCOUNT_ID` and a `CLOUDFLARE_API_TOKEN` with
zone/DNS/Worker read access. Configure credentials privately; do not paste them
into a command, source file or report. A pending Wrangler OAuth login alone does
not provide this API-token environment variable. In the managed Cloud machine,
preserve the inherited proxy and CA configuration and use Node 24 with
`NODE_USE_ENV_PROXY=1` when required by the environment.

The check requests only the approved zones. It verifies the exact account,
active zone status, apex/`www` address-record conflicts and existing Worker
bindings. A hostname already attached to `onlytop-agency` is accepted; a foreign
Worker binding or ordinary conflicting A/AAAA/CNAME record blocks deployment.
It never deletes conflicting records. Review and resolve each blocker before
adding that country's complete pair. Do not attach Ukraine until its zone and
delegation are verified. UK and all Onlyworld domains remain outside the list.

For a direct deployment, use the same verified account and a suitable token,
build first, validate the artifact and run the configured-zone preflight:

```sh
node scripts/check-agency-deployment.mjs guard
node scripts/check-agency-deployment.mjs zones --configured
```

Deploy only that validated artifact from the verified account.
Changing only a CLI Worker name cannot remove inherited custom-domain routes.
Do not deploy an old build artifact. The root `DEPLOY.md` points to this dedicated release procedure.

## Applications

`wrangler.jsonc` supplies the nonsecret runtime bindings:

```text
ONLYAGENCIJA_DEPLOYMENT=agency
ONLYAGENCIJA_SUPABASE_URL=https://twdsyvypmqyjsrxjrzih.supabase.co
```

The application adapter also needs the agency project's native server secret
configured privately on **`onlytop-agency`** as
`ONLYAGENCIJA_SUPABASE_SECRET_KEY`. The deployment workflow does not install or
replace it. A Cloud environment proxy credential binding is not itself proof
that the actual server secret is available to a deployed Worker.

Follow [SUPABASE.md](SUPABASE.md) for the agency migration, private
bucket, access boundaries and a deliberate synthetic end-to-end verification. Preserve the published Only Agency operator, 30-day retention and on-site withdrawal route. Email remains deferred; do not invent an address or claim that a public-page check verifies private storage or scheduled deletion.

## Verify the country release

Use the dedicated `workers.dev` URL reported by Wrangler. Confirm that the
homepage identifies Onlytop Agency; supported market and application links,
photos and interactive controls work; unknown routes return 404; and retained
template routes do not expose another site's content. The global preview is
noindexed. Verify storage failures never produce a successful receipt.

For every attached country, verify that `/` serves its own local agency context,
`www` redirects to the apex over HTTPS, and market/application context stays
correct through navigation and reloads. Confirm HTTPS certificate readiness and
check canonical URLs, robots and sitemap responses for that exact hostname.
The country implementation remains noindexed until the subsequent local-language
and SEO work is ready. Do not expose template-directory metadata or publish
fictional creator listings. Country applications retain the same private-storage
and operator-policy requirements as the global agency.
