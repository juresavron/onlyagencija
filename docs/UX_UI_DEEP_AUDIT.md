# Onlyagencija — deep UX, UI and redesign audit

> Visual implementation follows the selected [photographic reference](design/homepage-reference.png), with current Onlytop Agency branding and blue-primary/pink-detail colors. Apply this audit’s usability findings within that structure. The proposed text-led homepage composition below is historical guidance, superseded by the user’s visual correction.

4 December 2026 · Expert review and redesign specification

## The diagnosis

The site has functioning components but a weak agency proposition and a repetitive visual story. It asks a creator to trust a management relationship without showing enough of the people, work, operating model or commercial boundaries behind it. The interface then spreads a small amount of information over a long sequence of cards, selectors, responsibility rows, markets, FAQs and another form.

The earlier audit over-weighted technical correctness. Passing builds, contrast checks and ordinary viewport checks established a functional baseline. They did not establish desirability, credibility, comprehension or conversion quality. This review found visible craft defects and state-loss interactions that those checks missed.

The highest-leverage redesign is a clearer agency story with tangible evidence and a shorter route to a stable application. Keep the original blue, small pink details, existing typography and real photography. Change the hierarchy, content, composition and state model together.

This document is a synthesis of five fresh specialist reviews, an additional image-credibility review and lead review. The live application and source were inspected read-only. Application responses were mocked where needed; no live application or database write was made during this audit. No application source was changed in this review.

## What is established, and what remains a hypothesis

**Observed:** page structure, exact copy, screenshot composition, source behavior, laboratory element measurements and reproduced navigation failures. **Expert judgment:** the hierarchy, art direction and information design recommendations. **Hypothesis:** their effect on creator confidence and completion. No creator interviews, conversion analytics, heatmaps or production Core Web Vitals were available. No uplift percentage or invented quality score is claimed.

Measurements vary slightly with touch emulation, fonts and form state. Read them as reproducible snapshots, not universal device constants.

| Observation | Evidence and interpretation |
| --- | --- |
| Desktop homepage: about 6,715px at 1440px width | Repeated section grammar continues well beyond the initial photographs. Length alone is not a failure; the later sections add limited new evidence. |
| Phone homepage: about 10,600px at 390×844 | Approximately 12.6 viewport-heights. Four image cards, a planner and long responsibilities precede the final application. |
| Mobile services section: about 2,500px | Four tall, similar cards occupy roughly three phone screens before the working relationship is explained. |
| All-selected planner: about 1,474px | Its action sits roughly 795px after the last selection control in the measured mobile state. |
| Dedicated application first input: y≈598 at 390px; y≈657 at 320px | On a 320×568 screen, the applicant can initially see no input. This is avoidable marketing overhead after choosing Apply. |
| Process numbers: about 12–13px wide and 56px tall | “01”, “02”, “03” visibly split into two lines because the flex item shrinks and inherits arbitrary wrapping. |
| Header Apply during an application | Reproduced reset to step 1 with selected-photo count falling from one to zero. |
| Planner → application → browser Back | Reproduced selected service count falling from four to zero while the native stage select could still display its previous value. |

Sources: [art metrics](/workspace/design-references/deep-audit/art-live-1440.json), [mobile follow-up](/workspace/design-references/deep-audit/mobile-followup.json), [conversion journey](/workspace/design-references/deep-audit/conversion-journey-observations.json), [application edge cases](/workspace/design-references/deep-audit/application-evidence/edges-report.json).

## Decisions that should govern the redesign

1. **Make agency applications the primary journey.** Keep all eight markets, but treat the empty creator directory as a separate, secondary product. Its existence should not dictate the agency homepage.
2. **Make the offer concrete before expanding the page.** Establish the category, actual execution scope, creator responsibilities, engagement model and next step. Copy cannot invent those business decisions.
3. **Use people and artifacts with a purpose.** Show an authorized real operator/working scene when available, and demonstrate the work with a clearly labelled sample scope or brief. A large unrelated portrait cannot supply organizational credibility.
4. **Give each section a different job.** A compact offer overview, a visual working example, concise commitments and a closing invitation need different compositions and emphasis.
5. **Protect application continuity.** Navigation, review edits, privacy reading, refresh, draft recovery and receipts are one experience. Design them as one state model.
6. **Keep the blue/pink balance.** Original blue identifies actions and selected states; pink adds a restrained detail. A color change cannot resolve the current offer and evidence gaps.

## Prioritized findings

