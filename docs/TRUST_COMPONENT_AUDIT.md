# Onlytop Agency — trust component audit

4 December 2026. Reviewed: the live `/demo`, its source and interaction model, and both supplied agency recordings. This is a qualitative design review, not a conversion experiment or verification of agency performance.

## Finding

The visual foundation is improving. The remaining trust gap is evidence: visitors still cannot establish who operates the agency, who will manage their account, what the commercial agreement costs, or which client outcomes they can independently verify. More promotional sections would make the page longer without resolving those questions.

The site should support five decisions: **Is this for me? Who is accountable? What will I receive? What do I give up or pay? How can I verify the claims?** Each component should answer one of them with an inspectable fact or artifact.

## Priority and evidence requirements

| Priority | Component | What the visitor should see | Current evidence / next requirement |
| --- | --- | --- | --- |
| P0 | Operator and contact card | Legal trading entity, country, registration link, accountable contact and a working business contact route | Not supplied. Do not invent a company, address, email or telephone number. Place near the final CTA and in the footer once confirmed. |
| P0 | Honest enquiry journey | What is requested, why, who receives it, next steps and a reliable receipt | Demo previews work locally in memory. Public intake still needs the private runtime credential and a successful application/photo test. Never present the demo receipt as a sent application. |
| P0 | Privacy and photo handling | Who controls the data, contact for deletion, retention period and whether photos are optional | Operator, contact and retention are unresolved. Keep optional photos private; do not make unsupported privacy promises. |
| P1 | Evidence of work | A redacted content calendar, shoot brief, approval workflow or report the visitor can inspect | Implemented as an interactive, visibly illustrative sample. A genuine redacted deliverable would make this substantially stronger. |
| P1 | Commercial terms | Fee/commission basis, extra charges, account and payout permissions, approval rights and exit process | Demo now groups these into four compact disclosures. Real terms must be approved; no example commission percentage or guaranteed outcome is invented. |
| P1 | Attributed creator review | Specific work, creator's approved identity or pseudonym, date, service context and link to an independent source when available | Existing review cards remain explicitly fictional. Obtain permission and the original source before replacing them. Do not add a five-star score without rating evidence. |
| P1 | Named point of contact | Real person, portrait/video, role, relevant experience and public professional profile | Current team roles are design samples. Replace these with real people rather than creating more imaginary team cards. |
| P2 | Case study with provenance | Starting point, dates, actual work, result, measurement definition, creator approval and redacted source | No verified result supplied. Show work samples now; add a result only when records support it. Revenue figures require fees, costs and timeframe context. |
| P2 | Featured at / press | Recognisable outlet and a direct link to the relevant article mentioning the agency; label sponsored material appropriately | Layout added with unmistakable logo placeholders. No real outlet or endorsement is claimed. A logo alone is weaker than a relevant linked article. |
| P2 | Founder introduction | A short real introduction showing the person, their role and working approach, with captions/transcript | Current founder statement is a draft. An original 30–60 second introduction would answer accountability better than additional slogans. |
| P2 | Independent presence | Working professional/social profiles with consistent name, team and contact information | No verified profiles supplied. Do not add dead social icons, follower counts or borrowed platform badges. |
| P3 | Creator community/events | Real original photographs and a concise explanation of what participation involves | References have this evidence; Onlytop has not supplied it. Do not use another agency's creators or events as Onlytop's community. |

P0 items are launch requirements for a trustworthy real intake. P1 items should carry the main page. P2 and P3 should appear only when there is relevant material; they are not a quota of sections to fill.

## Changes made to the demo

1. Replaced the ring-light hero with a more sensual evening-fashion portrait. Its posing, styling and lighting give the agency more character. It remains identified as stock, with a source credit, and is not tied to reviews, earnings, team identities or client achievements.
2. Added a restrained **Featured at** strip directly below the hero. All four marks say they are placeholders, and the strip expressly states that press endorsements are not claimed. These are design slots for future linked coverage.
3. Replaced the generic case-study portrait and descriptive rows with a **work sample viewers can inspect**: a weekly plan, a shoot brief and an approval checklist. These have concrete tasks, responsibilities and decision points, without manufactured results.
4. Replaced three broad partnership paragraphs with four short expandable topics: fees, account/payout access, creative boundaries and leaving. This makes sensitive questions easier to find without adding a wall of text.
5. Kept sample status close to the relevant content. The demo remains isolated from the homepage and real application endpoint.

## Why the supplied references feel stronger

The first recording (TDM, 15:01:39) shows creator photography, service presentation and a compact comparative offer. The second (Creators Inc, 11:57:21) shows creators, events, interviews, community and press. Their strongest quality is specificity: identifiable people doing recognisable things. Photographic density is not equivalent to evidence of Onlytop's work. Borrow the visual rhythm and clarity; supply Onlytop's own people, artifacts and coverage.

For this design, one strong fashion image is enough above the fold. A large gallery of unrelated models would delay the offer and could imply a roster that does not exist. Keep photography away from sample testimonial attribution. Do not turn sensual styling into implied client consent or an adult-platform association.

## Recommended final page order

Offer and one application action → verified press strip if available → service scope → concrete work sample → genuine creator feedback → commercial boundaries → real point of contact → essential questions → enquiry.

The demo retains the existing review and team concepts so they can be reviewed. Once real evidence exists, merge the overlapping work/review material into fewer stronger sections. Avoid adding a separate mission, manifesto, generic benefit grid or repeated process section.

## Component acceptance criteria

- **Press:** each logo opens an actual relevant article, shows the outlet's correct mark, and distinguishes sponsored coverage. Hide empty slots on the real site.
- **Review:** preserve the original quotation, approved attribution, service context and source/date. Explicitly label edited excerpts. Avoid earnings or rating implications unsupported by the source.
- **Case study:** show the work and timeframe, define each measure and explain the agency's contribution. Prefer a modest documented outcome to a dramatic unsupported number.
- **People/contact:** every person and contact route is real, authorised and reachable. One accountable contact is more useful than several anonymous departments.
- **Terms:** the page and actual agreement agree on fees, payout permissions, approvals, exit and access removal. Draft principles are not presented as an executed contract.
- **Work samples:** all views work on touch and keyboard, remain readable at 320px, and disclose whether they are examples or redacted client artifacts.
- **Photography:** use source/rights records, sensible crops and accurate alt text. Stock remains illustrative. Obtain specific rights and consent before using someone as a client or representative of adult-platform activity.
- **Measurement:** use actual usability sessions with target creators to test whether they can identify the operator, explain the offer and fees, locate evidence and predict what happens after an enquiry. Do not claim conversion uplift from this review.

## Research basis

Nielsen Norman Group's *Trustworthiness in Web Design: 4 Credibility Factors* identifies design quality, upfront disclosure, useful current information and connections to independent sources as recurring credibility factors. Its examples support making commercial details easy to find, showing the actual work and people, and linking to outside evidence rather than relying solely on on-site testimonials. These findings inform the prioritisation above; the Onlytop-specific recommendations are my design assessment.

- https://www.nngroup.com/articles/trustworthy-design/
- Photo source and licence: see `PHOTO_CREDITS.md`.

## Validation

Production build, TypeScript and scoped lint passed. Manual browser checks passed for all three sample views (including keyboard activation), all four commercial disclosures, the sourced hero image, explicit press placeholder labels, and layouts at 320px, 390px and the default 1280px desktop viewport. No horizontal overflow was observed. The demo remains isolated from real application submission. Live deployment verification is recorded in the hand-off.
