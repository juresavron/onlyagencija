> Independent baseline audit, captured before implementation. Some recommendations were reconciled or disproved during browser verification. See [the integrated review](../../FULL_DESIGN_POLISH_REVIEW.md) for accepted changes and current limits. Full raw screenshot/JSON evidence is retained in the Cloud workspace under `/workspace/design-references/full-polish`.

# Production visual hierarchy and art-direction audit

Read-only review of `codex/full-design-polish`, baseline `841cb97`, on 5 December 2026. The accepted production identity is the photographic phone collage, magazine strip, brand blue `#00AFF0`, white action labels on blue, neutral supporting text and the existing Onlyworld font families. This report does not propose reverting that identity.

## Evidence and coverage

Captured `/`, all eight `/markets/{market}` homepages, and `/demo` at 320×568, 390×844, 768×1024, 1440×900 and 1920×1080. Each combination has `{name}-{width}-top.png` and `{name}-{width}-full.png`: 100 source screenshots. Hero contact sheets are `contact-{width}.jpg`; complete-page rhythm sheets are `rhythm-768.jpg` and `rhythm-1440.jpg`. `metrics.json` contains coordinates, sizes, computed typography, image decode status and document width for all 50 observations.

Images were eagerly decoded in the browser solely for capture; no application source was altered. All photographs had nonzero natural width. In particular `/agency/photos/creative-workspace.webp` decoded at natural width 1200 and rendered normally. There is no missing-workspace-photo finding: blank areas in an unscrolled lazy-image capture would be capture artifacts.

No horizontal document overflow occurred in the 50 observations. No forms were submitted, and the capture browser allowed only GET/HEAD requests. No build, lint or test suite was run in this read-only phase.

Additional close captures cover the media strip, service cards, all three hydrated sample views, closing panel and native/global service/editorial pages. `followup-metrics.json` records verified sample selections. `detail-metrics.json` includes actual rendered font faces from Chromium's CSS protocol.

The Onlyworld comparison was source-based: `src/styles.css` retains Inter, Space Grotesk, pill controls, spacing scales and the established heading classes. `/workspace/onlyworld/src/components/home/HeroSection.tsx` provides the inherited emphasis on a concise offer and a readily available next action; it is a foundation comparison, not a proposal to turn the agency into a directory.

## Overall judgement

The desktop identity is coherent. At 1440 and 1920 the phone is large enough to anchor the hero, the real photographs have purposeful crops, the collage callouts remain within the composition, and the media band is separated from the agency's actual offer. Native pages visibly belong to the same family. The 768 layout offers readable copy and visible actions before the illustration. The largest defect is the narrow-screen action order, followed by the mismatch between sample-control labels and the fields they reveal. Most remaining improvements are constrained component polish.

## Ranked findings

### 1. High: the meaningful mobile hero action comes after the illustration, credits and long lead

**Observed.** At ≤650px `.visual-hero-copy` becomes `display: contents`, while the collage occupies grid row 3. The visual order is kicker → H1 → collage and credits → offer paragraph → actions. The global 390 screenshot ends with only the top of the Services button at y818. All eight native actions start below the 844px viewport. At 320×568 no meaningful hero action is near the first viewport.

| Page           | Action top at 390px | Action top at 320px |
| -------------- | ------------------: | ------------------: |
| Global         |                 818 |                 929 |
| Argentina      |                 919 |                 928 |
| Spain          |                 879 |                 954 |
| Ukraine        |                 881 |                 972 |
| Romania        |                 898 |                 933 |
| Portugal       |                 879 |                 928 |
| Poland         |                 892 |                1033 |
| Greece         |                1061 |                1149 |
| United Kingdom |                 866 |                1030 |

**Evidence:** `global-390-top.png`, `greece-390-top.png`, `contact-320.jpg`, `metrics.json`. Source: `src/agency/localized-market.css:868–899`; `src/agency/LocalizedMarketPage.tsx` hero child order.