Priority reflects design consequence and dependency, not a numerical audit score. P0 is a public-launch prerequisite; P1 changes the core experience; P2 is substantial craft or usability work.

| ID | Priority | Finding and evidence | Required change and acceptance criterion |
| --- | --- | --- | --- |
| 01 | P0 | The privacy page explicitly says operator contact and retention terms still need publication. The application asks for contact details and optional photos. [Privacy source](/workspace/onlyagencija/src/agency/ApplicationPrivacy.tsx:91) | Obtain verified operator, contact, reviewer/access and retention facts before public intake. A creator must be able to identify who receives the application and how to ask a data question before submitting. Preserve a clear preview state until then. |
| 02 | P1 | “Your talent. Our full focus.” establishes a mood but does not explain the service category or execution. OnlyFans is mentioned inside a closed FAQ. [Homepage](/workspace/onlyagencija/src/agency/AgencyHome.tsx:69) | Put the confirmed category in the first screen, then state actual support and the application outcome. In a proposed five-second test, target creators should independently identify the offer and intended audience. |
| 03 | P1 | “Content & production” and “Audience & community” imply execution while detail copy mostly describes planning, direction and guidelines. [Service content](/workspace/onlyagencija/src/agency/content.ts:24) | Approve a responsibility/deliverable matrix. Every service must distinguish planning, execution, creator input, cadence and exclusions. Do not promise editing, posting, inbox handling or shoots until confirmed. |
| 04 | P1 | Real stock imagery is unrelated across scenes; the large ring-light portrait repeats in the content card. Community is illustrated by a solo model. No real operator is identified. [Current page](/workspace/design-references/results/ux-audit/home-light-desktop.png) | Create one coordinated documentary image set or use one restrained illustrative photo alongside useful work artifacts. Each image must have a defined narrative role and suitable rights. No stock subject should be implied to be a client or staff member. |
| 05 | P1 | Directory has peer navigation prominence, and market heroes send visitors toward eight empty directories. [Navigation](/workspace/onlyagencija/src/agency/AgencyFrame.tsx:23), [market actions](/workspace/onlyagencija/src/agency/MarketPages.tsx:102) | Separate creator acquisition from discovery. Put “Creator directory — coming soon” in a secondary destination until real profiles exist. A creator should reach service fit and Apply without entering an empty listing flow. Preserve all eight market routes. |
| 06 | P1 | The page repeats bordered cards, thin rules, uppercase eyebrows, balanced headings and generic reassurance. After the first service images, the site becomes a long text interface. | Replace repetition with three deliberate compositions: concise service rows, image/artifact-plus-copy, and a compact action section. Each major section must add a different decision, proof or action. Review the whole page at thumbnail scale as well as individual components. |
| 07 | P1 | Header Apply is still an active link to `/apply` while already inside the application; clicking it discards in-memory photos and restarts the flow. [Reproduction](/workspace/design-references/deep-audit/mobile-followup.json) | Use an application-specific header. “Your application” should retain the current screen; leaving should protect selected files with a clear choice. Pass: no file, text, intent or step loss through any application self-link. |
| 08 | P1 | Privacy opens safely in a new tab, but its “Back to your application” action creates a blank application in that tab. The original form remains elsewhere. [Evidence](/workspace/design-references/deep-audit/application-evidence/edges-report.json) | Prefer an accessible in-flow privacy summary/panel, with the full notice available separately. If a separate tab remains, say “Close this tab to return” rather than presenting false continuity. Test from review with three selected photos. |
| 09 | P1 | Saved receipt/reference disappears after reload. Written drafts restore at step 1, and query-specific draft contexts can make the same applicant’s work appear missing. | Persist minimal receipt metadata after confirmed success; restore the active written enquiry with an explicit continue/start-new decision when context changes. Consent stays separate and photos remain memory-only unless a separately designed private-upload mechanism exists. Pass refresh, back/forward, direct Apply and country/service entry tests. |
| 10 | P1 | Process numerals visibly wrap each digit onto a new line on both desktop and mobile. [Art evidence](/workspace/design-references/deep-audit/art-direction.md) | Give the number a nonshrinking width and no wrapping. Scope arbitrary word breaking to long user content, URLs and filenames. Add visual checks for actual component content, beyond document overflow. |
| 11 | P2 | Mobile spends about 2,500px on four near-identical service cards. Each card repeats an image, number, arrow, category, paragraph and another arrow/link. | Use compact service rows or a 2×2 desktop layout with a deliberate image-to-output relationship. On phone, use a small crop or artifact thumbnail, one specific output sentence and one link. All four services should be scannable without a three-screen gallery. |
| 12 | P2 | The support selector asks visitors to design a plan before they understand the relationship. Its recap repeats service descriptions and eventually leads to the same application. | Remove it from the main homepage spine. Carry a short optional support choice into the application or services overview. Keep selections visible beside the action and maintain them through browser Back. Validate whether a selector earns its complexity. |
| 13 | P2 | The responsibilities section becomes four verbose paired columns on mobile, followed by another process explanation. [Homepage](/workspace/onlyagencija/src/agency/AgencyHome.tsx:195) | Present three concise, verified commitments next to a real working image or sample workflow. Keep the full responsibility matrix on the approach/service page. A quick scan should answer ownership, approval and agreed access. |
| 14 | P2 | Fees are discussed through “should” and “any commission” language, without defining the actual model. [FAQ](/workspace/onlyagencija/src/agency/content.ts:112) | State the real fee basis and proposal process once approved. If pricing is not fixed, give useful boundaries rather than defending their absence. No invented price, commission, cancellation term or minimum commitment. |
| 15 | P2 | A large final FAQ is followed by a full embedded application, creating a long second ending and two versions of the application shell. | Keep four concise decision-oriented FAQs and one clear closing invitation. Make `/apply` the full workflow. Preserve old `#apply` links through a compact action/redirect rather than duplicating the wizard in marketing. |
| 16 | P2 | The dedicated application repeats the marketing header, breadcrumbs, eyebrow, headline, lead and step chrome before inputs. | Use a task-focused shell with a compact purpose, enquiry context and a visible first field on the tested short-phone viewport. Explain what submission means near the task, with supporting detail nearby rather than a second marketing introduction. |
| 17 | P2 | An entirely optional work stage makes profile, message and photos appear like an admission requirement. The message lacks an explicit optional label. | Recommend two screens for the present schema: Your application, then Review & send. Keep work samples progressively disclosed and clearly optional. A third stage needs a meaningful qualification decision to justify it. Treat this as a testable redesign hypothesis. |
| 18 | P2 | A blank photo area consumes roughly 281px; with one photo it grows to roughly 525px in the observed phone state. Review shows filenames/count rather than a useful final image inspection. | Explain why photos help before showing the picker; collapse the optional block initially. Use small previews with an inspect action, full filename access and easy removal. Review should show the chosen images without turning into a long gallery. |
| 19 | P2 | Review edits re-route through completed stages; Clear draft removes text and files immediately; step transitions land at inconsistent scroll positions. [Mobile report](/workspace/design-references/deep-audit/mobile-interaction.md) | Give edit actions a direct return to review, protect destructive clearing with undo/confirmation, and align each step heading beneath the header. Check keyboard focus and the visible viewport together. |
| 20 | P2 | Directory listing intent is only carried in an editable message, while the shell still says generic creator/agency application. [Intent helper](/workspace/onlyagencija/src/agency/support-plan.ts:44) | Show intent explicitly in the title/summary and store it as structured context in a future implementation. Listing and agency requests must describe distinct outcomes without inventing listing fees or admission criteria. |
| 21 | P2 | Markets appear in hero chips, large cards and duplicate footer groups. Language labels may imply support capabilities that are not established. | Keep one compact market summary and the form selector. Retain all eight routes/configuration. State supported working languages only after confirmation; flags alone do not localize a service. |
| 22 | P2 | The success headline “Your next chapter starts here” overstates a saved request, while the actual review/follow-up expectation remains vague. | Use “Application received” with a persistent reference and a truthful next step. Publish a response channel/time only when operationally supported. Never imply automatic acceptance or an email that is not sent. |

