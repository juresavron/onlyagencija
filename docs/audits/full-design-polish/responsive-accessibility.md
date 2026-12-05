> Independent baseline audit, captured before implementation. Some recommendations were reconciled or disproved during browser verification. See [the integrated review](../../FULL_DESIGN_POLISH_REVIEW.md) for accepted changes and current limits. Full raw screenshot/JSON evidence is retained in the Cloud workspace under `/workspace/design-references/full-polish`.

# Responsive, interaction and accessibility audit

Read-only Phase 1 audit of branch `codex/full-design-polish`, local Vite at `http://127.0.0.1:3000`, 5 December 2026. The latest AGENTS/design-language production-collage direction was applied. No application source changes, build, full test suite, deployment, DNS action or real submission. Browser request guards blocked write methods in the interaction sessions. Public intake remained closed; only empty-field validation was exercised in the isolated demo preview.

## Coverage and evidence

The normal-size sweep covered **21 routes × six viewports = 126 observations**: 320×568, 360×800, 390×844, 768×1024, 1024×768 and 1440×1000. Phone contexts used touch/mobile emulation. Routes: global homepage; Polish, Greek and Ukrainian homepages; global service index and all four global service details; Polish service index; Greek native content service; Polish guide index; Greek native article; approach; markets; global/Greek closed application; Polish privacy; Greek terms; demo; demo enquiry preview.

Additional checks: root text at 200% at 320px and 1440px; dark preference on seven representative families; reduced-motion preference; skip link; menu focus/Escape; sample selection; native contents anchor; demo tablist ArrowDown/End; demo required-field validation; actual headline glyph fonts through Chromium's CSS protocol. This was browser emulation, not physical-device, screen-reader, browser-zoom or usability-study testing. A 200% root text stress test is not equivalent to full browser zoom. Contrast ratios below use browser-computed solid colours, alpha composition and the standard sRGB luminance formula; no claim is made about contrast over photographs or gradients.

- `responsive-sweep.json`
- `interaction-stress.json`
- `focused-evidence.json`
- `verified-probe.json`

Some early sweep screenshots captured asynchronous image decoding. Use `390-home-settled.png` and the `verified-*` screenshots for final appearance. The phone cover loaded successfully; the blank early capture is not reported as a broken image.

## Prioritised findings and implementation scope

### 1. P1 — Dark-preference homepages mix a forced white design with inherited dark-shell colours

**Observed:** The production homepage deliberately forces light surfaces, but the shared shell retains some dark-theme semantic values. The `Only`/`Agency` portions of `.wordmark` are approximately RGB(236,239,242) on white: **1.15:1**. The brand is very faint in the header. The footer has a grey composite surface around RGB(209,210,212), a 1.64:1 descriptive paragraph and 3.84:1 small navigation/legal links. The logo's logotype exemption does not make the surrounding footer text readable. Global service/article pages use a coherent dark scheme and do not have this particular defect.

**Evidence:** `verified-dark-1440-home.png`, `verified-dark-1440-footer.png`, `dark-home.png`, `verified-probe.json → darkHomeContrast`. The same production visual wrapper is shared with native homepages.

**Cause/scope:** `src/agency/localized-market.css:9` changes `--background`, `--foreground`, `--muted-foreground`, `--card` and `--border` but does not make the entire shell's semantic aliases/surface tokens consistent. `.wordmark` in `src/styles.css` uses `--color-foreground`; the footer in `src/agency/AgencyFrame.tsx:394` uses shared copy/muted surfaces.

**Fix:** Complete the scoped light visual shell's semantic token set, including text aliases and footer muted surface, or provide a coherent dark visual shell. Keep `#00AFF0` unchanged. Apply this to homepage header/footer without breaking the existing dark editorial/service pages.

**Acceptance:** In OS dark preference, global and native homepage headers/footers have readable neutral text and coherent surfaces; normal small text reaches 4.5:1. Recheck a dark service page and article to ensure their existing dark palette remains intact. No pale wordmark or descriptive copy on a light footer.

### 2. P1 — The global tall sticky header obscures keyboard focus at enlarged text

**Observed after hydration:** At 320×568 and 200% root text, the global header is initially **272px** high. Focusing the hero Services link scrolls it to y225 while the header still covers down to about y259: the top of the focused control and label are hidden. The same final probe on the Greek homepage correctly produces a relative header that scrolls away. This confirms a global-shell regression, not a general failure of the native relaxation mechanism.

**Evidence:** `verified-200-global-focus.png`, `verified-200-greece-focus.png`, `verified-probe.json`. Early pre-hydration stress snapshots show a sticky native header too; the final hydrated probe supersedes those early native positions.