**Why it weakens the page.** The most immediately useful action is visually subordinated to decorative content and source metadata. A visitor can appreciate the image without learning how to inspect the actual services. This is a hierarchy finding; the effect on conversion remains an expert hypothesis, not a measured result.

**Specific replacement.** For the narrow layout, use kicker → H1 → action row → collage/caption → concise lead → closed-intake note/status. Keep the early collage. Moving only the action row preserves the deliberately image-first mobile feel and avoids putting a long native paragraph above it. Shorten native hero leads in coordination with the copy audit; retain detailed execution boundaries in the service summary and FAQ. Do not remove the closed-applications message or reopen intake.

**Acceptance.** At 390×844 and 320×568, the entire first useful blue action is visible before scrolling, all locales retain the approved image, and its visible placement follows a sensible keyboard/DOM reading order. At 768 and desktop the current effective split/stack geometry should remain recognizable.

### 2. High: sample view labels do not consistently describe their contents

**Observed.** `PlanningSample` uses `slice(0, 2)` and `slice(-2)` rather than named semantic groups. On the shared global/UK page, “Ideas & direction” shows Objective + Deliverables, and “Boundaries & approval” shows Deliverables + Approval. The latter has no boundary field. This was rechecked after hydration, with `aria-pressed` verified before each capture. The copy reviewer independently confirmed equivalent problems in other native catalogs.

**Evidence:** `verified-brief-390-1.png`, `verified-brief-390-2.png`, `verified-brief-1440-1.png`, `followup-metrics.json`. Source: the `PlanningSample` function in `src/agency/LocalizedMarketPage.tsx`; native sample data and `src/agency/visual/copy.ts` format labels.

**Why it weakens the page.** These controls are the main demonstration of the planning offer. A control that promises boundaries but reveals a deliverables sentence makes the example feel like interchangeable marketing copy. This is an observed content/interaction mismatch, not a request for fabricated client documents.

**Specific replacement.** Give the three views explicit named content groups, keyed independently of item order, or relabel each view to match its actual fields in every locale. A genuine boundaries view should include a concrete personal/creative boundary and the approval step. Preserve the conspicuous illustrative/not-client-work disclosure. The current white document on a pale-blue surface is visually effective and can remain.

**Acceptance.** Every view title is supported by its visible fields in all eight catalogs; no arbitrary positional slices determine semantic meaning; each press changes the intended fields; selected control and document heading stay synchronized. Use no invented results, dates, fees or client identities.

### 3. Medium: native service pages introduce a large navigation box before the actual explanation

**Observed.** The Greek strategy detail has a 386px contents box at 1440, with its first real body section starting at y865. At 390 the contents box is 396px tall, and the first body section starts at y1019. The global strategy page instead shows “What this work includes” and a concise illustrative scope artifact above the fold. A visitor following a native homepage service card therefore lands on a substantially slower, more document-like opening.

**Evidence:** `cohesion-native-service-390.png`, `cohesion-native-service-1440.png`, `cohesion-service-1440.png`, `followup-metrics.json`. Source: `src/agency/editorial/EditorialPages.tsx:112–145` and `:385–395`; `src/agency/editorial/editorial.css`.

**Why it weakens the page.** The home service cards are direct and concrete; the next page asks readers to scan a tall second navigation system before receiving the detailed answer they requested. On a service explanation of a few hundred words this consumes disproportionate space. This is an observed footprint and an expert judgement about its reading cost.

**Specific replacement.** Keep the readable 44rem article measure. On service detail pages, render a compact “On this page” disclosure, or a two-column link list on wider screens with a compact disclosure on phones. Retain all six destinations and ≥44px targets. Long editorial guides may justify an expanded contents list; do not mechanically apply the same collapse to every article.

