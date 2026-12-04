# Onlyagencija UX and UI audit — 4 December 2026

This review covers the agency experience, its eight country markets, the unpublished creator directories, and the internal application journey. Five parallel reviewers examined visual design, accessibility, content and navigation, application behavior, and technical readiness. A separate backend review supports the new photo-upload flow.

The design direction is **the original Onlyworld blue as the primary color, with pink only in small details**. Typography, controls, layouts and real photography retain the established foundation. No AI images, invented creators, testimonials or results were added.

## Findings and changes

| Priority | Observed issue                                                                                         | Resolution                                                                                                                                                                                                     |
| -------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1       | Keyboard focus moved behind the expanded mobile menu while the body remained locked.                   | The nonmodal menu closes when focus leaves the header. Escape, outside click, navigation and desktop resize are handled.                                                                                       |
| P1       | Unknown URLs showed Greek template branding and indexable metadata.                                    | Unknown agency URLs now retain the English Onlyagencija identity and staging noindex behavior.                                                                                                                 |
| P1       | Application consent had no agency data notice; privacy and terms paths displayed another brand.        | Agency application-data and website notices replace template legal pages. The privacy link preserves enquiry context on return. Operator contact and final retention terms remain a public-launch requirement. |
| P2       | Mobile application fields started around y=971 at 320×812, below lengthy introductory guidance.        | The introduction is shorter; the application starts before supporting explanations.                                                                                                                            |
| P2       | The mobile application action was a bare plus symbol. Enlarged text clipped the desktop action.        | A visible Apply label and text-aware responsive header keep the action understandable and reachable.                                                                                                           |
| P2       | The support planner started around y=5541 on a 320px-wide screen.                                      | It follows the services immediately, with a direct Find your support action.                                                                                                                                   |
| P2       | The mobile footer repeated two eight-country lists and measured roughly 1535px.                        | Native mobile disclosures keep both groups available; desktop columns remain expanded.                                                                                                                         |
| P2       | Country service actions lost the selected service, and listing actions lost directory intent.          | Dedicated application links retain market, service, stage, plan and allowlisted listing intent.                                                                                                                |
| P2       | Directories promised discovery and offered search over a dataset with no profiles.                     | Coming-soon copy is explicit; search appears only when real published profiles exist. All eight markets remain available.                                                                                      |
| P2       | Server validation and receipt states left focus on the document body.                                  | The flow moves focus to the relevant field, failure message, step heading or confirmed receipt.                                                                                                                |
| P2       | Network and HTML failures exposed technical error strings; fields remained editable during submission. | Clear retry messages preserve entered details. Pending controls and repeat submission are guarded.                                                                                                             |
| P2       | Leaving the application discarded unfinished work.                                                     | A same-tab written draft expires after two hours and can be cleared. Consent and photo files are excluded; confirmed saves clear the draft.                                                                    |
| P2       | Client email checks disagreed with the server; empty receipt references produced no clear result.      | The client shares the application schema and validates a nonempty returned reference.                                                                                                                          |
| P2       | JavaScript or hydration failure left the form permanently preparing.                                   | A no-JavaScript explanation and a native hydration-failure reload alert provide recovery.                                                                                                                      |
| P2       | Agency hydration loaded irrelevant Greek tenant catalogs and content.                                  | Agency pages skip those preloads; retained template routes keep their own loading behavior.                                                                                                                    |
| P2       | Directory routes reused generic homepage metadata.                                                     | Country and directory titles/descriptions now reflect their actual coming-soon state.                                                                                                                          |
| P3       | Repeated introductory paragraphs delayed the homepage actions and photograph.                          | The homepage introduction is shorter. Long words and enlarged controls have additional reflow protection.                                                                                                      |

## Application and photo flow

The application has three steps: About you, Your work, and Review & apply. Country, service, multi-service plan, creator stage and directory intent feed the editable brief. Applicants review their details and give consent at the final step.

Portfolio photos are optional. The picker supports previews, removal, keyboard access and clear count/type/size limits: up to three JPEG, PNG or WebP files, at most 5 MiB each. Files remain in memory until submission and must be selected again after leaving or reloading. The written draft does not store them.

The endpoint accepts the existing JSON format or multipart data containing an `application` JSON part and repeated `photos` files. It checks request bounds, actual image signatures/container structure and file limits. Files and records are saved privately; there is no public attachment/read endpoint. Success is acknowledged only after the save completes. This is format validation, not a malware scan or a guarantee of fully decoded image content.

## Verification

Reviewers exercised ordinary widths from 320 to 1440px, light and dark themes, keyboard-only navigation, touch-sized controls, required-field errors, invalid links, reduced motion and enlarged text. Application error/success checks used intercepted responses; actual storage verification uses a separate synthetic-data destination, never the main application file.

The final UI sweep covered 27 pages, four widths and two themes (216 layout combinations), plus 200% text at 320px, English agency 404s and the three-step application. It found no overflow, browser runtime errors or third-party requests. The first mobile input starts at y=597 on 375×812. The final mobile footer, including the added privacy/terms links, fell from 1547px to 882px. Evidence is in `/workspace/design-references/results/ux-audit/`.

The privacy notice opens in a clearly labelled new tab so the original review step, selected photos and authored text remain intact. A focused check verified this with three selected photos and zero submissions.

A real isolated save verified JPEG, PNG and WebP attachments byte-for-byte, 0600 files, 0700 attachment directories, a private 0600 record, spoof rejection and no public read route. The final combined suite passed **818 tests across 67 files**, with **two optional tests skipped**. TypeScript, focused lint and the production build passed. Bundle checks confirm that local filesystem storage is stripped from production, and no server key binding/value is embedded in the browser bundle.

## Supabase integration

The user selected `https://twdsyvypmqyjsrxjrzih.supabase.co`, separate from the template database. The project is reachable and the server secret binding is configured. The dedicated `onlyagencija-application-photos` bucket was created and verified private, with 5 MiB and JPEG/PNG/WebP restrictions.

The additive agency-only migration defines `onlyagencija_applications` and a restrictive Storage policy protecting the bucket even when an existing permissive policy covers other objects. Seven isolated PostgreSQL tests verify constraints, role access, repeatability and preservation of other buckets. The dedicated server adapter also passed a live synthetic upload/failure check: private object POST 200, missing application table 404, private object cleanup 200. No live application record was created, and the synthetic image was removed. Applying the table and access-policy migration remains necessary. See [SUPABASE.md](SUPABASE.md).

Timeout tests cover a database commit followed by a lost response: the adapter verifies the exact row before confirming success. If confirmation is impossible, it preserves potentially referenced private objects for reconciliation rather than deleting photos from a saved application. Only confirmed rejection triggers record-phase cleanup.

## Remaining public-launch requirements

- Apply the agency-only Supabase migration and verify remote application/attachment persistence. The private bucket and server binding are configured, but a missing table or storage failure must still return 503 without a receipt.
- Configure an Onlyagencija deployment target and hostname routing for the purchased country domains. The inherited fans-network deployment must not be used. The UK domain remains unset.
- Publish verified operator/contact details and final application retention/privacy terms. No legal identity, address, email or review-time promise has been invented.
- Set the production canonical/social metadata and indexing policy. The agency remains noindex; inherited machine endpoints and manifest need deployment-specific identity before launch.
- Publish real directory profiles. The current dataset is empty by design.

Responsive image sources and further JavaScript splitting remain optimization opportunities. The existing WebP photos have fixed layout boxes and lazy loading on cards; development observations are not presented as measured production Core Web Vitals. Durable submission idempotency is also a production resilience requirement for ambiguous network failures.
