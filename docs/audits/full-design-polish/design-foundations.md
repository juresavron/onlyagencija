> Independent baseline audit, captured before implementation. Some recommendations were reconciled or disproved during browser verification. See [the integrated review](../../FULL_DESIGN_POLISH_REVIEW.md) for accepted changes and current limits. Full raw screenshot/JSON evidence is retained in the Cloud workspace under `/workspace/design-references/full-polish`.

# Foundations audit — baseline 841cb97

Read-only review of `codex/full-design-polish`, 5 December 2026. Scope: the shared agency system, global/native production homepages, service/editorial/legal pages, and the isolated demo. The top-level AGENTS.md and production visual release override older demo-only collage restrictions. No source changes, builds, full test suites, application submissions, or external writes were made during this baseline review.

## Findings, in priority order

### F1 — P1: forced-white production homepages inherit dark-theme text aliases

**Reproduced:** `/`, `/markets/spain`, and `/markets/ukraine` with OS dark preference. The production H1 stays ink, but shared section headings, service-card headings, and the nonblue wordmark text become almost white on white. The page loses its readable hierarchy.

**Evidence:** `localized-market.css:8–16` overrides `--foreground`/`--background` on the agency wrapper, but not the inherited `--color-foreground` alias. `styles.css:493–506` and `579–590` use that alias for shared headings/wordmark. Browser output is `--foreground:#111b22`, `--color-foreground:oklch(.95 .005 260)`. The demo already rebinds its aliases in `demo/demo.css:15–16` and does not reproduce this problem.

**Minimal correction:** rebind agency semantic aliases locally to the actual agency semantic colors. Keep the approved white production surfaces, exact #00AFF0, white primary-button labels, native script fallbacks, and all legacy tenant theme rules. Check actual `.h2`, `.h3`, wordmark, caption, and card text after the change rather than checking only `--foreground`.

Evidence files: `followup.json`, `dark-home-services.png`, `dark-home-cover.png`.

### F2 — P2: long-form guides use roughly 90–97 characters per line

**Reproduced:** Spanish fees guide `/markets/spain/guides/fees`, desktop 1440px. The reading column is 704px wide with 15px copy. Range-based measurement across four body paragraphs found full lines of 88–97 characters. This is harder to track than the marketing body's larger type and the intended focused prose measure.

The native contents panel also uses six full-width rows with 44px links plus 8px row gaps. The first body heading is near the bottom of the initial desktop viewport. The targets are good; the single-column arrangement is unnecessarily tall at desktop reading widths.

**Evidence:** `editorial/editorial.css:17–27` fixes the reading measure at 44rem and only changes copy line-height. `editorial/EditorialPages.tsx:119–147` lays out contents as a vertical `space-y-2` list. See `affordance-assets.json` → `articleLines` and `cover-_markets_spain_guides_fees.png`.

**Minimal correction:** use a readable prose measure and 16px article copy; keep compact metadata smaller. Make the native contents list two columns when space permits, retaining every 44px target and natural wrapping, with a single column on phones/enlarged layouts. Preserve all article text, IDs, anchors, URLs, and native labels.

### F3 — P2: the live style guide and historical guidance contradict the approved system

`/design-language` still names “Onlyagencija / Onlyworld system,” promotes “subtle pink agency details,” and says there is no alternate type scale. Production is Onlytop Agency, has no pink decoration, and intentionally uses Anton for the global hero plus script-complete Space Grotesk/Inter for native headings. This is likely to recreate rejected changes in later work.

**Evidence:** `src/design-system/DesignLanguage.tsx:38–52,73–81` and its typography introduction. `docs/DESIGN_LANGUAGE.md:23,25–29,47,51` retains old inverse-button, six-section, no-collage, and demo-only instructions beneath the newer production override. `PRODUCTION_VISUAL_RELEASE.md:17` records a deliberate blue-panel readability improvement. In particular, the production inverse button currently has ink text on white; reverting it to blue solely to satisfy the older prose would reduce contrast.

**Minimal correction:** make the internal route a truthful current reference; reconcile the guidance into a single current contract and mark/remove superseded statements. Keep the production 404 restriction and the demo's explicit fictional-proof boundaries. Document the ink inverse treatment rather than silently changing it.

### F4 — P2: collage thumbnails download full-resolution photos on phones

A cold 390px homepage loaded **868,520 bytes** across five unique photographic files before any scrolling. Browser caching correctly coalesces the ten image instances; this is five requests, not ten duplicate downloads. The phone gallery displays 53px thumbnails from 800–1400px originals. None has `srcset` or `sizes`. The 800px `portrait-color.webp` alone is 279,438 bytes and appears only as a tiny gallery tile in the initial collage.

