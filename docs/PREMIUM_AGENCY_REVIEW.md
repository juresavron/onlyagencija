# Premium agency presentation and market footprint

## Direction and implementation

This continues the production design at `f948284` after PR #9. The user requested a more premium, credible agency presentation, supplied a large four-figure reference, confirmed those figures for Onlytop, then explicitly requested white numbers and an eight-country footprint. It preserves the approved blue, photographic phone hero and native agency H1s.

| Area                | Result                                                                                                                                                                                                                                                                                                    |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Agency figures      | A prominent blue 2×2 overview follows the hero: 25+ creators, 67,320+ subscribers, 4+ years in the industry and 24 team members. Numbers and plus signs are white as requested; labels and attribution use ink. Effective narrow/enlarged layouts stack without splitting the values.                     |
| Source and meaning  | Native attribution says the figures are agency-wide and reported by Onlytop. They are static, with explicit locale formatting and no simulated live counters. They are not country totals, earnings, ratings or independently verified results. See [the provenance record](AGENCY_METRIC_PROVENANCE.md). |
| Service hierarchy   | The repeated four-service focus strip is removed. Service numbers share the title row, and duplicate decorative arrows are removed while actual full-card links and concrete outputs stay intact.                                                                                                         |
| Work and principles | The example brief uses one clear document surface instead of nested frames. Ownership, fee and exit principles use quieter columns with rules, retaining their real scope and boundaries.                                                                                                                 |
| Reading and media   | Guides use clean linked reading cards. Genuine reporting about OnlyFans sits alongside resources, with its source links and explicit non-endorsement notice preserved.                                                                                                                                    |
| Market footprint    | A dedicated section links Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece and the UK. All eight catalogs contain country names in the viewer's language. Global context stays unclassified; an explicitly selected market has one current-page marker.                                       |

The footprint describes the selected agency markets and their service/guide information. It does not invent local offices, teams, customer distribution or audience totals. Country-host links use the central market routes so Ukraine/UK information works without inventing a live domain. The six approved live-domain routes and Ukraine/UK release states are unchanged.

The work uses existing components, fonts and licensed photographs. No AI images, client identities, employee identities, reviews, credentials or new performance claims were added.

## Visual review

The page now introduces the offer, company scale, actual services and work before resource material. Shared content rails, simpler framing and fewer decorative guide panels reduce competing introductions. In the initial final-proof layout, the sampled 390px page was 8,612px tall versus 9,114px before, despite adding the figures. The subsequently requested market footprint adds useful navigation; the height comparison is not a claim about that later full-page length or conversion performance.

Final captures: [full desktop](screenshots/premium-agency/after-desktop.png), [full mobile](screenshots/premium-agency/after-mobile.png), [white figures](screenshots/premium-agency/white-stats-desktop.png) and [market footprint](screenshots/premium-agency/markets-desktop.png). With the later footprint included, the final sampled heights are 6,636px at 1440px and 9,197px at 390px. Raw reviewer evidence is retained in `/workspace/design-references/premium-audit` and `/workspace/design-references/premium-agency-proof`.

## Validation and limits

- The existing full suite passed: 77 files, 1,130 tests, with two existing credential-gated live-data skips.
- TypeScript, changed-source lint, formatting and production-build checks are recorded for the final source. The artifact harness verifies the agency figures and footprint on native country hosts in addition to its existing 84-page, six-global-guide, 42-isolation and SEO checks.
- Independent metrics review passed 67 states across all nine homepage contexts, normal widths, 200% text, dark preference, reduced motion and no JavaScript. Independent trust/link review passed 18 homepage views and four actual service/guide journeys.
- Independent footprint review passed 22 states and 56 settled keyboard targets. Its Greek 320px Portugal-label overlap was repaired by removing decorative arrows where space is limited. Additional country-link semantics checked all 72 links across nine homepages and actual Spain/UK guide journeys.
- No real application was submitted. Intake gates, storage behavior, SEO release lists and deployment routes remain unchanged.

The explicitly requested white figures on `#00AFF0` measure 2.50:1, the same known constraint as primary blue/white actions. Figure labels measure 6.36:1. This release does not claim complete contrast compliance or assistive-technology certification.

The new figures do not replace actual operator/contact details, permissioned creator evidence or a documented case study. Those remain separate facts to supply. Applications remain closed. The same PR now includes the separately protected [application admin](AGENCY_ADMIN.md), following the user's request to prepare all work together. Its database migration, owner activation and deployment remain pending.
