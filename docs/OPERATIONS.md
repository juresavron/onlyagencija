# Agency operational verification

This runbook separates public delivery checks from the private application and retention service. A successful homepage or sitemap response does not prove that private persistence or cleanup is working. The scripts and workflows below do not change domains, billing, secrets, database state or application records.

## Public health monitoring

Run with Node 24:

```sh
NODE_USE_ENV_PROXY=1 node scripts/check-agency-health.mjs
```

The command derives the approved six `.com` sites from the source registry and also enforces the explicit six-host allowlist. It plans 24 public HTTPS GET probes: apex homepage, robots, sitemap and `www` redirect for each site. Work that reaches the overall deadline fails without starting further requests. No authorization, cookies, form submissions, private APIs or database queries are sent. TLS verification remains on and redirects are not automatically followed. A `www` response must be a permanent redirect to that site's exact HTTPS apex.

Checks cover native HTML language, one OnlyFans H1, agency title, self-canonical, indexing headers/meta, crawler access and one matching robots sitemap declaration. A bounded sitemap XML parser rejects malformed nesting, DTDs/custom entities, invalid XML characters/declarations, missing source routes, duplicate/foreign/retired URLs, private/internal routes, and an empty journal index without a published article. It does not invent a fixed CMS article count or require unpublished Ukrainian content. A published article must have its journal index in the sitemap.

There are at most four concurrent requests, a 12-second per-request timeout, a 90-second total deadline and a 1 MiB response limit. Failure produces a nonzero exit status and a structured, public-only receipt on stdout. This is a delivery/metadata smoke check, not a Google indexing or ranking check, a complete browser audit, or an application-storage probe.

`.github/workflows/monitor-agency.yml` schedules these checks at minutes 7 and 37 UTC and permits manual runs. Its permissions are `contents: read`; no deployment or application secrets are needed. GitHub may delay scheduled jobs. Review the failing workflow run to identify the site/check. GitHub account billing/access must permit Actions before this monitor can run. Owner alert/notification preferences and an external uptime service require separate account setup; this source change does not claim that external alerts are already enabled or send any messages.

The deployment workflow also runs the monitor's synthetic tests and verifies the six public sites after a successful Worker publish. A failed post-deploy check makes the workflow fail; it does not automatically roll back, change DNS or consume private data. Use the actual deployment receipt and review the failing response before deciding on rollback.

## Verify scheduled privacy cleanup

The dedicated Worker must retain the cron `15 * * * *`, with the existing agency runtime marker, dedicated Supabase origin and server-only binding. `scripts/check-agency-deployment.mjs guard` verifies the compiled configuration's required hourly trigger. This does not independently prove that the live Worker has that trigger; a direct API upload must preserve/apply it and verify the live Worker schedule through the intended Cloudflare account.

The scheduled handler starts application/photo retention and aggregate analytics pruning independently with `Promise.allSettled`; a rejection in either job makes the invocation fail after both attempts. Do not change retention to make monitoring pass. Application/photo retention remains 30 days; aggregate analytics retain their separate 12-month policy.

Application cleanup is already bounded: up to 15 applications, 100 orphaned photos and 40 upstream requests, with a 90-second wall deadline. Keyset cursors move past failures; finite scan cutoffs allow retries after wrapping. Object deletion precedes matching record deletion. The state row is service-only, revision-checked and contains progress/result counts without applicant names, email addresses or photo bytes.

An authorized operator can inspect only the aggregate state in the dedicated Onlyagency database:

```sql
select
  last_run_at,
  now() - last_run_at as since_last_run,
  revision,
  last_result
from public.onlyagencija_application_retention_state
where id = true;
```

This query is documented for the operator; it was not run by the public monitor. Do not grant the browser, public roles or an anonymous health endpoint access to this table. Never place the server key in a URL, repository, monitoring service or output receipt.

Interpretation:

- A null `last_run_at`, or one more than two hours old, needs investigation of the live schedule, deployment bindings and Worker errors. The two-hour threshold is an operational escalation window, not a new retention promise.
- `failed`, `orphanFailed` or `timedOut` in `last_result` indicate a cleanup attempt needing attention. Review sanitized Worker errors and service availability; do not dump application rows or photo paths into logs.
- `applicationBacklog` or `orphanBacklog` can be normal when a bounded batch is full. Check the next invocations and cursor progress. Persistent backlog, repeatedly identical revisions or recurring failures need capacity/service investigation.
- The saved state alone cannot verify analytics pruning. Review the scheduled invocation result and the aggregate analytics retention check separately through the authorized account.

Do not manually trigger production cleanup, run deletion SQL, reread private applicant content or rerun historical migrations merely to validate a new layout release. Set up a private alert on stale/failed aggregate cleanup through the operator's approved monitoring account if desired; that account configuration is not provided by a public website check.

## Application lifecycle verification

Use synthetic isolated fixtures for routine verification. Existing tests cover multipart photo validation, private object and row persistence, failure cleanup, global/native context, server-verified admin authorization, private photo transport, revision-safe review, withdrawal and bounded scheduled retention. The operational lifecycle regression connects the real request handlers and private storage adapter with one in-memory service transport, proving that the saved record/photo can be reviewed and then removed without any external request.

For a deliberate live release test, an authorized operator must choose the test record and cleanup plan. Use a clearly labelled synthetic application and a non-sensitive test image, confirm a receipt only after private persistence, verify admin-only review/photo access, then withdraw that exact reference/email and confirm inaccessible record/photo state. Do not substitute someone else's real application or assume a successful 401 probe proves the authenticated workflow. No such production submission, private record access or live deletion is performed by this source work.

## Account-only follow-up

The following cannot be established from a public GET monitor or local fixtures: the currently active Cloudflare version/traffic and triggers, private server bindings, last real cleanup state, owner sign-in, actual application persistence, external alert delivery, Search Console verification/submission or Google indexing. Those require the corresponding authorized account/session. Keep the public monitor useful and bounded rather than adding a credential-bearing health endpoint.
