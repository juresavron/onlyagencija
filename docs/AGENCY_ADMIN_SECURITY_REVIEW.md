# Independent agency admin security review

No unresolved security blocker was found in the tested frozen implementation. SQL readiness was reported separately before API/UI readiness. Review and test changes stayed inside the isolated `/workspace/onlyagencija-admin` worktree on `codex/agency-admin`; the shared production-design worktree was not changed.

The reviewer changed only two new test files: `src/agency/admin/admin.security.test.ts` and `src/agency/admin/admin.review-db.test.ts`. Backend/UI owners implemented all application-source corrections. No real database/Auth operations, applicant-data reads, migration application, account provisioning or deployment were performed by this review. Fixtures use synthetic `example.invalid` addresses, UUIDs, keys and invitation values.

## Findings resolved by implementation owners

1. **P2 — cross-site rejection still mutated the session cookie.** The initial generic 403 handler expired the session even when origin validation rejected the request before authentication, enabling logout through a rejected cross-site navigation. The frozen handler requires successful boundary validation before an authentication failure can clear its cookie. Independent tests cover login, activation, logout, search and application writes; rejected origin/fetch-site contexts make zero backend calls and emit no Set-Cookie.
2. **P2 — credentials accepted over non-loopback HTTP.** A Secure cookie alone does not protect the initial password request. The frozen dedicated API rejects non-loopback HTTP before Auth/configuration/cookie mutation; admin HTML redirects to HTTPS. Loopback development remains available. Independent direct-handler and production-guard tests confirm the behavior.
3. **P2 — encoded aliases bypassed the early legacy-route perimeter.** Raw pathname checks allowed percent-encoded unreserved aliases such as `/%61dmin` to reach the renderer. The owner added bounded safe decoding for boundary classification, rejects malformed/encoded separators/control delimiters, and rejects encoded or duplicate-slash admin/API/server-function aliases before rendering. Tests cover single/double/deep encoding, duplicate slashes, malformed UTF-8 and central/country hosts for GET/POST/PATCH. All return 404 with no rendering or cookie mutation. Positive controls retain ordinary encoded Unicode/nonreserved public assets.

Root explicitly selected fragment-only invitations. The UI now rejects and scrubs query credentials rather than treating them as consumable invitations; parser and browser checks cover that contract.

## SQL readiness: passed

The 14 independent PGlite tests execute the real standalone application/private-storage migration followed by `20261205220000_onlyagencija_admin_review_audit.sql`, using only minimal modeled Supabase roles and storage surfaces. They verify:

- Existing rows receive revision zero with no fabricated review actor or historical timestamp.
- Status, verified actor, timestamp, revision and audit event commit together.
- Revision/status compare-and-swap rejects stale writes and ABA changes.
- No-op updates and direct revision/time/actor assignments do not fabricate audit events.
- Missing actors fail without changing the row.
- Audit permission errors and audit constraint failures roll back every status-related field.
- Service audit access is SELECT/INSERT only; browser roles cannot read/write records or invoke review functions.
- Review functions are invoker-context triggers, not security-definer review RPCs. Even a service invocation outside trigger context fails.
- RLS still denies browser records/audit access after accidental SELECT/UPDATE grants.
- Reapplying preserves existing events, private bucket denial and unrelated bucket settings.
- A failed DDL transaction rolls back its additive columns and preserves existing application data.

No SQL blocker was found against the intended original agency schema. This finding concerns the prepared SQL and its modeled execution, independently of any later operator action against the actual agency database.

## API/security readiness: passed

The 86 independent adversarial tests use injected Auth/REST/storage responses. A global fetch trap fails any accidental live network access. Coverage includes authorization before data; missing/duplicate/malformed cookies; refusal of browser Bearer fallback; strict server app_metadata boolean; ignored client metadata and inherited roles; dedicated project-only credentials; no redirect forwarding; cross-site/HTTP boundaries; all country hosts and inherited admin isolation; encoded routing aliases; IDOR and bound object paths; MIME/actual size/stream limits; safe Content-Disposition encoding; response redaction; validation before consuming invitations; metadata before password writes; failed activation without false session success; strict status-write fields; absent revision migration; and rejected status confirmation without a revision increment.

The owner’s workflow suite supplies the complementary happy paths. The review does not substitute mocked Auth verdicts for an actual provisioned-account/live-storage integration check.

## UI lifetime readiness: passed

The independent headless browser probe mounts the actual admin component under React StrictMode against the development server. Every Auth/admin API request is intercepted with synthetic responses; no Supabase request reaches a live service. It verifies:

- The fragment is scrubbed before any API request; a valid invite survives effect replay.
- Invalid fields consume no invite; one valid submit sends exactly one activation POST.
- The invitation is absent from local/session storage and the cleaned address.
- Concurrent focus/visibility events deduplicate to one session check.
- A subsequent expired-session response immediately removes the private workspace.
- A fresh remount without the link does not resurrect an invitation.
- Query invitations become a cleaned invalid-invite state with zero API calls.
- No browser page errors occur.

Read-only component review also confirms HTTP(S)-only external profile links with noopener/noreferrer, no raw HTML rendering, no browser token storage, aborts on view/session changes, and blob URL revocation on photo unmount. The UI owner separately ran its interaction, transport, responsive and photo-dialog checks.

## Reproduction and evidence

- `vitest run src/agency/admin/admin.review-db.test.ts`: **14 passed**.
- `vitest run src/agency/admin/admin.security.test.ts`: **86 passed** after the encoded-perimeter correction.
- Scoped ESLint for both new tests: passed.
- Final TypeScript `--noEmit`: passed with the frozen source.
- `strictmode-lifetime.py` / `strictmode-lifetime.json`: reproducible browser lifetime probe and measurements.
- `strictmode-after-activation.png`, `strictmode-query-rejected.png`: synthetic browser states.

No full build/full repository suite was run by this reviewer; root owns final integration checks.
