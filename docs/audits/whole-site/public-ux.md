# Public UX, UI and accessibility audit

Baseline findings and individual review evidence. See [the combined audit and final implementation status](../../WHOLE_SITE_AUDIT.md) for what changed and which checks passed.

Audit date: 7 December 2026 (client date). Source baseline: `b20c0d5d9dda39123d7ca32bba928546bb4f7406`, branch `codex/agency-whole-site-audit`. This is a read-only audit; it is not a deployment or production application-storage test.

## Method and coverage

Reviewed current instructions, page composition, navigation and application/photo/withdrawal source. Inspected fresh public HTML and client rendering with TLS-verified HTTP responses replayed into isolated headless Chromium. All external/non-GET/API browser requests were blocked; no application, withdrawal, analytics event, Auth or private record was sent/read. Applied dummy name/email only in the isolated browser to inspect the Photos step, without submission.

Ten valid rendered states cover desktop and phone homepages, a Greek 320px/200% homepage, services, approach, guide index, correct paying-subscriber guide, published content-calendar article, application details/Photos and withdrawal. Layout/DOM measurements and saved normal-viewport captures are in `ux-live/` and `ux-targeted/`. One initial source-guide URL contained a harness typo (`paid` instead of `paying`); its 404 is excluded from product findings and the correct route subsequently returned 200. No certificate bypass was used. The existing 25-market versus eight-localized-context distinction and six approved .com launch scope were preserved.

This review sampled complete page structure and key interaction code, rather than rerunning the earlier exhaustive mobile-centering sweep. Receipt, draft recovery, review submission failure and permanent-deletion outcomes were reviewed in source; their final fixture browser verification belongs to the implementation check. No real owner session was used.

## Main findings

### P1 — the offer arrives too late on phones

**Evidence:** the live 390px English homepage is 12,628px tall. Hero spans y69–950, company figures y950–1455, and the three statement previews y1455–3680. The services headline first appears at y3766, roughly four phone screens into the page. The historical statements alone occupy 2,225px before the visitor has learned what the agency actually does.

**Impact:** a prospective creator sees substantial financial evidence before service scope, creator responsibilities or an illustrative working output. This makes the page feel more like a proof gallery than an understandable agency offer, and adds unnecessary travel between the hero and the decision information.

**Fix:** preserve the approved hero → agency figures order, then show actual services and the illustrative content plan. Move the existing `AgencyResults` instance after those sections (or another later proof position). Keep all original statement pixels, amounts, distinct periods, captions, enlargement and source limits unchanged. No new claim is needed. This moves the offer about 2,225px earlier without removing proof.

**Files:** `src/agency/LocalizedMarketPage.tsx`, `visual/AgencyResults.tsx` (presentation remains unchanged). Parent has selected this bounded reorder.

### P1/P2 — market navigation contradicts current eligibility and reach

**Evidence:** `/markets` still says “Choose your country” and “Creator support across eight markets. Select your country to explore the services and carry your market into your application.” The current application is deliberately selector-free, direct enquiries are International, and the approved network statement covers 25 markets. The eight links are localized agency information contexts, not an eight-country application eligibility limit.

**Impact:** a visitor arriving from another Onlyworld market may conclude that they cannot apply, particularly after the new cross-network recruitment link is added. The wording also recreates the impression that the application requires selecting a market.

**Fix:** describe language/localized information choices and distinguish them from the 25-market network. Explain that creators can apply from the main site; native page context is handled automatically. Do not invent 25 agency translations or country domains. Preserve all eight valid links and hidden origin metadata.

**File:** `src/agency/MarketPages.tsx` (`MarketsPage`). Parent has selected this clarification.

### P2 — new testimonial card padding consumes enlarged native text measure

