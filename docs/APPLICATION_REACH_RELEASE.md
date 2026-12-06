# Applications and network reach

Implementation prepared 6 December 2026. The release operator applied and verified the new database constraint in the dedicated Onlyagency project. Production deployment of the matching website build is still a separate step and is not claimed here.

## Application journey

Applicants enter their details, add one to three private JPEG/PNG/WebP portfolio photographs, then review and consent before sending. No country selector, country display field or country review row is required. Existing validated native page/host context travels as hidden origin metadata; a direct main-site enquiry is `global`, never a guessed UK application. Optional support/stage context and authored answers remain recoverable in the existing same-tab draft flow. Photo bytes and consent remain outside draft storage.

The server accepts omitted/blank context as `global`, preserves the eight known localized origin IDs, and rejects arbitrary values. The new value is a private application dimension, not another public country site or an expansion of the SEO release list. The private inbox can filter and review **International** submissions. Entering Analytics or Blog from that filter resets it to All markets; analytics totals still include international submissions, and blog editing stays limited to its supported localized catalogs. Three open places, the agency-wide selection scope, 30-day retention and private administration remain unchanged.

## Applied database change

The release operator applied only `supabase/migrations/20261206223400_onlyagencija_global_application_context.sql` to the dedicated Onlyagency project `twdsyvypmqyjsrxjrzih` through the Fans connector. Post-application verification confirmed `global` plus the original eight IDs, NOT NULL, enabled RLS, denied anon/authenticated SELECT/INSERT and both status-audit/revision triggers. No production test rows were created. The migration expands one existing CHECK constraint to include `global`. It does not update stored data or alter policies, grants, private photo storage, cleanup or review/audit triggers. The previously applied audit migration must not be rerun as part of this release.

## Network statement

The user authorizes the company-provided statement that working with Onlytop Agency gives access to every Onlyworld market. The current source registry `onlyworld/src/tenants/index.ts` contains 25 markets: Greece, Bosnia and Herzegovina, Serbia, Croatia, Italy, United Kingdom, Ireland, Scotland, Germany, Austria, Switzerland, Spain, Mexico, France, Poland, Netherlands, Czechia, Denmark, Finland, Portugal, Australia, New Zealand, Norway, Sweden and Belgium. Scotland is a separate market, so the public wording says **25 markets**, not 25 countries.

The reach section now carries that statement in all eight agency languages. Its existing country links have a separate services/guides label: localized reading contexts do not imply that the network consists of eight markets. No new public country routes, local offices, audience figures or guaranteed commercial results are asserted.

## Verification

Use injected API/storage fixtures and isolated PostgreSQL only. Check global submission with a required private photo, automatic localized context, legacy/global draft recovery, exact accepted database contexts, existing-row preservation, continued browser-role denial, global admin list/filter/detail parsing and revision-audited status updates. Compiled Worker checks must confirm the hidden context and absence of a selector for both direct and native application routes, plus unchanged private-admin and country-host boundaries. Do not create synthetic production applications.

Fresh local validation passed 1,545 unit tests across 95 files, with two existing credential-gated skips. TypeScript, lint across all 21 changed source files, the production build and diff checks passed. Compiled Worker checks covered 85 native source pages, 11 neutral English guides, selector-free direct/all-eight-native application contexts, country-host isolation and unauthenticated private-admin denial with external networking blocked. Full-repository lint still reports pre-existing formatting/lint errors in inherited template files; changed source is clean.
