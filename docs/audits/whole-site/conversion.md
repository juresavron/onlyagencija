# Full-site conversion, offer and trust audit

Baseline findings and individual review evidence. See [the combined audit and final implementation status](../../WHOLE_SITE_AUDIT.md) for what changed and which checks passed.

Audit date: 7 December 2026 (client date). Baseline: `b20c0d5d9dda39123d7ca32bba928546bb4f7406`. This is a read-only audit; it is not a production deployment receipt or a private-data/storage verification.

## Executive finding

The website has a coherent visual identity and now contains useful evidence: concrete service outputs, working examples, the five operator-supplied testimonials, company-reported figures, original financial statements with distinct periods, and a private three-step application. The largest remaining defects are not missing marketing sections. They are contradictory availability/field copy and a homepage sequence that places a very long financial gallery before the reader reaches the offer.

Three immediate changes have strong evidence and do not require invented business facts:

1. Replace ten unconditional, obsolete closed-intake sentences in actual editorial/service paragraphs.
2. Remove the phantom required-market instruction from the active application helper and privacy notice, in all applicable locales.
3. Keep the approved agency overview after the hero but move the full statement gallery below services, the work sample and process/testimonials. This makes the offer easier to find without hiding evidence or changing approved screenshots.

## Scope and method

Read the current AGENTS and design contract first, with the newest directions taking precedence over historical closed-intake, old-domain and optional-photo instructions. Reviewed the shared homepage composition, native service/FAQ/process copy, global services/approach pages, editorial rendering and all eight catalog structures, public blog rendering/labels, application messages/form, privacy/terms copy, withdrawal policy, reach statement, statement presentation and testimonial attribution.

A structured source scan inspected each guide/service section paragraph across all eight editorial packs, distinguishing unconditional prose from release-gated labels. Five public HTTPS GETs confirmed representative article/service contradictions plus the global application/privacy notices. Two fresh, isolated headless renders measured the live main homepage at 390×844 and 1440×1000. Their HTTP transport retains TLS verification, allows only public same-host GET/HEAD responses and blocks API/non-GET requests. Both rendered without page errors. No application was sent, owner session used, private record/photo read, or platform/CMS mutation performed.

Evidence files beside this report:

- `conversion-live-proof.json`: five actual public-page outcomes and text snippets.
- `conversion-live-cases.json`: exact URLs and expected text markers.
- `conversion-layout-proof.json`: complete live section positions/heights at phone and desktop sizes.
- `conversion-home-390.png`, `conversion-home-1440.png`: normal viewport captures after local font readiness.

This review is complementary to the team's layout/accessibility and technical SEO/security work. It does not claim that every URL was individually browser-tested or that the agency's commercial claims were independently verified.

## Prioritized findings

### C1 — P1: published guides and services still tell visitors applications are closed

**Problem.** Ten real body paragraphs in four native packs contradict the open recruitment state. These are not dormant strings behind `PUBLIC_APPLICATIONS_OPEN`; they are visible paragraphs rendered by the native article/service templates. A creator can read a relevant guide, be told not to send information yet, and then see an open application action on the same site.

**Affected records.**

| Pack      | Records                                                                     | Obsolete statement                           |
| --------- | --------------------------------------------------------------------------- | -------------------------------------------- |
| Argentina | guide `starting-out`, section `Evaluá una propuesta antes de comprometerte` | `Las solicitudes todavía no están abiertas…` |
| Spain     | guide `starting-out`, section `Evalúa una propuesta antes de comprometerte` | Same closed statement in Spain's voice       |
| Poland    | guide `starting-out`; services `strategy`, `content`, `operations`          | `Zgłoszenia … nie są jeszcze otwarte…`       |
| Greece    | guide `starting-out`; services `strategy`, `content`, `operations`          | `Οι αιτήσεις … δεν έχουν ανοίξει ακόμη…`     |

Files: `src/agency/editorial/packs/{argentina,spain,poland,greece}.ts`. Representative live confirmations returned 200 and visibly included the obsolete text:

- `https://onlytopagencyargentina.com/guias/empezar-onlyfans-sin-experiencia`
- `https://onlytopagencypolska.com/poradniki/onlyfans-bez-doswiadczenia`
- `https://onlytopagencyellada.com/ypiresies/taftotita-kai-stratigiki`

