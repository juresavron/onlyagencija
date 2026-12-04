# Onlytop Agency — credibility and experience review

4 December 2026. Scope: the deployed site, its source, and the user's request for a complete demonstration of a more credible agency presentation. The concept is isolated at `/demo`; the interactive enquiry preview is `/demo/apply`.

## The design problem

The existing page is technically functional but asks for a management relationship without identifying the operator, the people doing the work, evidence of completed work, client feedback, or a usable contact route. Its repeated generic statements cannot supply that evidence. The current public application also invites personal details before failing because its private runtime credential is missing.

Changing colors or increasing a portrait does not resolve these questions. The demo gives each section a distinct decision to support: understand the offer, inspect the work, assess the relationship, see responsibility boundaries, and preview the enquiry.

## Implemented concept

| Area | Finding | Demonstration |
| --- | --- | --- |
| First impression | Generic aspirations precede a concrete offer | Explicit creator-management category, a concise headline, an understandable scope and one main action |
| Brand consistency | Multiple accent shades and inconsistent button labels | Exact #00AFF0 accent, white-on-blue buttons, inverse buttons on blue surfaces, self-hosted source typography |
| Services | Department labels require visitors to infer the output | Keyboard-operable service tabs with visible deliverables, a sample output and scope expectations |
| Social proof | No approved agency reviews are available | Three visibly illustrative review cards, fictional profile labels, and no fabricated ratings or revenue figures |
| Work evidence | No documented client result has been supplied | A labelled illustrative case study showing the starting point, work and output without an earnings claim |
| Working relationship | Ownership and access are abstract | Specific commitments around accounts, approvals, permissions, written fees and scope |
| People | No verified team profiles have been supplied | A team-role presentation and draft founder statement, clearly identified as illustrative |
| Objections | Questions appear far from relevant decisions | Focused answers about control, fees, results, platforms and next steps |
| Enquiry | A live-looking form leads to a storage error | A separate two-screen demo: details, editable review, and a truthful preview confirmation |
| Data handling | A demo could accidentally collect real leads | In-memory state only; no fetch, storage API, submission endpoint, fake receipt or follow-up claim |
| Navigation | A long page can lose its main action | Sticky navigation, section anchors, mobile disclosure, keyboard service navigation and a compact task header |
| Mobile | Large image/card sequences can delay decisions | Stacked sections, short copy, wrapping layouts, touch targets and a dedicated mobile enquiry layout |

## Evidence boundary

The user explicitly requested a demo rather than supplied reviews. Reviews, the case study, the founder statement and team roles are sample presentation content. They are labelled both locally and in the page banner. No real person is named as a client or employee, and stock portraits remain illustrative. No review schema, aggregate rating, growth graph, earnings amount, fabricated press logo or client-count claim is added.

The four service areas and eight markets come from the existing configuration. The demo does not represent that every market has local staff or language coverage.

## PR #2 comparison

PR #2, `Restore agreed photographic design and pink accents`, restores a large portrait hero, the “Your talent. Our full focus.” headline, market chips and four image-led service cards. It also restores pink details and a darker teal headline token. It is a visual restoration and does not add the review, team, case-study or enquiry-demo content above. The concept deliberately lives on separate routes so it can be compared without changing that PR or the current homepage.

## Required before real public intake

1. A verified legal operator, public contact route and named accountable person.
2. Actual team biographies and approved portraits, if the team is presented.
3. Client feedback with permission to publish, including any permitted attribution.
4. Documented case-study scope, dates and results, with evidence for every number.
5. Confirmed services, fees/commission, access and exit terms.
6. Privacy contact, retention and deletion-request information.
7. The private Worker credential and a successful, cleaned-up end-to-end application/photo test.

This is a design and usability review, not a measured conversion study. No conversion uplift is claimed.

## Follow-up: evidence and photography

See `TRUST_COMPONENT_AUDIT.md` for the prioritised follow-up review. The case-study placeholder is now an interactive illustrative work sample. A Featured at layout uses explicit publication-logo placeholders, not actual media endorsements. A sourced fashion portrait replaces the demo hero. Commercial boundaries use concise expandable disclosures. None of these changes establishes real reviews, staff or coverage.