**Evidence:** fresh Greek homepage at 320px and 200% root text renders the supplied quote bodies at a genuine 32px, but only 190.03px of content width remains inside each card. Seven words split midword across the five cards: `περιεχομένου`, `περισσότερο`, `συγκεκριμένα`, `ταυτόχρονα.`, `διατηρώντας`, `προσαρμοσμένες`, `εξακολουθούσα`. The card's `clamp(1.1rem, 2vw, 1.5rem)` horizontal padding doubles to 35.2px per side under enlargement, inside an already padded blue panel.

**Impact:** the newly added native testimonials look cramped and less credible than the now-polished service/guide cards. No document overflow occurs; that alone misses this reading-quality regression.

**Fix:** cap horizontal card padding against actual phone width on narrow layouts, widening the reading measure rather than reducing quote body size or changing supplied wording. If the longest words still need room, cap the enclosing panel's horizontal padding for the enlarged compact case. Retain all five exact supplied statements, initials, translation notes and separate photography credits. Verify Greek and another long-word language at 320px/200% plus normal desktop/mobile cards.

**Files:** `src/agency/visual/agency-testimonials.css`. Evidence: `ux-targeted/results.json` and `greek-enlarged-testimonials.png`.

### P2 — published blog articles lack the source guides' on-page navigation

**Evidence:** the live content-calendar article is 5,024px tall at 390px and has seven substantive sections from y584 to y3485, followed by service/guide links. It has no contents list. `BlogArticleBody` already supplies stable `article-section-N` IDs; the source-managed guides already provide accessible contents navigation.

**Impact:** a creator with one concrete question has to scan several screens to find approval, batching or review guidance. The two reading systems feel inconsistent.

**Fix:** consider a compact native contents list on published article pages, generated from actual section headings and linked to existing section IDs. Keep long-form copy and article headings left-aligned, preserve publication data and do not add a CMS field/API. This is a useful reading improvement, not a launch blocker or an invitation to add more marketing sections.

**Files:** `src/agency/blog/BlogPages.tsx`, `blog/copy.ts`, `blog/blog.css`.

### P2 — agency/photo terminology can be clearer around the Onlyworld handoff

The photo step currently says photos “are not published in the directory.” The privacy notice is more precise: application/photos are not published as profiles, testimonials or marketing. With a new recruitment link from Onlyworld, distinguish the private agency application from the separate fan-facing directory listing. Prefer “used only for private application review” plus a short publication statement instead of implying a directory submission. Keep all existing required-photo and no-explicit-image/no-ID instructions.

This is copy refinement, not a storage/privacy bug. Source: `locales/application-en.ts` and native application copies (`photoHelp`, `receiptDisclaimer`). Do not alter the actual retention, consent or database behavior to solve terminology.

## What already works well

- Fresh approved .com pages have native identities and ordinary explicit links; no need to reopen retired .eu routing or alter the current domain scope.
- The approved photographic phone hero has a clear primary action, working local fonts and a visually coherent blue identity. The previous heading-centering work is present; this audit does not recommend replacing that composition or generating imagery.
- Main navigation and the quiet application shell separate browsing from the task. The source handles Escape return-focus, close-on-focus-leave and oversized-header relaxation. Existing skip links lead to `#main`.
- Service descriptions and approach content make ownership, approval, fees and termination questions visible, with planning and execution clearly distinguished. The illustrative scope is labelled, rather than passed off as client work.
- Source guides offer related services/resources and a clear application route. The published article also ends with appropriate service/guide/application links.
- Application fields have associated labels, optional profile/goals, visible inline errors and step progress. The Photos step explicitly requires one to three private photos, names supported formats/size, excludes explicit images/IDs and explains draft behavior before sending.
- File previews have accessible inspection/removal controls. Review editing and last-photo removal preserve the required Photos step. Object URLs are revoked and photos/consent stay out of draft storage.
- Source recovery is unusually complete: two-hour written drafts, explicit conflicting-context choices, confirmation downloads/copy and refusal to show a successful receipt on failed/malformed save responses. The receipt clearly distinguishes a saved enquiry from acceptance/agreement.
- Withdrawal uses private reference plus email in a POST body, explicit deletion confirmation, associated errors, conservative non-enumerating success text and no login requirement. These controls should be preserved.
- User-supplied testimonial wording/initials and operator-supplied statements have clear source boundaries; this audit does not ask for invented ratings, clients or local offices.