**Fix.** Replace only the obsolete clauses with evergreen direction to the application page for current availability/requirements. Retain the useful planning, approval, responsibility and independent-advice text around them. Do not remove guarded closed-state messages from `visual/copy.ts`, application catalogs or editorial `labels.applicationNote`; those are legitimate future release states.

**Acceptance.** Source scan of actual paragraph arrays finds no explicit current Onlytop closed-intake assertion. Compiled/live candidate versions of these routes keep the same native title, URL, related links and application context. Open and closed release modes retain correct dynamic status rendering.

**Status.** The assigned copy-fix agent has prepared and frozen these source corrections, with structural, scoped lint/format and diff checks passed. Root owns final compiled/render validation and release. No edits by this reviewer.

### C2 — P1: the active global application still asks for a market that no longer exists in the form

**Problem.** `InquiryForm` uses `detailsHelp` for the direct/global entry and `detailsHelpKnownMarket` for known origins. The old English helper visibly says: “Name, email and market are required.” The actual form has no market selector. The active `/privacy` details section always renders `t('privacyShare')`, which also states that market is required. This confuses the application requirements immediately before a referral hands over private portfolio photos.

Live GET confirmations:

- `https://onlytopagency.com/apply`: obsolete `detailsHelp` text remains in visible application text.
- `https://onlytopagency.com/privacy`: `The application requires your name, email address, market and at least one portfolio photo.`

Files: `src/agency/InquiryForm.tsx`; `src/agency/ApplicationPrivacy.tsx`; `src/agency/locales/application-en.ts` and corresponding native application catalogs. `application-united-kingdom.ts` inherits the English contract, so avoid unnecessary duplicated text.

**Fix.** Make the active helper consistent for every origin: name and email required; goals and profile optional; one to three private photos required before sending. Update the active privacy explanation to reflect automatic page/site origin context rather than a user-selected required country. This is a copy correction, not a schema, context-migration or retention change. Keep the direct origin global; do not silently infer UK.

**Acceptance.** Global and eight native application contexts show the correct requirements without a market field/review row. Privacy text no longer tells people to supply a country. The hidden validated context, recovery behavior, consent and required-photo checks remain unchanged.

**Status.** The assigned copy-fix owner has corrected the active helper/privacy copy in eight physical locale entries covering all nine contexts through UK inheritance. Structural checks confirm dormant compatibility/release-gated copy is preserved. Final compiled/render verification belongs to root.

### C3 — P1: visitors scroll through a long financial gallery before learning what the agency offers

**Observed phone layout, 390×844.** Hero starts at Y69 and ends at Y950. The figures end at Y1455. The statement gallery then occupies 2,225px. Services begin at Y3679.7, approximately 4.36 viewport heights from the top. The complete homepage is 12,628px tall.

**Observed desktop layout, 1440×1000.** Services begin at Y2687.6. The figures and gallery together occupy about 1,940px before the first offer explanation.

File: `src/agency/LocalizedMarketPage.tsx` currently renders `AgencyMetrics` then `AgencyResults` then the service section. `AgencyResults` renders all three full-size source screenshots even on a phone.

**Impact.** The first screen's action works, and its secondary Services anchor can bypass the gallery. However, an undecided creator following the ordinary reading order sees old/multi-period financial proof before a clear explanation of support. The website asks them to interpret money before answering “What will you actually help me with?” No conversion uplift is claimed from this measurement; the demonstrated problem is reading hierarchy and scroll distance.

**Fix.** Preserve the approved figures directly after the hero. Move the full `AgencyResults` block to a later proof position, for example after the actual service/workflow/testimonial sequence. Keep all source images, amounts, dates, notes, enlargement controls and attribution unchanged. With this simple reorder, the services start moves upward by the measured gallery height. Avoid a new carousel, fabricated case card or hidden-image download UX.

**Acceptance.** Normal mobile reading reaches the concrete offer after the hero/agency overview. All three original statements remain available, uncropped and enlargeable, with their distinct periods and no aggregate/monthly-income inference. Hero/service anchors and heading order remain semantic across all native contexts.

### C4 — P2: adult eligibility is not stated near the actual application/photo journey

The guides explicitly address adult creators, but the active application introduction, consent and photo guidance do not visibly say that applicants must be adults. Existing messages correctly prohibit explicit images, identity documents, passwords and payment details; that is good and should remain.

