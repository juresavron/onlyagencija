# Whole-site audit and Onlyworld creator handoff

Audit date: **7 December 2026, Europe/Ljubljana**. Agency baseline: `b20c0d5d9dda39123d7ca32bba928546bb4f7406`; Onlyworld baseline: `73ebecf6a9c817b9f9bfbfd846c36556ff5f81d3`. This is a source/UX audit and reviewable implementation record. These new changes have not been deployed.

The user's subsequent **“do all fixes”** implementation and current release
checks are recorded in [AUDIT_FOLLOW_UP.md](AUDIT_FOLLOW_UP.md). It adds the
remaining code fixes, measured CSS reduction, referral migration preparation,
operational monitoring and enlarged-text reflow work described below.

## Scope and evidence

Independent agents reviewed conversion/offer/trust, public UX/accessibility, technical SEO/performance/boundaries, native application copy, Onlyworld integration and cross-site behavior. The review combines current source, fresh TLS-verified public pages and isolated local browser/Worker fixtures. No production application was created, private owner session used, database migration applied, domain changed or live content published.

The approved public footprint remains one English agency site plus five native country sites on the six new `.com` domains. The eight localized agency reading/application contexts and the 25-market Onlyworld network are distinct. Spain/Portugal/UK retain their existing main-host localized contexts. Retired `.eu` domains stay disconnected. Real approved testimonials, initials-only attribution, statement figures/date ranges and source photographs are preserved. No generated imagery, invented office, client, review, fee, acceptance promise or ranking claim was added.

## Findings and selected fixes

| Priority             | Observed problem                                                                                                               | Implemented change                                                                                                                   | Evidence and scope                                                                                                                                        |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1                   | Ten native guide/service paragraphs say applications are closed beside open application actions.                               | Evergreen availability guidance in the four affected AR/ES/PL/GR packs.                                                              | Actual live text and structured paragraph scan; URLs, neighboring scope language and guarded future closed states retained.                               |
| P1                   | Active application/privacy copy requires a market field removed from the form.                                                 | Corrected help/privacy in eight physical catalogs covering nine contexts through UK inheritance.                                     | Name/email and required private photos are accurate; context is automatic and unknown stays global.                                                       |
| P1                   | Prospects pass a 2,225px statement gallery before reaching the service offer on a phone.                                       | Moved the existing full statement block after services, sample, process and testimonials; agency figures remain after the hero.      | Services H2 moves from Y3,766 to about Y1,541 at 390px. This is measured scroll hierarchy, not a claimed conversion increase.                             |
| P1/P2                | `/markets` describes an eight-country selection/eligibility step, conflicting with selector-free applications and wider reach. | Local-page language, five direct native-domain links, existing ES/PT/UK internal links and a clear international application action. | Preserves approved eight contexts and 25-market statement; no extra countries or hostnames invented.                                                      |
| P2                   | New native testimonial cards leave only 190px for 32px enlarged text.                                                          | Capped nested horizontal padding; supplied wording/body size unchanged.                                                              | Greek/Polish/Ukrainian prototype expands measure to 270px; frozen-artifact checks follow below.                                                           |
| P2                   | Published CMS articles lack the guides’ contents navigation; enlarged CMS headings also split words.                           | Native semantic contents links, focusable public section anchors and container-bounded CMS headings.                                 | Existing section IDs and native contents labels; no article text, date, schema or private-preview change.                                                 |
| P1 technical SEO     | Empty noindexed country blog collections are still in sitemaps.                                                                | Omit empty/unavailable collection URLs while retaining registered routes; retain actual published collections/articles.              | Focused fixtures cover empty, unavailable and published states. No index gate or hostname expansion.                                                      |
| P2 technical SEO     | English marketing/service pages inherit homepage social metadata and generic descriptions.                                     | Page-specific search/OG/Twitter fields and minimal truthful Organization/WebSite/WebPage entities.                                   | Existing titles/service scope and approved identity; no fabricated address, credentials or review ratings.                                                |
| Requested connection | Onlyworld has no visible creator-to-agency recruitment path.                                                                   | A compact native top strip with separate local agency information and direct Apply links across all 25 tenants.                      | All 18 locale catalogs, paired approved destinations, honest English fallback, unchanged fan Add profile/navigation and no application data on Onlyworld. |

The final photo/receipt copy also clarifies that this is a private agency application, without suggesting directory-profile publication or acceptance. Only active messages change; upload limits, no-explicit-image/no-ID instructions, consent, draft recovery, 30-day retention and private administration remain.

## Onlyworld connection