These are not 22 isolated styling tickets. Findings 01–06 define whether the agency story is convincing. Findings 07–10 protect continuity and visible craft. The remaining items simplify how that story becomes an application.

## Recommended homepage: six sections with different jobs

The visual direction is a bright, grounded creator-management studio. The personality comes from clear editorial decisions, coordinated real imagery, tangible working artifacts and respectful language. Keep the original blue and a small pink accent. Retain the current font families and accessible controls.

The following is a proposed composition. Its exact height is a design constraint to validate, not a promise of conversion improvement. A useful starting budget is roughly 4,500–6,000px on a phone, with cuts justified by information value. Do not shrink text or hide essential terms to meet that budget.

### 1. Category, offer and one action

Use a compact header: Services, How we work, Markets, Apply. A logo already goes home; FAQ can be a lower-page section. Keep directory access in the secondary/footer structure with its real status. Use an application-specific header on `/apply`.

The hero establishes the confirmed category before its emotional line. One proposed safe copy direction is:

> **Creator management for paid-content businesses.**
>
> Explore support with your content plan, audience experience and day-to-day operations. Agree the responsibilities, access and fees before you decide.
>
> **Apply for agency support** · See the services

If the primary offer is confirmed as OnlyFans management, name it explicitly in the headline or first line. Do not substitute “full service”, a growth guarantee or a nonexistent team. Use one purposeful authorized image; a real working scene or operator portrait is preferable when supplied. Until then, a restrained illustrative image should not dominate the offer.