## Deferred inputs and operational limits

- Real business/contact details and any response-time commitment still require operator input. Do not invent an email address, named reviewer, acceptance guarantee or review deadline as UI filler.
- Three open places and selection-in-progress are operator-controlled availability statements; the operator needs to update them when circumstances change. Do not simulate a live counter or imply that page views reserve capacity.
- A deliberately labelled real end-to-end application/photo/admin/withdrawal smoke test remains separate from public GET/source review. The requested audit did not create production records or exercise permanent deletion.
- The requested exact-blue/white pairing retains its already documented contrast constraint. Do not silently substitute a different brand palette or claim a full accessibility certification from these checks.
- Early result-section screenshots were taken while lazy statement images were still settling after an automatic scroll; their blank frames are **not** treated as evidence of broken production images. The section-order finding uses DOM geometry, not that transient capture.

## Suggested implementation order

1. Country-local Onlyworld recruitment link, with the correct native agency destination and honest English fallback for unsupported agency languages.
2. Homepage services/work before the oversized historical statement gallery.
3. Clarify `/markets` as localized information, not creator eligibility.
4. Improve testimonial reading measure under text enlargement.
5. Add published-blog contents navigation if within the current implementation budget.

Keep the final release check bounded to changed behavior: source/route context and proof order, exact native text/quote preservation, representative phone/tablet/desktop plus 200% text, keyboard navigation/anchor focus, required-photo/recovery fixtures and zero real saves/private access.

## Selected implementation delivered to parent

The parent selected the two P1 improvements and owns their source changes separately. This audit agent implemented only:

- `visual/agency-testimonials.css`: a mobile padding expression that gives enlarged native quote text its available width back. The final injected-style proof on fresh public Greek, Polish and Ukrainian pages at 320px/200% has **zero quote-word fractures**, 270px text measures (previously 190.03px), unchanged 32px body text, exact 320px document width and zero page errors. The exact Greek saved screenshot was opened and visually inspected. Normal 390px panel/card horizontal spacing follows the original values; normal 320px card padding is 1.6px denser. See `ux-quotes-after/results.json` and `greek-enlarged-quotes.png`.
- `blog/BlogPages.tsx` and `blog/blog.css`: a native semantic contents list for published posts with more than one section. It uses the existing editorial contents label and existing `article-section-N` identifiers, minimum 44px links and two columns at desktop reading widths. Public article sections are programmatically focusable anchor targets; private preview keeps its previous undefined tabindex. No article text, date, schema or backend changes were made.

The full TypeScript check, scoped `BlogPages.tsx` ESLint, Prettier and diff checks pass. No full build or unit suite was run by this agent. Contents-list behavior still requires the parent's frozen-artifact browser check; injected quote CSS is prototype evidence rather than a production deployment claim. All audit/prototype browsers are closed. No files outside the three assigned source files were changed in the repository.

## Final compiled-artifact verification

The selected changes are now verified against the parent’s final compiled agency artifact. See `final-ui/REPORT.md` and `final-ui/consolidated-results.json`: 23 unique public states, five affected retakes, no remaining sampled UI failures. Original CMS heading/photo-help findings and final passing retakes are preserved. Romanian/Portuguese wraps at literal hyphens are explicitly distinguished from letter fractures. Six clean screenshots in `docs/screenshots/whole-site-audit/` were opened and inspected. Blog publication dates/content are local fixtures, never live publication claims. No production submissions, Auth or private records were accessed. This final check supersedes the earlier prototype-only validation note. The assigned repository changes comprise three source files and six review screenshots; parent-owned code changes and checks are recorded separately.
