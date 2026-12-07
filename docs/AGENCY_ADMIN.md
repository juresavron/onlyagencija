# Onlytop Agency applications admin

This is a dedicated agency workspace at `/admin` on the central Onlytop site. `/agency-admin` redirects to the new address, preserving bookmark queries and browser fragments. Its layout follows Onlyworld's sidebar, page headers, cards and inbox patterns. It does not expose the inherited Fans Network admin subroutes, tenant providers, database, users or directory operations. Country domains reject both admin entry paths and the admin API.

## Release status and verification boundary

The selected owner Auth account has been provisioned in the agency project with the explicit trusted admin flag. An invitation was generated without sending an email, and its activation details are stored privately outside the repository. The activation has not been consumed. No password, owner address, invite token or server key is committed.

PR #10 has been merged and the project handoff records the review/audit migration as applied. The production sign-in page is **https://onlytopagency.com/admin**. A public GET of its session API returns 401 without a session, and all five country hosts reject the admin page/API. Do not rerun the migration as a UI setup step.

Authenticated inbox, detail, photo and status workflows are tested with isolated/mock data. This UI review does not consume the private owner invitation, sign in to a production account, inspect real applications or confirm current Worker credentials. A live sign-in and private application review remain separate operator checks. Public intake is now open; admin empty-state copy follows `PUBLIC_APPLICATIONS_OPEN` rather than the old closed-intake assumption. The admin manages applications and private photos; blog articles are maintained in the localized source catalogs.