The first screen should answer: what is this, who is it for, what can I do here, and what happens after that action? Keep one primary and one secondary action. Remove the plus icon from an application action; use a simple forward cue where useful.

### 2. Four services as a concise operating offer

Design one compact 2×2 desktop block and four short phone rows. Give each service a task and an output, rather than a portrait and a broad department name. For example, “Content planning — themes, shoot briefs and a publishing calendar” is more decision-useful than “Make more of your ideas.” Execution must be owner-approved.

Each detail page follows the same practical order: who needs this, what is included, a real or explicitly illustrative deliverable, your responsibilities, what must be agreed, and a context-preserving application action. Keep the longer information there instead of repeating it in several homepage sections.

### 3. Show the work

Introduce one useful visual artifact: a labelled sample brief, scope document, content-calendar excerpt or approval workflow. This can be created honestly before testimonials exist. Label it “Illustrative example” and avoid client logos, invented performance data or implied operational capacity.

The sample should teach the visitor something: how a creator’s boundary becomes an approval rule, how responsibilities are divided, or what a content brief contains. It must remain readable on mobile and have a useful text equivalent. A generic dashboard illustration with fabricated charts would repeat the current evidence gap.

### 4. Explain the working relationship

Pair a coordinated real image/artifact with three short verified commitments: creator ownership, agreed approvals/access, and a written scope. Follow with a compact process: request review, discuss fit, agree scope. Put detailed conditions on How we work.

Use a factual real-person introduction when the owner supplies the identity, role, responsibilities and approved photograph. A small truthful introduction is stronger than an invented large-team story. The current stock photo licence/provenance does not establish client or staff association; image suitability for this context needs confirmation.

### 5. Compact availability and essential questions

Keep Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece and the United Kingdom in one compact market module. Use a short hub/list or disclosure, not eight promotional cards plus another repeated country navigation. Avoid implying local-language service, offices or availability that have not been established.

Answer the four questions that affect an application: who the support fits, who does the work, how scope/fees are agreed, and what happens after submission. Secondary details can live on How we work. The directory remains a clearly separate coming-soon destination until it offers real discovery value.

### 6. End with a focused invitation

Use a compact closing section explaining the request and linking to the dedicated application. The footer has a concise agency statement, useful navigation, operator/contact details once verified, and privacy/terms. Avoid a full wizard, another long sales paragraph and repeated eight-country lists at the end of the marketing page.

## Visual system and art-direction specification

| Element | Proposed rule | Review criterion |
| --- | --- | --- |
| Color | Original `#00AFF0` remains the primary action/selection blue. Use the existing darker readable blue for small text; retain pink as a small rule, annotation or image detail. White and neutral surfaces stay dominant. | Blue always has the same interaction role. Pink has a deliberate secondary role across the page, rather than arbitrary fragments. Contrast is checked independently. |
| Typography | Keep Space Grotesk and Inter. Start with desktop H1 56–64px, phone 36–40px, H2 28–36px desktop / 26–30px phone, body 16–18px. Adjust to the existing system and final copy, not a separate type family. | Category and main promise remain legible at a glance; a phone hero does not become four lines of slogan plus another long introduction. |
| Reading width | Body prose around 45–65 characters on wide screens; shorter functional copy in service rows. | Readers can distinguish headings, useful explanations and secondary notes without everything looking equally quiet. |
| Layout | Use one content grid and three section compositions. Cards are for grouped offers or inputs; statements, process and trust do not all need bordered containers. | Thumbnail review shows an intentional narrative rhythm and distinct section roles. |
| Spacing | Use the established spacing scale. Start around 72–96px major desktop section padding and 40–64px phone padding; tighten related items. | Spacing expresses grouping and importance. It does not merely repeat a large section gap after every block. |
| Photos | Plan one coordinated set: operator/workspace, planning/review, production context and detail. Use authorized real images with consistent light/crop. Keep one dominant photograph per viewport. | Each image explains who/what/where; it is not an unrelated model assigned to a service label. Hero imagery is not reused as a large repeated card. |
| Detail | Restrained pink annotations and a consistent radius/stroke family. Avoid decorative hearts, arbitrary blobs, competing serif accents, revenue counters and fake social proof. | Personality comes from the actual story and image choice. Every decorative addition can be removed without hiding a missing proposition. |
| Interaction | Responsive hover/pressed/focus states, native controls, reduced motion and immediate selected feedback. Keep the action close to the decision. | Touch, keyboard and pointer users see the same hierarchy; motion never carries information by itself. |
| Craft | Nonshrinking process numbers, accurate wrapping, aligned baselines, proportional icons and deliberate image crops. | Inspect real copy, long labels and all states. Document-level overflow alone cannot approve a component. |