**Recommendation.** Add a short, plainly worded adults-only eligibility notice before applicants reach photo selection. Do not call it age verification or collect ID documents. A new eligibility checkbox, retention change or verification process would be a separate policy/product decision; this audit does not prescribe or implement one. Do not invent a response-time or acceptance guarantee at the same time.

Files to consider: active application copy and `ApplyPage`/form intro. This is a clarity recommendation, not a legal-compliance certification or a claim that current submissions contain minors.

### C5 — P2, owner-supplied information: the site still lacks a detailed operator/contact identity and a documented case narrative

The site identifies “Only Agency” and provides an on-site withdrawal mechanism and 30-day policy. The user expressly deferred a public email address. That current direction must be respected; do not publish the private owner account, invent a contact, or block the useful code fixes on a repeated permission request.

For a creator deciding whether to share private photos, a verifiable business/contact identity would add confidence when the operator supplies it. Likewise, one approved case narrative with starting point, dates, actual work, clearly defined measures and creator permission would explain the agency's contribution better than a fourth statistic. The current three statement screenshots are not enough to reconstruct such a story, and the course material does not supply permission to fabricate one.

These are editorial inputs, not an instruction to create a fictional founder/team profile, claim local offices, expose reviewer names or attach the decorative photographs to the five initials-only testimonials.

## What is already strong and should be preserved

- The latest domain and market boundaries are coherent: only the six new `.com` sites are public country/English launches. Spain/Portugal/UK retain internal contexts. Old `.eu` hostnames are intentionally retired; reconnecting or redirecting them is not recommended here.
- Services describe concrete planning outputs and explicitly separate execution tasks that require a written scope. The homepage, global services, native service pages, approach and FAQs cover account ownership, approvals, fees/payment/commission questions and exit/access removal. Do not replace these with unsupported full-service execution claims or a made-up percentage price.
- The three-step application is focused, with required private portfolio photos, optional goals/profile, edit/review and consent. The on-site withdrawal/reference mechanism avoids the need to invent an email address. A confirmation does not claim acceptance.
- The five testimonials use the user-authorized initials and faithful supplied statements. Photographs stay decorative and are not matched to reviewer identities. No ratings, dates, verification badges or country-specific client identities are fabricated.
- The four company metrics are static company-reported figures; the financial statements retain original pixels and distinct periods. The media links are explicitly public reporting about OnlyFans, not agency endorsements. These disclosure distinctions are a strength, not clutter to delete indiscriminately.
- Source guides provide practical worksheets and hypothetical arithmetic. The published journal remains separate from the evergreen guide catalog. Its empty Ukraine state honestly routes to useful guides rather than displaying fake articles.

## Onlyworld connection: conversion acceptance criteria

The proposed creator recruitment strip should make the next step clear without replacing the fan-directory navigation or conflating an application with a paid listing.

1. Use native creator-facing wording in the Onlyworld tenant language, with a concise invitation to explore/apply for agency support. Do not promise acceptance, earnings, ranked placement or a local office.
2. Link Greek and Polish sites to their actual local agency domains; Spain/Portugal to the existing native internal agency pages; UK to the approved English/native agency reading context; other unsupported Onlyworld markets to the main English agency, never a falsely named country page.
3. Keep a normal keyboard-accessible link with a clear label and useful touch target. Avoid modals, forced pop-ups or a second photo form on Onlyworld.
4. Native agency pages already preserve the known context automatically. Unsupported Onlyworld country keys must not be sent as arbitrary `market` values to the agency schema or silently converted to UK. Main-site enquiries remain global.
5. Do not add identifiers, cross-site personal-data transport, query-based tracking or application persistence to Onlyworld merely to render a recruitment link.

## Operating checks and remaining evidence

A public-page or 83-route launch check does not itself prove a live application/photo save and authenticated review. That can be covered later by one deliberate, clearly labelled operator-authorized end-to-end test, with controlled cleanup and no real applicant exposure. This review deliberately performed no such write. Private-admin Auth, account credentials, storage permissions, scheduled cleanup and CMS publication remain with their existing verified boundaries.

Search Console verification/submission, actual indexing and subsequent qualified-application/search performance should be tracked after launch; the existence of useful native content and correct technical metadata does not establish a Google ranking result. Monitor the static “three places” availability as an actual business status, not a fake live countdown.

No P0 production blocker was established by this conversion-only review. Immediate P1 work is the contradictory copy and the offer/proof sequence, alongside the explicitly requested Onlyworld route into the agency.
