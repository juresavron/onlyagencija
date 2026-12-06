# Agency polish and open applications — 6 December 2026

## Approved behavior

The operator requested a quieter visual presentation, clearer native copy, white text on blue panels, and applications for three new models with selection underway. The three places are agency-wide; the page does not simulate remaining availability or a live counter. The public brand stays Onlytop Agency. The application privacy operator is Only Agency.

The shared homepage removes ornamental sparkles, flags, arrows and miniature collage labels. The licensed photographic composition, credits, company-reported figures, native headings, routes and market context remain. The planning sample is one compact document with Brief, Ideas and Approval views, a short illustrative description and a semantic definition list. It does not imply completed client work.

Blue panels use white headings, figures, labels, supporting copy and source notes. Inverse buttons use blue labels on white. The exact brand blue remains `#00AFF0`; this release does not claim full contrast compliance.

## Supplied results

The operator supplied the three original statement screenshots and authorized their publication. They remain byte-identical assets. Consistency comes from matching contained image frames and diagonal Onlytop Agency overlays in both cards and enlarged dialogs. The overlay is a website presentation layer, not a destructive edit or access restriction on the source image.

| Asset                                      | Period                          | Net amount shown |
| ------------------------------------------ | ------------------------------- | ---------------- |
| `statement-july-2022.jpg`                  | July 2022                       | USD 47,913.68    |
| `statement-october-2025-february-2026.png` | 1 October 2025–20 February 2026 | USD 26,656.37    |
| `statement-june-2022-march-2023.png`       | 27 June 2022–26 March 2023      | USD 262,471.41   |

The cards state that the periods differ. Do not combine the amounts, describe all three as monthly earnings, invent creator identities or claim independent verification, typical results or guaranteed future earnings. The compiled checks compare the assets against their source hashes and verify the corresponding native copy.

## Applications and privacy

`application-release.ts` opens the real two-screen application journey. Keep name/email/market validation, optional private photos, review/edit, explicit consent, draft recovery and failure handling. Email delivery remains deferred; no public contact address is invented. Applicants receive a private reference and can save the receipt.

The notice describes 30-day retention and links to `/application/withdraw`. Withdrawal requires the private random reference and matching application email in a same-origin JSON POST, with an explicit confirmation. No reference or email goes into a browser URL. Responses do not disclose whether an application exists. Deletion removes the private photos before the row; failures retain the record for retry. The private owner activation stays unconsumed.

The new retention migration adds a service-only cursor/state table and a SECURITY INVOKER function listing old, unlinked objects in the dedicated private application-photo bucket. It does not delete storage metadata through SQL. PUBLIC, anon and authenticated access are revoked, and RLS remains enabled. The pre-existing application audit migration is not rerun.

The native Worker runs cleanup hourly at minute 15. Each invocation attempts at most 15 applications and 100 orphaned photos, with a 40-request ceiling and a 90-second total deadline. Persisted keyset cursors move past failures; finite scan cutoffs let the cursor wrap and retry failed items even while intake continues. Failures, backlog and progress are recorded without applicant details. Orphan cleanup covers uploads left behind by an uncertain database insert. A deployment through the native API must explicitly apply and verify the Worker schedule in addition to uploading its source.

## Release boundary and checks

Only deploy this application to `onlytop-agency` in Cloudflare account `a92371cf91375ec80a58c86db49c4cdb`, using its separate native configuration. Preserve the dedicated Onlyagency Supabase origin and existing server-only secret. Never copy a key into the repository, browser code, logs or deployment receipt. Retain `nodejs_compat` and `fetch_redirect_error`.

Argentina, Spain, Romania, Portugal, Poland and Greece remain released. Ukraine and the United Kingdom remain staged, and no UK country domain is invented. Native country application/privacy journeys continue to the central agency with validated context. The inherited Onlyworld/fans-network deployment is separate.

Validation covers native copy and routing, financial source hashes, withdrawal authorization and deletion ordering, partial failures, orphan age/bucket/path filtering, invoker permissions and RLS, bounded cleanup, cursor fairness, scheduler dispatch, compiled native rendering and unauthenticated admin denial. Browser review covers desktop and 390px layouts, planning view switching, matched results frames, centered uncropped enlargement, Close/Escape/focus return, and a fully mocked application-to-receipt-to-withdrawal journey. Production verification and identifiers belong in the deployment receipt after release.
