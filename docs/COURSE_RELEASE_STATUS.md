# Course and design production release status

**Status: deployed in the combined PR #16 release.** The previous blocked workflow attempt below is historical.

On 6 December 2026, the authenticated Cloudflare connection published merged source `5b6342a97233c7eb4f0f04dfe0b309d039a4616a`, preserving PRs #14–15 and adding agency blog publishing/basic analytics. The initial rollout was Worker version `af77b879-693c-4f6f-8127-57415b18155d`, deployment `f19807a9-5dc0-4245-bb5f-97cd6645af6e`, at 17:41:05 UTC and 100% traffic. The server secret and hourly cleanup schedule were verified without exposing or changing the secret. All six country zones and twelve apex/www bindings were verified. A later asset-header correction makes photography notices render as HTML.

The combined release passes 1,537 tests (two existing skips), TypeScript, changed-file lint/format, the production build, 119 compiled native pages, eleven neutral global guide pages, 77 country isolation probes and 29 blog/security groups. Live checks verified the new course photographs, native guides, seven published content-calendar articles, country sitemaps, public HTTPS and unauthenticated admin denial. Private owner login and aggregate analytics access also passed; the verification session was signed out. See [the current production record](PRODUCTION.md).

## Source

- [PR #14](https://github.com/juresavron/onlyagencija/pull/14), required application photos, hero/admin polish and cleared course photography: squash merge `3a586703c48dc09247fe739c70e75107e42ee0fd`.
- [PR #15](https://github.com/juresavron/onlyagencija/pull/15), localized acquisition guides and 24 course-informed worksheets: squash merge `584ceec483070ba0a3cf8fa3403297ccabbc5a7b`.
- The merged application tree matches the independently validated combination of both reviewed branches. No migration, country activation, DNS, runtime secret or application retention change was performed for this attempt.

## Earlier local validation

The production build, full TypeScript check, dedicated-Worker artifact guard and 1,387 tests pass, with two existing skips. Compiled checks pass 119 native pages, 11 neutral global guide pages, 77 country-host isolation probes and the existing application/admin boundaries with external networking blocked. The guard confirms six configured country zones on the dedicated `onlytop-agency` artifact. This is local artifact validation, not an authenticated live-zone preflight or a deployment receipt.

## Earlier deployment blocker

The user-authorized [production workflow run](https://github.com/juresavron/onlyagencija/actions/runs/47671245813) targeted the merged source above. GitHub rejected the job before any steps ran:

> The job was not started because your account is locked due to a billing issue.

No upload or traffic change occurred through that workflow. Direct Wrangler checks also report that the CLI is not authenticated, so a direct Cloudflare deployment could not proceed. No credential, authentication policy or billing setting was changed. No new Cloudflare Worker version or deployment ID is asserted.

## Earlier public baseline

GET-only checks at 16:10:26 UTC found HTTP 200 on the central agency and the six released country homepages. All seven lack the new course-photo and course-credit markers. The new poolside WebP URL returns 404. These observations confirm that the course-photo update is not publicly present; they do not identify the active Worker version or independently verify private application persistence, admin sign-in or the retention scheduler. No form was submitted or private record accessed.

## Retry procedure for the earlier blocked attempt

Resolve the GitHub account billing lock, then rerun the production workflow after confirming the dedicated deployment credentials are configured. Alternatively, restore an authenticated Cloudflare deployment context for the intended account. Rebuild and guard the current source, run the authenticated configured-zone preflight and deploy only the validated artifact to `onlytop-agency`. Preserve its server-only secret, hourly schedule and six existing apex/www pairs; keep Ukraine and the UK staged. After publication, verify the live Worker version/traffic and schedule, then check every released country site, new guides/worksheets, photo assets, native SEO, redirects and the public required-photo journey. Do not treat this blocked attempt as a successful production release.
