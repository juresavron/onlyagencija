> Independent baseline audit, captured before implementation. Some recommendations were reconciled or disproved during browser verification. See [the integrated review](../../FULL_DESIGN_POLISH_REVIEW.md) for accepted changes and current limits. Full raw screenshot/JSON evidence is retained in the Cloud workspace under `/workspace/design-references/full-polish`.

# Conversion and journey audit — baseline 841cb97

Read-only Phase 1, 5 December 2026. Local Vite at 1440×1000 and 390×844; all eight native planning samples. No production-state assertion, form input, submissions, API writes, source edits, builds or test suites. Evidence: `journeys.json`, screenshots in this directory. The approved blue/phone-collage composition and media marks stay intact.

## Prioritized findings

### C1 — High: neutral global reading silently becomes UK context

Observed: `/` → hero “Guides” → `/markets/united-kingdom/guides`. Header changes from Services / How we work / Markets to Services / Our approach / Questions / Guides. Its wordmark then opens `/markets/united-kingdom`, whose H1 is “An OnlyFans agency for creators in the UK”. The global application status resource repeats the UK Guides link. A global visitor never selected the UK.

Source: `AgencyHome.tsx:5`, `LocalizedMarketPage.tsx:159`, `ApplyPage.tsx:18`, `AgencyFrame.tsx:49`. Evidence: `global-guides-uk-context.png`, journey `global-to-guides-wordmark`.

Fix scope: neutral global guide routes/context with common English reading content, consistent global Guides navigation, and global wordmark/back links. Preserve explicit UK and other country entry contexts. Acceptance: global Home → Guides → article → wordmark/status resources stays global; explicit UK remains UK; Spain remains Spain. Invalid/unknown context never becomes UK.

### C2 — High: secondary pages advertise an application action that is unavailable

Observed at mobile: `/services` offers “Start application”; `/services/content` offers “Apply with this service”; `/approach` says “Review your application before sending” and “Start application”. All land on “Application status” and an applications-closed notice. The homepage FAQ also says an application “is saved for review” and tells readers to keep a confirmation reference; the Spanish FAQ describes reviewing and sending fields/photos. These coexist with the truthful homepage closed notice.

Source: `ServicePages.tsx:190`, `ApproachPage.tsx:90`, `content.ts` process copy and native FAQ/process catalogs rendered by `LocalizedMarketPage`. Evidence: `services-content-open-application-cta.png`, `services-content-closed-status.png`, `approach-open-application-cta.png`, `global-faq-open.png`; journeys `closed-cta-*` and `closed-home-faq`.

Fix scope: a shared availability condition for CTA wording and current-state explanatory copy. Useful service/guide actions remain available. Acceptance while the flag is false: no user-facing promise to start/review/send a live application; status links remain truthful; no form controls appear; no opening of the application gate.

### C3 — Medium: a labelled planning view contains different information in three catalogs

Observed with actual keyboard activation across all 24 views: Polish “Granice i akceptacja” renders “Materiały” + “Akceptacja”; Greek “Όρια και έγκριση” renders “Υλικό” + “Έγκριση”; UK/global “Boundaries & approval” renders “Deliverables” + “Approval”. None includes a boundary row. AR/ES/UA/RO/PT show a boundary row correctly.

Source: `LocalizedMarketPage.tsx:40` slices positional `sample.items` using `slice(0,2)` / `slice(-2)`; catalog samples differ between three and four rows. Evidence: `united-kingdom-planning-boundaries-result.png`, planning entries in `journeys.json`.

Fix scope: view labels and their native content must be explicitly consistent. Acceptance: each of the eight boundary/approval views contains an actual creative/privacy boundary and an approval decision; ideas views contain ideas/direction; no reliance on a row’s accidental array position. Keep the illustrative disclosure and keyboard-pressed state.

### C4 — Medium: closed-status recovery loses the service the visitor just chose

Observed: Content planning → `/apply?service=content` displays only generic Services and UK Guides resources, and Back goes to `/`. Native `/apply?market=spain&service=content` preserves Spanish language but offers the generic native service index rather than the chosen content service. The query contains the selected service, but no visible return path uses it.

Source: `ApplyPage.tsx:17`–`30`, closed resources at `:61`; `AgencyFrame` application header home links. Evidence: snapshot `native-closed-status-with-service`, journeys `closed-cta-/services/content`.

Fix scope: validated service-aware recovery, with a clear “Back to content planning”/native equivalent and neutral global context. Acceptance: every valid service status link offers its matching detail page; country context persists; invalid values are ignored; no personal data enters URLs.

### C5 — Medium: mobile visual and keyboard hero order disagree

Observed natural Tab sequence at 390px: Services/Guides at document y≈810 → Application status y≈899 → photo-credit links y≈633. Focus returns upward through the layout after the main actions. The collage is visually inserted before the lead/actions but remains later in DOM order.

Source: `LocalizedMarketPage.tsx` hero order and `localized-market.css:868`–`885` (`display:contents`, collage `grid-row:3`). Evidence: keyboard entries `mobile-hero-natural-tab-order`, `mobile-hero-credit-after-tab.png`.

Fix scope: align DOM and visual reading/focus order while retaining the approved collage. Acceptance: native keyboard navigation through visible hero links progresses in visual reading order at 320/390px and enlarged text; no positive tabindex; no focus hidden by a tall sticky header.

### C6 — Low: the desktop service-focus strip suggests a next action without one

The strip presents service names and an up-right arrow, but has no links/buttons. Clicking its arrow leaves URL and scroll unchanged. This is a visual-affordance concern, not a broken advertised control: the SVG is marked decorative and uses the default cursor. Evidence: journey `focus-strip-arrow`, `focus-strip-decorative-arrow.png`. Source: `LocalizedMarketPage.tsx:254`–`263`.

Consider either linking the strip to useful service information or omitting the isolated action-like arrow. Acceptance: pointer/keyboard behavior and visible affordance agree; no duplicate tab stops merely to decorate the strip.

## Functional behavior to retain

- Whole homepage service cards work when clicking the top-right area, through the stretched-link pseudo-element. Do not replace them with dead decorative arrows.
- Native Services/Guides links preserve country context; the market hub exposes exactly the eight approved markets.
- Global/Spanish/Greek mobile menus open by keyboard; Escape closes and returns focus to the toggle.
- Native approach and article TOC targets remain below the sticky header (measured ≈123/112px versus a 61px header). Article onward Tab moves to the related service rather than trapping the reader in the TOC.
- Native FAQ controls work with Enter.
- Spanish footer privacy opens a separate native tab and keeps the originating status page intact.
- Demo details screen explicitly says nothing is sent, has no market selector, and Back retains `market=spain&service=content`. No demo fields were entered or form actions taken.
- No page errors, non-GET/HEAD/OPTIONS requests or external requests were observed in the recorded journeys.

## Limits and hypotheses

This is an expert walkthrough, not a usability study or measured conversion experiment. Silent market changes, contradictory availability copy and wrong sample contents are observed facts. Their effects on trust, comprehension and completion are conversion hypotheses. Mobile preview controls update correctly; about 292px of the paper is visible immediately after a measured activation, so further automatic scrolling should be evaluated rather than assumed necessary. The local walkthrough does not assert that new source is live on country domains; six release markets remain approved and UA/UK remain staged.