**Cause/scope:** `src/agency/AgencyFrame.tsx:181` skips tall-header measurement when `locale` is absent, and the relaxed CSS at `src/agency/localized-market.css:762` is limited to `.agency-localized`. This affects the global homepage and other global marketing families sharing the header.

**Fix:** Apply the existing height-based relaxation to every marketing header, not only localised pages. Keep the menu disclosure scrollable. Continue using the quiet, nonsticky application shell.

**Acceptance:** At 320×568/200% text and a short landscape viewport, keyboard focus on any main-content control is completely visible, including its outline. A header taking over 25% of viewport height scrolls away on global and native pages. Menu open/close, Escape restoration and desktop-breakpoint focus transfer remain usable.

### 3. P2 — Mobile hero visual order and keyboard order disagree

**Observed:** At 390px the collage and its source credits appear before the lead and actions. DOM order remains copy/actions first, then collage. Focus visits Services at document y818, Guides at y820, Application status around y907, then jumps backwards to source links around y641. This makes the keyboard route through the first screen less predictable. The primary in-page Services action also starts at y818, with its bottom initially beyond the 844px viewport; at 360×800 neither action is visible initially.

**Evidence:** `focused-evidence.json → heroLinks / heroKeyboardSequence`; `390-home-settled.png`. Source: `src/agency/LocalizedMarketPage.tsx:208`–`:254`, reordered by `src/agency/localized-market.css:868`–`:885` (`display: contents`, collage `grid-row: 3`).

**Fix:** Establish one meaningful source order that remains coherent when the two-column hero collapses. Preserve the approved photographic collage, native H1 and credits, but avoid putting focusable credits visually before action links that precede them in the DOM. Consider placing the concise lead/action group together before the decorative composition on narrow screens, subject to the design owner's composition decision.

**Acceptance:** At 320/360/390px, sequential Tab follows a visually understandable progression without returning from the action/status block to credits above it. The useful service action is discoverable in the first phone screen or immediately after a compact hero, without shrinking text or removing the collage disclosure.

### 4. P2 — Enlarged text fractures single-word action labels inside padded pills

**Observed:** At 320px/200% text, the global header's Applications label wraps inside the word, and the hero's Services label becomes `Service` + `s`. The Greek hero action similarly breaks a single word. Nothing horizontally overflows, but `overflow-wrap: anywhere` masks an overly constrained label area. The controls remain wide enough that reducing excessive inline padding or reallocating icon space could preserve the word.

**Evidence:** `verified-200-global-focus.png`, `verified-200-greece-focus.png`, `text200-320-home.png`. Shared scope: `.onlyworld-agency .btn` / global `overflow-wrap:anywhere` in `onlyworld.css`, `.btn-lg` sizing in `styles.css`, mobile header label policy in `AgencyFrame.tsx`.

**Fix:** Make pill inline padding responsive to available width at enlarged text; allow whole phrases to wrap at spaces while protecting ordinary single words when they can fit. Use a short native closed-status label that fits the header rather than forcing long acquisition language into the narrow action group. Keep 44px minimum targets and the exact blue/white action scheme.

**Acceptance:** At 320px/200% text, common one-word labels fit intact, longer labels wrap at meaningful spaces, and arrows do not squeeze the text to a few characters. No clipping, horizontal overflow or fixed-width buttons are introduced.

### 5. P2 — The mobile sample selection gives weak immediate feedback about changed document content

**Observed:** The sample controls correctly expose `aria-pressed` and the selected label. At 390px, after keyboard activation of Ideas & direction, the selected control is at y392, the document begins at y552, and its actual first value falls below the useful remaining viewport. The document has substantial top/index spacing. Its `role=region` has an updated label but no live change status. This is a task-continuity improvement; no screen-reader announcement failure is claimed without assistive-technology testing. The mobile workspace photograph is already hidden, so it is not the intervening cause.

**Evidence:** `390-work-sample-after-keyboard.png`, `focused-evidence.json → sampleGeometry`, `interaction-stress.json → sampleChanged`. Source: `src/agency/LocalizedMarketPage.tsx:48`–`:114`; `.visual-work-document`, `.visual-document-index`, `.visual-document-top` in `localized-market.css`.

**Fix:** Compact the mobile document header/index spacing and place the selected title plus first changed value near the controls. Add a concise native change status if needed; avoid automatically stealing focus on each selection. Preserve the illustrative disclosure and useful document styling.

**Acceptance:** After any sample choice on 320/390px phones, the current title and at least one changed value are visible or reached by one obvious short scroll. Pressed state, focus ring and region labelling stay correct. A screen-reader check can confirm the final status design once implemented.

### 6. P3 — The demo's small supporting links do not share production touch sizing