The separate implementation is ready in [Onlyworld PR #67](https://github.com/juresavron/onlyworld/pull/67). It belongs to the directory repository; this agency change does not alter its deployment or share either project’s credentials.

The strip sits above the existing sticky fan header and scrolls away. The skip link remains first. Ordinary links stay in the same tab; no embedded form, upload, tracker or new API is added to Onlyworld. The application and its photographs remain on the agency’s existing private application journey.

| Onlyworld source         | Agency information                                 | Direct application                                                 |
| ------------------------ | -------------------------------------------------- | ------------------------------------------------------------------ |
| Greece                   | `https://onlytopagencyellada.com/`                 | Local `/apply`, then the agency’s existing native central redirect |
| Poland                   | `https://onlytopagencypolska.com/`                 | Local `/apply`, then the agency’s existing native central redirect |
| Spain                    | `https://onlytopagency.com/markets/spain`          | Main `/apply?market=spain`                                         |
| Portugal                 | `https://onlytopagency.com/markets/portugal`       | Main `/apply?market=portugal`                                      |
| United Kingdom           | `https://onlytopagency.com/markets/united-kingdom` | Main `/apply?market=united-kingdom`                                |
| Other 20 network markets | `https://onlytopagency.com/`                       | Main `/apply`, with no guessed country                             |

Onlyworld currently has no Argentina/Romania/Ukraine directory tenants; this does not create them. Non-English source markets with a neutral-English destination receive a localized language cue. Existing Add profile continues to the separate fan-directory listing journey.

## Original audit validation

- **Agency:** full serial suite passes 1,557 tests across 96 files, with two existing credential-gated skips. Full TypeScript, changed-source ESLint, formatting and diff checks pass. Production build passes; final compiled checks cover 85 native source pages, eleven neutral English guide pages and 55 country-host isolation probes, plus existing application/admin boundaries. The published-blog fixture suite passes all 26 groups. These Worker checks block external networking.
- **Agency public UI:** 23 unique states, with five targeted final-artifact retakes after the CMS heading/copy refinement. The final sampled cases have no remaining runtime, heading-word, width, quote-reading or anchor-focus failures. Native contents links are at least 44px. Actual first services H2 is Y1,541.38 at 390px, about 2,224.63px earlier.
- **Native copy:** a structured baseline comparison confirms exactly ten editorial paragraph changes and 32 active locale-key changes across four messages, with metadata/other values preserved. The final photo, receipt, application-help and privacy states use the real selector-free requirements. UK still inherits English.
- **Onlyworld:** full suite passes 725 tests across 59 files, with two existing skips, including 55 new mapping/native-render tests. TypeScript, changed-source lint/format and production build pass. Independent checks inspect all 25 actual tenant SSR pages across 18 catalogs, six verified-TLS public application destination chains and eleven connected-header browser states plus two final wordmark retakes. A confirmed inherited enlarged-header overlap is corrected; Add profile, skip navigation and menu focus remain.
- **Original limits:** the first audit found inherited Onlyworld whole-directory body/footer overflow at 320px/200% (Greek/German); the follow-up now fixes those underlying content/grid sources. An optional full browser redirect click encountered the Cloud proxy’s certificate interstitial and was stopped without bypass. The same public destination chain passes verified-TLS HTTP checks, and a final Greek public-form replay reaches Photos using client-only dummy details with all writes blocked. No live save is claimed.
- **Artifacts:** six exact agency screenshots were opened and visually checked after the final write. Published-article screenshots use clearly synthetic public fixtures/dates; they are not new publications. Raw before/prototype/retake records remain outside git, including corrected harness-URL/cache cases and normal word hyphenation distinguished from unwanted splits.

Neither repository’s new changes have been deployed by this task.

The final focused application-localization, locale, metadata and SEO retake also passes after the last copy/style refinements.

## Follow-up and remaining account work

- **Implemented follow-up:** native 18+ clarity; smaller CSS with original first-paint delivery; dedicated anonymous Onlyworld referral category and tested additive migration; public health monitoring and isolated real-handler lifecycle coverage; underlying enlarged directory/card/footer reading fixes. The [follow-up record](AUDIT_FOLLOW_UP.md) contains current checks and rollout order.
- **Google Search Console:** verify the [six exact properties and sitemaps](SEARCH_CONSOLE_RELEASE.md) through the owner's Google account. No connected Search Console tool/account is available here; no verification, submission or ranking result is claimed.
- **Field performance:** the measured CSS/HTML reduction is established, while reliable real-device/Core Web Vitals and search performance still require production field data. A cold-load-regressing external stylesheet experiment was rejected.
- **Owner evidence:** a verifiable public business/contact identity and permissioned, dated case narrative still require [actual operator inputs](TRUST_INPUTS.md). Existing email deferral, initials-only reviews and approved proof limits remain.
- **Live operations:** monitor workflow activation follows merge; the new referral constraint must precede deployment. Private persistence, live cron/last cleanup state and external alert preferences require [authorized account verification](OPERATIONS.md), distinct from public GETs/local fixtures. No production application or deletion was exercised.

## Detailed reviews and images

- [Conversion, offer and trust](audits/whole-site/conversion.md)
- [Public UX and accessibility](audits/whole-site/public-ux.md)
- [Technical SEO and performance](audits/whole-site/technical.md)
- [Native copy fix verification](audits/whole-site/copy-fixes.md)
- [Independent aggregate-referral review](audits/whole-site/referrals.md)

[Mobile offer](screenshots/whole-site-audit/home-services-mobile.png) · [Desktop](screenshots/whole-site-audit/home-desktop.png) · [Enlarged Greek testimonials](screenshots/whole-site-audit/greek-testimonials-200.png) · [Blog contents](screenshots/whole-site-audit/blog-contents-mobile.png) · [Local pages](screenshots/whole-site-audit/markets-mobile.png) · [Application](screenshots/whole-site-audit/application-mobile.png)

## Release boundary

Review the agency fixes and Onlyworld connection separately. The destinations already exist, so the navigation handoff needs no new agency API. The follow-up's separate anonymous referral category requires its reviewed additive constraint migration before agency deployment. Publishing still uses each repository's own target: `onlytop-agency` for the agency and the existing Onlyworld network configuration for the directory. No deployment, applied migration, DNS, Auth, private storage or production content change was performed by this audit task.