**Acceptance.** At 1440 the service's first substantive explanation or output list is visible within the first viewport. At 390 the contents control itself occupies approximately 44–72px when closed; all existing anchors remain available and keyboard accessible.

### 4. Medium: photo credits expand into a 131px block at 320px

**Observed.** The illustrative disclosure and two source anchors occupy 131px on the global and Greek 320 layouts. They are 67px and 87px respectively at 390. Each source anchor is an inline-flex 44px target embedded in prose, so wrapping adds whole control-height lines. This sits directly between the image and the useful offer paragraph in the present mobile sequence.

**Evidence:** `global-320-full.png`, `greece-320-full.png`, `metrics.json` caption bounds. Source: `src/agency/visual/CreatorCollage.tsx` figcaption; `src/agency/visual/collage.css:322–346`.

**Why it weakens the page.** Necessary honesty and attribution read as a second content section, disproportionately extending a short hero. The disclosure itself is valuable and should remain visible.

**Specific replacement.** Keep one visible native illustrative/not-client sentence, then use an intentionally laid-out credit group: either a compact “Photo credits” disclosure containing both ≥44px links, or a short source label above a single flex row of the two links. Keep both original attribution destinations. Avoid merely shrinking touch targets or deleting the stock disclosure.

**Acceptance.** The closed/default caption is ≤90px at 320 in all locales, the illustrative warning stays visible, both credit destinations are reachable, and no isolated slash/source fragment wraps into another 44px line. This can be combined with finding 1 but has its own measurable cause.

### 5. Medium: decorative service marker rows add avoidable mobile page length

**Observed.** Global service cards at 390 are 468, 468, 468 and 441px tall. Ukraine's are 558, 486, 558 and 513px. The full service section is 2292px global / 2588px Ukrainian, before the planning example begins at y3665 / y4069. Each card begins with a 41.6px numbered circle and separate arrow row, followed by 20px mobile margin before the title. Including top padding, the title begins roughly 85px into the card.

**Evidence:** `detail-services-390.png`, `ukraine-390-full.png`, `metrics.json`. Source: `src/agency/localized-market.css:299–338`, `:920–924`; service-card markup in `src/agency/LocalizedMarketPage.tsx`.

**Why it weakens the page.** The four repeated ornaments receive more vertical space than their informational role warrants. The section has useful outputs; cutting those would be the wrong first way to shorten it. The long section is observed; reduced abandonment from tightening it is a hypothesis.

**Specific replacement.** At ≤650px put a smaller numbered marker beside the H3, keep the arrow aligned at the far end of that title area, and preserve the full description, outputs and card link. Retain the accepted desktop 2×2 cards. This can remove approximately 40–60px per mobile card without changing the offer or turning the section into a text matrix.

**Acceptance.** Save at least 160px across the four mobile cards at 390 while keeping current body/output font sizes, ≥44px link targets, full text and 1-column order. Titles must wrap naturally in Ukrainian and Greek and never collide with their marker or arrow.

### 6. Low: the closing component is inconsistent with its own central axis and explicit inverse-action rule

**Observed.** The blue closing panel centers its title, copy and actions, but its leading sparkle SVG sits at the left padding edge because SVG is block-level and has no auto inline margin. Its white button has dark ink text (`rgb(20,36,45)`), while only the arrow is `#00AFF0`. Current design instructions specifically call for blue text/icons on the inverse white action.

**Evidence:** `detail-closing-390.png`, `detail-closing-1440.png`, computed `closeButton` in `metrics.json`. Source: `src/agency/localized-market.css:697–746`; closing panel markup in `src/agency/LocalizedMarketPage.tsx`.

**Why it weakens the page.** The top-left sparkle looks like a leftover flow element rather than part of the otherwise centered composition. The action treatment differs from the stated system. This is small finish work, not a reason to change the blue panel, introduce pink, or recolor all supporting text.