The TDM recording demonstrates a recognizable category and service scope. The Creators Inc recording demonstrates a sustained people-and-work narrative, varied image scale and content rhythm. Their logos, creator relationships, commercial claims and performance figures cannot be transferred. Their dark panels, collage and type treatments are not a mandate to restore the user-rejected styles.

## Proposed application: two screens, one stable enquiry

Three steps were an earlier implementation choice, not a user requirement. For the present schema, only name, email, market and final consent are required. The wholly optional work step makes two screens the stronger hypothesis: **Your application → Review & send**. Keep the existing review capability and the user-requested photo upload.

Screen one starts with the enquiry context: agency support or directory consideration, chosen country, and any selected service. Show a short truthful explanation of who reviews the request and what follows. Then present name/creator name, email and a precisely defined market selector. Ask one clear optional question about the support needed; do not make a new creator write an essay. Keep a profile URL optional. Put portfolio photos behind “Add portfolio photos — optional,” with the purpose, privacy context and limits adjacent to the picker.

Screen two shows the actual information, selected photo thumbnails with inspection/removal/edit access, and consent beside a readable privacy summary. Edits return directly to review. Reading privacy must preserve the active enquiry and its in-memory files. The main action says **Send application**. After confirmed persistence, say **Application received**, show a stable reference and the verified next step. Offer copy/download of the reference; preserve safe receipt metadata across reload.

If a later qualification branch genuinely changes eligibility or next steps, a third stage may earn its place. Do not add questions about income, identity documents, age documents or other sensitive material merely to fill a wizard. Market meaning, portfolio purpose and review criteria must be business decisions.

### State model that must be designed explicitly

| State/event | Required experience |
| --- | --- |
| Empty or prefilled entry | Show the reason for arrival and editable selections before asking the visitor to repeat them. |
| Another link targets an existing draft | Offer Continue this draft or Start a new enquiry. Explain how the new market/service will be used; never silently overwrite authored text or appear to forget it. |
| Browser Back / header self-action | Preserve selection, current screen and visible state. Prevent the current Apply action from reloading the same task. |
| Optional photos | Label optionality, show why they help, reject unsupported files clearly, keep existing accepted files after an invalid addition, and allow inspection/removal. Explain memory-only limits once. |
| Leaving with selected files | Give a clear leave/stay decision or another specifically designed private draft-upload approach. Text restoration must not be presented as complete photo restoration. |
| Field validation | Explain the exact correction, focus the field, and bring it below the header. Keep written values and photos. |
| Review edits | Return to the review context after an edit; avoid replaying completed screens unnecessarily. |
| Clearing | Make deletion explicit and recoverable through undo/confirmation. It must not be an easy accidental loss next to routine actions. |
| Sending | Lock duplicate submission, show a truthful pending state and retain values on failure. Avoid claiming cancellation guarantees the backend cannot provide. |
| Ambiguous completion | Reconcile safely; do not show acceptance without a confirmed save or delete photos that may belong to a saved record. Keep the existing server reconciliation boundary. |
| Confirmed success / refresh | Keep the reference available and distinguish received-for-review from accepted. Do not imply an email notification that is not implemented. |

## Real content and assets needed from the owner

The redesign can establish composition, navigation, samples and interaction quality now. It cannot manufacture the business behind the interface.