See [the current candidate's hero/admin polish report](HERO_ADMIN_POLISH.md) for updated screenshots and fixture-based checks.

The original PR #10 integration checks passed 1,257 tests with two credential-gated skips, plus TypeScript, changed-source lint and the production build. These are historical release checks, not a fresh production login. The compiled Worker checks covered 84 native pages, six global guide pages, country isolation and private admin registration, unauthenticated denials, same-origin/cookie safety and encoded legacy-route exclusion with external networking blocked. See [the security review](AGENCY_ADMIN_SECURITY_REVIEW.md) and [the UI review](AGENCY_ADMIN_UI_REVIEW.md). Screenshots use intercepted QA fixtures: [inbox](screenshots/agency-admin/inbox-desktop.png) and [mobile detail](screenshots/agency-admin/detail-mobile.png).

## First-owner activation

Only a deliberately provisioned account in the agency project can sign in. The Auth server must return the boolean `app_metadata.onlytop_agency_admin: true`. Client-editable `user_metadata`, an email match, old template roles and truthy strings do not grant access. Every private API request asks the agency Auth server to verify the current user and flag again.

The operator must provision the chosen owner through the agency project's secure Auth administration. Do not copy an old template owner address or put an address/password/key in source control. The provisioning sequence is:

1. Verify the project is `twdsyvypmqyjsrxjrzih` and the selected account is the intended person.
2. Generate an **invite link without sending an email**, using the project's trusted Auth administration (`generateLink` with type `invite`). Do not use a public signup or a first-user bootstrap.
3. Give only that resulting user the explicit trusted application-metadata flag. Preserve any unrelated application metadata. No other user receives a role.
4. Construct the private activation URL from the trusted central agency origin and the returned hashed invite token: `/admin#token_hash=…`. Use a fragment, never a query parameter or an arbitrary provider redirect URL. Deliver it privately; do not commit or log it.
5. The recipient opens the link and sets their password. The UI scrubs the fragment from browser history. The server validates the password before consuming the one-use invite, verifies the invited user's trusted admin flag, and only then updates their password and issues a session cookie.

The activation endpoint does not create an account or grant a role. Passwords require 12–128 characters, cannot consist entirely of whitespace and cannot contain ASCII control characters. The exact user-entered password is not trimmed. Invalid/expired invites return a distinct `invalid_invite` result; temporary Auth errors are not presented as expiry. If a password update may have completed before a network failure, the recipient can try ordinary sign-in; an administrator can issue an appropriate replacement through secure Auth administration when necessary. There is no public reset-email or signup action in this release.

Revoke access by removing the trusted metadata flag through authorized Auth administration. Subsequent private requests are denied and the UI clears its private state. The API never accepts a flag or role from a request body.

## Runtime configuration

The native Worker needs the real agency project's server-only `ONLYAGENCIJA_SUPABASE_SECRET_KEY`, together with `ONLYAGENCIJA_SUPABASE_URL`. The URL is pinned to `https://twdsyvypmqyjsrxjrzih.supabase.co`; another project, credentials in a URL, a path/query or a redirect is rejected. The managed Cloud environment's proxy-backed secret binding is not automatically a native Cloudflare Worker secret. Configure the Worker securely; never copy a key into `VITE_` variables, client code, logs or this document.

Authentication tokens stay in a host-only `__Host-` cookie with `HttpOnly`, `Secure`, `SameSite=Strict`, `Path=/` and a lifetime capped at one hour. No access/refresh token is returned in browser JSON. There is no persistent browser draft/session containing application records or photos. Sessions expire rather than silently persisting indefinitely; the operator signs in again when required. Non-loopback HTTP admin pages redirect to HTTPS, and plaintext admin API requests are rejected. Local development retains the Secure cookie and uses mocked browser workflows for verification.

The panel and all API responses are noindexed, not stored by HTTP caches, and use a no-referrer policy. Writes require the exact same-origin `Origin`; cross-site/fetch-site rejections do not set or clear a session cookie. Inherited `/admin/*` subroutes and server functions remain unavailable. Public intake and country-release gates remain unchanged.

## Application workflow

- The inbox has 25-row pagination, market/status filters and name/email/reference search. Search text stays in component memory and a POST request body rather than the browser address or the public API request URL.
- The existing statuses remain `new`, `reviewing`, `contacted`, `closed`. The UI distinguishes loading, failed reads, empty results and an expired/denied session.
- Details return applicant fields and bounded attachment metadata. They do not return private Storage paths or signed/public download URLs.
- Photo requests authenticate again, load the selected application's record and match the requested photo ID to its stored metadata. Bucket/object paths are constructed only from the bound server metadata and UUIDs. MIME type, size and path boundaries are enforced. The private image response uses no-store headers; the UI revokes object URLs when private state is cleared.
- No application, photo, user, invitation or status change is created by the automated browser/backend checks. Fixtures use mocked or isolated data.

## Review revision and audit migration

Apply only the reviewed agency migration, after the original private-intake migration:

```text
supabase/migrations/20261205220000_onlyagencija_admin_review_audit.sql
```

Use the **primary** database source in the correct project's SQL editor. Do not run the inherited migration history. This additive migration does not provision users, open intake, publish attachments or grant browser access.

It adds a revision, an actual status-update timestamp and an audit actor. Existing rows retain a null update timestamp because no historical review time is known. A status change increments the revision and stamps its real database statement time. The audit entry records the prior/new status, actor UUID, revision and time in the same transaction. A no-op creates no review event. A failed audit insert rolls back the status change. The server atomically compares the expected revision and status, so stale edits—including a status that changed and later returned to its original value—return `409` instead of overwriting newer work.

The audit table has RLS enabled, no browser policy/grants, and only SELECT/INSERT privileges for the server role. Application/photo privacy is preserved; unrelated tables and buckets are untouched. Reapplying the migration preserves records and audit events. If PostgREST has not yet refreshed its schema after the committed DDL, an authorized SQL operator can issue `NOTIFY pgrst, 'reload schema';`.

Before this migration exists, authorized users can still read applications and photos. The API exposes `canUpdateStatus: false`, a null revision and an honest setup state. Status writes return unavailable rather than pretending they were saved. Applying a migration alone does not establish that the native Worker credentials or first-owner activation are ready.

## Verification

Backend and browser tests must use injected/mocked service responses or the isolated PostgreSQL test engine. Required checks cover unauthorized and non-admin reads; server-metadata-only authorization; origin/HTTPS/cookie boundaries; activation ordering; pagination/search errors; ID/path/photo isolation; exact revision conflicts; audit rollback; and the continued country/legacy-admin denial. A real login, role grant, activation, schema application or production publish is an explicitly recorded operator step, not a result inferred from a local build.
