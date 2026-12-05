# Onlytop Agency private admin UI

Implemented only in `/workspace/onlyagencija-admin`, branch `codex/agency-admin`. Public-design worktree untouched. UI source frozen for root review; no commits or deployment by this agent.

## Delivered

- Dedicated `/agency-admin` shell, independent of AgencyFrame and inherited Supabase/tenant/admin providers. Reuses Onlyworld PageHeader, Field and source card/input/button typography and visual patterns; primary blue is #00AFF0 with white labels/icons.
- Email/password sign-in, explicit no-access/session-check failures, session expiry, retryable sign-out failure and successful sign-out. No signup/reset/contact/CMS/export/delete features were invented.
- Fragment-only owner activation (`#token_hash=`), exact 20–256 URL-safe token validation and 12–128-character password validation. The URL is scrubbed before any request. Query credentials are scrubbed and rejected without consuming them. Raw invite hash is held only in a ref and cleared on success, invalidation, cancel or access loss.
- Application inbox with the eight approved markets, four review statuses, explicit search, pagination, loading/empty/error states and safe detail links. Applicant search text stays in memory and travels in a POST body, never URL/history. Safe filter/page/application UUID context can survive reload.
- Detail view with submitted information, safe HTTP(S) profile link, consent record, private attachment inspection and internal-only status controls. Mobile order presents applicant information before review controls. Status updates include expected status/revision; a conflict requires explicit reload. An unconfigured revision store remains transparently read-only.
- Private photos fetch through the authenticated same-origin endpoint into temporary blob URLs; body consumption remains abortable. Object URLs are revoked on cleanup, account/session change or detail exit. Native preview dialog supports Escape and returns keyboard focus to its trigger. No public storage path or signed token is rendered.
- Fresh session/role checks on window focus or visibility return; duplicate events are coalesced. A 401/403 clears private workspace state. Recheck requests abort when the authenticated view is removed.
- Scoped natural wrapping, >=44px controls, 16px minimum input text, mobile cards and a desktop table. Layout padding stays compact when text is enlarged. No photo crops hide the full submitted image.

## Owned source

- `src/agency/admin/AgencyAdminPage.tsx`
- `src/agency/admin/CredentialForm.tsx`
- `src/agency/admin/AdminApplicationDetail.tsx`
- `src/agency/admin/AdminPhoto.tsx`
- `src/agency/admin/admin.css`
- `src/agency/admin/client.ts`
- `src/agency/admin/client.test.ts`
- `src/agency/admin/view.ts`
- `src/routes/agency-admin.tsx`

The shared contracts, API/server checks, migration, production headers/classification, client hydration entry and operator documentation belong to the backend/root owners. Route generation was performed by isolated Vite, without manual edits to routeTree.gen.ts.

## Verification

- Scoped ESLint: passed.
- `npx tsc --noEmit --pretty false`: passed after the independently owned security tests were corrected.
- `npx vitest run src/agency/admin/client.test.ts`: 7 tests passed. Covers POST-only personal search, safe GET filters, untrimmed passwords/activation body, cancellation while consuming a photo body, rejecting unexpected image types, auth-error preservation and malformed-list rejection.
- `check-admin.py`: 16 intercepted browser regressions passed; no page errors. Includes sign-in validation, eight markets, search privacy, paging, private image dialog, 409 conflict, CAS save payload, preserved in-memory search on return, session expiry, photo 403, read-only store, empty/error/retry, logout failure, valid/expired fragment invite and rejected query invite.
- `matrix.py`: 24 states passed at 320/390/900/1440px with 100% and 200% root text, across inbox/detail/activation, plus focus-expiry clearing. No document horizontal overflow. Additional 320px enlarged-text sign-in inspected.
- `private-preview-check.py`: 320px/200% private photo preview with an unbroken long filename fits; Escape closes it and returns focus.
- Independent security reviewer separately verified StrictMode invitation lifetime, focus/visibility deduplication, query rejection, no token storage and account/session cleanup. Its evidence is under `/workspace/design-references/agency-admin-security/`.

## Evidence

Scripts and JSON results live beside this report. Screenshots include `signin-desktop.png`, `inbox-desktop.png`, `detail-desktop.png`, `inbox-mobile.png`, `detail-mobile.png`, `signin-320-text200.png`, `inbox-320-text200.png`, `activate-320-text200.png` and `private-preview-320-text200.png`.

Every API/auth/data operation in browser QA was intercepted. Applicant rows and the stock-photo response are isolated fixtures, not production content. No real sign-in, invitation consumption, account creation, database mutation or deployment occurred. Live auth/storage and the prepared revision migration must be verified by the authorized root/backend process; this report does not imply they have been applied.

Isolated development preview remains on `http://127.0.0.1:3002/agency-admin` (normal unmocked viewing will contact the real same-origin session endpoint; QA scripts intercept every API request).