| Needed fact/asset | What it enables | Safe interim treatment |
| --- | --- | --- |
| Operator identity, jurisdiction and working contact | Credible footer, privacy and application responsibility | Identify the preview limitation; do not invent a person or mailbox. |
| Actual review owner, channel and supported response expectation | Useful application reassurance and receipt | Say only that a request is saved for review. Do not fabricate a response SLA. |
| Responsibility/delivery matrix | Precise service labels, outputs and exclusions | Draft a scope template marked illustrative. |
| Fee basis, commitment and termination model | Honest fit assessment | Explain that a written proposal precedes commitment, if confirmed. Do not invent rates. |
| Authorized operator/work photographs and bios | A credible human agency story | Use restrained clearly illustrative imagery and useful work examples. |
| Supported working languages and country availability | Accurate eight-market pages | Preserve country eligibility without implying offices or language staffing. |
| Photo purpose, access and retention/deletion rules | A trustworthy upload request | Keep it optional and avoid public intake until the responsible details are resolved. |
| Relationship between directory listing and management | Distinct application intents | Keep discovery secondary and explicitly coming soon. |

Pink should not stand in for understanding women creators. Test respectful language, creative control, privacy clarity and business expectations with the intended audience. Do not infer universal preferences from a color choice.

## Implementation sequence

| Sequence | Work | Exit condition |
| --- | --- | --- |
| 1 — Resolve the offer | Confirm primary audience/offer, delivery matrix, operator/contact, review and fee facts. Approve sitemap and six-section narrative. | Stakeholders can explain the same offer and application outcome; publication dependencies are named. |
| 2 — Prove the visual direction | Produce one desktop hero + first service block, one phone sequence and the work-example section. Use approved real assets or clearly labelled asset frames. | The page has a coherent visual story beyond the initial hero; compare it with the supplied references for rhythm and specificity. |
| 3 — Design the application states | Specify entry context, two-screen flow, editing, privacy, photos, draft conflicts, errors and receipt. | Every transition has a defined state outcome; reproduced losses no longer occur in the prototype. |
| 4 — Build a vertical slice | Implement homepage → one service → application → receipt, preserving private storage and existing accessible primitives. | Real intended tasks work, and the slice is reviewed visually on an actual phone before repeating it across routes. |
| 5 — Extend and evaluate | Apply approved patterns to remaining services/markets, separate directory intent and run realistic creator sessions. | Evidence supports the hierarchy and labels; failures become concrete revisions rather than another theme change. |

These are work packages, not time estimates. Scope, owner assets and review availability determine scheduling.

## How to judge the next version

Recruit a small initial group of intended creators across experience levels and relevant markets. Five to eight sessions can reveal directional comprehension/usability issues; they do not prove a conversion uplift or represent all eight countries. Use participants in the languages the service actually supports.

Give realistic tasks: explain the offer after a short first view; decide whether the agency handles a specific task; find who retains account control; determine the fee process; begin an application with a selected country/service; add/remove a photo; read privacy and return; edit from review; recover after refresh; keep a receipt; identify whether a directory listing is a separate request. Observe behavior and ask participants to explain their understanding, rather than leading them toward the desired answer.

Agree provisional targets before testing: most participants identify the same category and action; no participant confuses received with accepted; critical navigation causes zero unannounced text/photo loss; all can find operator/privacy facts before submission; nobody interprets optional photos as mandatory. Revise labels and prototypes when those targets fail. The sample is diagnostic, so report counts and observations rather than statistical claims.

Run technical quality checks alongside these sessions: keyboard/focus, touch and text enlargement; visual regression of real components and states; private upload validation and persistence; production mobile performance. Use LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 as target budgets to measure on a production-like build. They were not measured in this expert audit. Preserve the existing no-false-receipt, private-storage, consent and reduced-motion behavior.

## Deliverables and specialist evidence

- [Interactive proposed screen blueprint](/workspace/design-references/deep-audit/blueprint.html) — a design schematic, not a deployed replacement.
- [Art direction: 12 findings, image/type/spacing specifications](/workspace/design-references/deep-audit/art-direction.md).
- [Conversion and architecture: 10 findings, sitemap and homepage narrative](/workspace/design-references/deep-audit/conversion-ia.md).
- [Application UX: 12 findings, state model and two-step recommendation](/workspace/design-references/deep-audit/application-ux.md).
- [Copy and trust: 12 findings, exact copy drafts and owner-fact checklist](/workspace/design-references/deep-audit/copy-trust.md).
- [Mobile and interaction: 10 findings with reproduced failures](/workspace/design-references/deep-audit/mobile-interaction.md).

The previous audit remains a record of functional fixes. This report supersedes its use as an assessment of design quality. The next design should be approved on clarity, credibility, visual coherence and realistic creator tasks, with technical checks supporting those judgments.
