# Follow-up agency UI verification

Date: 7 December 2026 (Europe/Ljubljana client date). Scope: the user’s “do all fixes” follow-up. No source was edited by this QA agent. The parent owns the current build, production routing/security checks and final release.

## Result

**22 bounded checks, five final affected retakes and the final synthetic application/withdrawal journey pass, with no remaining findings in this sample.** The first final-artifact run exposed a real 2px Ukrainian enlarged-form overflow. The parent applied the reading-quality fix proven in five injected prototypes, then rebuilt; all final retakes below use that exact rebuilt artifact with no injected styles.

This is not a production end-to-end save/deletion test or a complete accessibility certification. The 22 logical checks include paired no-JS/hydrated states and fixture admin interactions; they are not described as 22 unique URLs.

## Native adult notice and form reading quality

All nine application contexts (global plus eight localized contexts, UK inheriting English) show the exact 18-or-over notice at `.application-step-heading > p.caption`, before the first inputs, at 320px and 200% root text. The message preserves the required name/email, optional goals/profile, required-photo explanation and existing consent model. There is no new country selector, birthdate field, ID field or first-step checkbox.

The initial Ukrainian form overflow came from the existing optional-summary flex wrapper’s intrinsic width, enlarged gap/chevron and doubled panel padding, not the new adult notice or a missing Tailwind class. At 320px/200%, the wrapper forced 257.16px inside 190px; descendant fields extended to x 322.16. A bare word-wrap fallback contained it but fractured the long native optional label. The accepted fix also reduces compact panel horizontal padding and caps the enlarged gap/chevron, providing 206.02px of usable text measure. `Необов’язкові` and `відомості` remain whole at the unchanged 28px emphasis size; the document is 320px wide.

Final built retakes cover Ukrainian 320/200, Ukrainian 320 normal, Ukrainian 390 normal, Greek 320/200 and Polish 320/200. All optional-title words remain whole and all documents equal their viewport width. Normal 320 horizontal panel padding is 3.2px less per side; normal 390 differs by 0.4px. Normal type and three-step layout are preserved. A sixth global 390 capture records the current 18+ notice.

## Style preservation after the performance fix

Public homepage, Services, global/Greek published CMS article, Greek homepage, application and demo were checked with JavaScript disabled and after hydration at 390px. Fonts, exact blue controls, layout widths, inline stylesheet presence and normal rendering match. The public home-to-application click also retains styles and interaction. Styles remain a single inline sheet; no duplicate external stylesheet links or browser errors were observed. The rejected external-CSS performance experiment was never used as final QA evidence.

The fixture admin checks cover login 390, Applications inbox/detail at 1440 and 390, private photo open/Escape/focus return, sidebar navigation, Analytics period pressed state and Onlyworld source display, and Blog→empty editor resized to 390. Screenshots of shared primitives, form fields and cards were opened and visually inspected. The no-JS admin probe checks stylesheet/geometry only: its workspace is client-rendered, so it is not meaningful proof of a server-rendered login or authenticated dashboard.

## Synthetic application and withdrawal journey

The final rebuilt artifact passes: missing-photo validation and focus; required consent; last-photo removal returning to Photos; consent reset after attachment changes; detail editing returning to Review; reload restoring written fields but neither files nor consent;503 save failure retaining review/photo; malformed successful response refusing a receipt; successful synthetic receipt with only reference/time/count in session storage; receipt reload; reference prefill on withdrawal; validation;503 withdrawal failure and successful retry; removal of the local acknowledgement; result focus; and no reference/email in the URL.

The first journey harness read the withdrawal input before its mount effect populated it. Replacing the immediate read with a value wait passed; this was test synchronization, not a product defect. The original log is preserved. No application, photo or deletion reached the worker/database.

## Fixture boundary and evidence

All application/withdrawal/admin API responses, including mock session and private photo, were fulfilled inside the isolated browser. Dummy emails use `example.invalid`; the “applicant”, photo attachment and analytics values are clearly synthetic. The local worker used a fake server key and only published-blog GET stubs from `content/agency-blog-launch.json`, with synthetic publication dates 2026-12-01/03. It could not reach Auth, private records, arbitrary service paths or external networking. The prior bounded run used eight public read stubs with zero rejected outbound requests. Final form/journey retakes used zero outbound calls. Unknown API/non-GET/external browser requests: zero. All browsers and the owned fixture server are closed.

Key machine-readable records: `bounded-before-formfit-results.json`, `final-formfit-results.json`, `final-journey-results.json`, `consolidated-results.json`. The original failure logs and injected prototypes remain separate. Consolidated evidence includes the exact final worker entry SHA-256 and screenshot hashes.

Clean final repository captures were opened after saving:

- `docs/screenshots/whole-site-audit/application-ukraine-200.png` —320×1000, complete optional-detail title and action at 200%.
- `docs/screenshots/whole-site-audit/application-mobile.png` —390×1100, current adults-only notice and complete initial form.

The parent’s full source/unit/compiled checks are recorded in its release notes. This report does not replace those results or claim live production publication/deletion verification.