**Evidence:** `visual/CreatorCollage.tsx:8–15,37–65,79–102`; `demo/DemoHeroCollage.tsx:19–75` has the same source-size issue. `affordance-assets.json` contains cold-phone image bytes and measured rendered sizes. This is an asset-sizing opportunity, not a localhost speed claim or a request to replace the approved imagery.

**Minimal correction:** retain the same licensed photographs/composition/credits and provide appropriate responsive derivatives. Keep dimensions and the central cover's priority. Share the asset manifest/size decisions between production and demo so the same optimization does not need to be maintained twice. No AI imagery is needed.

### F5 — P3: visual and shared primitives have separate, overlapping ownership

The currently intentional roles differ: marketing copy is 16px, standard informational copy is 15px, production section H2 is 43.2px at 1440px, informational H2 is 30px, and hero typography varies by approved global/native role. These differences are not automatically defects and should not be flattened indiscriminately.

However, similar colors, controls, radii, and interaction rules are repeated across `onlyworld.css`, `localized-market.css` (968 lines), `demo/demo.css` (1,751 lines), and `visual/collage.css` (383 lines). The production visual file contains 88 color literals across 30 unique values. Anton has two source `@font-face` declarations. `.onlyworld-agency .btn` and `.visual-home .btn` have equal specificity but set different minimum heights; browser samples resolved different `min-height` values even while the actual primary buttons remained 48px tall.

**Minimal correction:** retain component-specific composition, but give semantic color aliases and control roles one agency owner. Use existing source variables for repeated motion/borders rather than introducing another framework. Document the role differences above. Any consolidation must stay inside agency wrappers; do not modify the inherited tenant system.

`AgencyFrame.tsx:23` imports the full visual homepage stylesheet for every agency page even though `LocalizedMarketPage.tsx` also owns that import. The one header-specific rule currently at `localized-market.css:762` belongs with navigation. Moving that rule permits clearer stylesheet ownership. This is maintenance/cascade work; no production CSS bundle-size claim was made because no build was run.

### F6 — P3: desktop outer gutters do not share one alignment rule

The phone layout aligns at 16px throughout. At 1280px, header/footer content starts at 16px while the hero/media/services start at ~41px. At 1440px, header/footer starts at 96px, hero/media at 80px, and service content at ~126px. Narrow prose columns are intentional; this finding concerns the outer marketing grid rather than forcing long-form copy to the hero width.

**Evidence:** `localized-market.css:29–31,268–269`; the header/footer use padded `max-w-7xl` containers. `followup.json` → `alignment_*` records the actual left edges.

**Minimal correction:** define which container is the agency's outer grid and use it consistently for chrome and outer section headings. Retain narrower reading columns and deliberate collage composition. Treat this as polish after F1/F2, not a homepage redesign.

## Things to preserve / not false positives

- Exact #00AFF0 and white primary-action labels are explicit user constraints. The color pair is about 2.53:1; this audit does not claim full contrast compliance or recommend a hidden darker-brand substitution. Keep nearby small supporting copy in neutral ink.
- Production inverse closing buttons currently use ink on white. Preserve the readable treatment unless the root agent resolves a different final contract.
- Full service-card surfaces **do work** through the stretched-link pseudo-element at `localized-market.css:366–370`. Coordinate clicks on the heading reach the correct service. A missing anchor ancestor alone is not a functional defect.
- Native H1s intentionally use different script-complete font stacks; the global condensed Anton heading is approved. All sampled fonts and photos loaded successfully from local assets.
- Sixteen representative light/dark page visits returned 200 with no runtime errors; 390px and 1440px widths had no horizontal overflow. Guide cards have visible keyboard focus; reduced-motion sampling resolved transitions/animations to zero.
- Public intake remains closed. The demo remains isolated and illustrative. No API intake was exercised.
- `src/agency/agency.css` currently has no TSX import in the source search. It is an inactive 553-line historical stylesheet, not an observed shipped-byte problem. Archive/remove only after import verification; no wholesale cleanup is required to fix the user-visible issues.

## Evidence and limits

`styles-and-assets.json` contains computed typography, controls, card radii, section padding, fonts, assets and layout widths for global/native homepages, service, Spanish guide, privacy, demo and demo enquiry in light/dark modes. `followup.json` contains the dark alias diagnosis, alignment measurements and motion/focus checks. `affordance-assets.json` contains cold-phone image sizing, actual stretched-link navigation and paragraph line lengths. Screenshots are saved alongside this report.

This was source inspection plus representative Chromium checks on the existing Vite server. No build/full-suite run, deployment, legacy tenant change, application submission or production-performance certification is implied.

## Phase-two implementation status

Assigned foundation fixes are implemented. See `implementation.md` for the exact six-file scope, before/after evidence and focused verification. The original findings above describe the phase-one baseline.