**Specific replacement.** Center the sparkle on the same axis as the title (or deliberately position it as an absolute corner decoration), and apply the requested brand blue to the inverse button label as well as its icon. Preserve ink supporting copy and the white button surface. Any color-accessibility decision should be coordinated with the independent accessibility audit and the user's explicit palette choice, not silently solved with another blue.

**Acceptance.** The icon placement reads intentional at 320/390/768/1440/1920; the inverse action follows the agreed exact-blue rule; focus remains obvious against the blue panel.

### 7. Low / optional: desktop sections use three different horizontal rails

**Observed.** At 1440 the hero/focus/media inner rail starts at x80, the header brand at x96, and the service/work content at x126. The body rail is inset because the Section component's max-width and the homepage's gutter padding combine differently from `.visual-container`. This is not clipping and does not invalidate the current composition.

**Evidence:** `global-1440-full.png`, `rhythm-1440.jpg`, `metrics.json`. Source: `.visual-container` and `.localized-market-section > .section` in `src/agency/localized-market.css`; the shared `Section` layout and `AgencyFrame` header.

**Why it is optional.** The page looks broadly cohesive already. A single chosen interior rail would make section transitions more precise, but careless global container edits could change approved headline wrapping and collage proportions.

**Specific replacement.** If the root polish includes layout consolidation, define one homepage content container and apply its gutters exactly once to body sections, with an explicit hero exception if necessary. Prefer preserving the current hero proportions and widening/insetting the lower rail deliberately rather than shrinking the hero until the global H1 gains an unintended line.

**Acceptance.** Intended rails align within 2px at 1440 and 1920; any intentional hero exception is consistent; the global headline line count, collage scale, narrow-screen gutters and all focus outlines remain intact. This is below the six concrete fixes above.

## Things to preserve / non-findings

- The phone collage and magazine approach are the approved production design. No text-only or former single-portrait restoration is warranted.
- At 1440/1920 the collage is appropriately dominant without hiding the offer. Its native labels fit. At narrow widths the tiny phone labels are decorative; the collage is correctly hidden from assistive reading and has an honest visible caption.
- Ukrainian and Greek H1s use the self-hosted Inter face for all rendered glyphs. Chromium found no system fallback for these H1s. Lower headings inherit Space Grotesk for a few Latin spaces/punctuation and Inter for native glyphs; no missing-script or broken-font issue was observed. Scoping all Greek/Ukrainian heading text to Inter would be minor consistency polish, not a blocker.
- The media strip at 390 uses a clear 2×2 arrangement; real outlet marks fit without distortion. Its accompanying text explicitly says reporting about OnlyFans is not Onlytop Agency coverage or endorsement. Keep that distinction and those actual article links.
- The source photographs load and are genuine local assets. No fabricated client/team imagery, statistics or production testimonials were found in this shared homepage composition.
- `/demo` remains visibly labelled as a demonstration. Its 320 hero already places its meaningful action before the collage, providing a useful ordering reference. The demo's deliberately illustrative reviews/team must not migrate into production.
- Native page text naturally changes height. Equalizing every locale's section height is not a goal. Keep planning scope, ownership, access, fees and exit statements readable rather than setting fixed heights or clipping text.
- Applications remain closed. Six released markets and the staged Ukraine/UK status should remain unchanged by visual polish. Do not alter the Onlyworld directory network.

## Suggested implementation order

1. Fix narrow hero action placement and compact its source metadata together; inspect all native H1s at 320 and 390 before touching desktop.
2. Replace positional sample slicing with meaningful groups or truthful native labels.
3. Compact service-detail contents, then tighten only the decorative mobile service-card row.
4. Finish the closing component. Consolidate horizontal rails only if it can be done without disturbing the approved hero.

The primary acceptance set is the same 50 home observations plus the three sample states and representative native service pages. Preserve the no-overflow result, decoded photography and current public application closure. This report is an expert visual audit supported by rendered evidence, not a claim that automated passing checks establish design quality.