**Observed:** At phone widths, About this demo and some source-credit links are about 15px high; the demo brand link is about 31px high. Production collage source links already reserve 44px and should be the pattern to keep. Inline-link exceptions and spacing mean these measurements alone are not a blanket WCAG target-size failure; they are inconsistent touch comfort with the established 44px control standard.

**Evidence:** `responsive-sweep.json → /demo and /demo/apply → smallTargets`; `src/agency/demo/demo.css:85`, `:1346`; production reference `src/agency/visual/collage.css:339`.

**Fix:** Give the demo notice, brand and isolated credit-link controls comfortable hit areas while retaining the notice and image provenance. Avoid making a compact phone notice excessively tall by using a simpler flex arrangement at enlarged text.

**Acceptance:** Isolated supporting actions are at least 44px high on touch screens, adjacent targets remain distinct, and the preview's back link and fields remain visible at 320px/200% text.

### 7. P3 — Native article introductions consume too much of a small viewport before the reading controls

**Observed:** The 320px Greek article starts with a two-row header, long breadcrumb containing the full article title, then repeats the long title as H1 and uses the full introductory paragraph as a centred lead. The first screen ends inside the lead; contents and article body follow. The complete 500-word article page is 7,312px long at 320px, including related services/guides and footer. This is a reading-hierarchy recommendation, not an overflow or heading-semantics defect.

**Evidence:** `320-markets-greece-guides-choose-agency-top.png`, `responsive-sweep.json`; `src/agency/editorial/EditorialPages.tsx:277`–`:300` and shared `PageHeader`.

**Fix:** Use a compact article-specific header on phones, shorten the visible current breadcrumb to a native topic label while retaining a useful accessible current-page name, and align long leads for reading. Consider raising body copy from the shared 15px to 16px while reducing decorative header space rather than shrinking content to fit.

**Acceptance:** At 320px the article identity stays clear and contents are reached with less scrolling; the breadcrumb does not repeat the entire large title visually. Keep one H1, meaningful H2 sections, 44px contents links and the working anchor offsets. Recheck long Greek, Polish and Ukrainian titles.

## Exact blue and white: measured constraint, not a silent palette change

The requested **white on `#00AFF0` measures 2.50:1**. That is below 4.5:1 for normal text and below 3:1 for large text. The same pair appears on primary actions and selected white marks. This is an explicit user-selected visual constraint; the audit does **not** recommend silently darkening the blue or replacing the white labels, and these controls must not be reported as meeting text contrast criteria under the current palette.

Implementation can still fix focus visibility, target size, wording, layout and surrounding neutral text. Keep strong neutral outlines and noncolour selection cues. Any later change to the requested primary colour/foreground pairing needs an explicit design decision.

Measured non-brand examples are healthy: the new homepage's neutral body copy is about **5.46–5.80:1** across its white/light-blue surfaces; dark native article body copy about **7.95:1** and contents copy **7.45:1**. The ink heading on the blue closing panel measures **6.36:1**. The dark-footer issues above are separate from the fixed primary-action pairing and can be improved within the current brief.

## What already works and should be preserved

- **No horizontal document overflow, out-of-bounds interactive controls or clipped text containers** in the 126 normal-size observations. One H1 per route and generally sensible heading levels across the inspected families.
- Actual loaded headline fonts: **Anton** for global English; custom **Inter** for Greek and Ukrainian glyphs. No missing-glyph finding. The cover and press assets loaded; empty alts inside the deliberately `aria-hidden` decorative collage are appropriate. The separate figure/caption supplies the illustrative meaning and credits.
- The production menu exposes state/control relationships, is reachable by keyboard, closes with Escape and returns focus to the toggle. Focus leaving remains a nonmodal disclosure behaviour. Preserve it when changing header sizing.
- The first Tab reveals Skip to content; activation followed by Tab reaches a main-content action. The 200% stress cases reflow without horizontal overflow, even where header occlusion/word-fracture still needs work.
- Reduced-motion preference sets the tested transition duration to zero. Do not remove the global reduced-motion safeguard or the visual-home override.
- Native contents links place the checklist below the sticky header: verified target y112 with a 61px header at 390px.
- Demo service tabs support ArrowDown and End, update `aria-selected`, and maintain one tab stop. Demo empty-form validation focuses `demo-enquiry-name`; invalid fields have associated error IDs, 16px text and 48px height. No valid submission was made.
- The closed application page is concise, contains no intake form, offers services/guides, and uses the quiet application shell. Its small text measured 6.00:1. Do not open the production form or remove deferred launch requirements during design polish.
- The production layout retains licensed imagery and the media non-endorsement disclosure, without copying the demo's fictional identity/review material into the observed production pages.

No edits are proposed to release flags, hosts, domains, indexability, application persistence or legal facts in this audit's implementation scope.
