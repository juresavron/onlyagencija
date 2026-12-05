> Independent baseline audit, captured before implementation. Some recommendations were reconciled or disproved during browser verification. See [the integrated review](../../FULL_DESIGN_POLISH_REVIEW.md) for accepted changes and current limits. Full raw screenshot/JSON evidence is retained in the Cloud workspace under `/workspace/design-references/full-polish`.

# Public copy, localisation and trust audit

Read-only review of `codex/full-design-polish`, 5 December 2026. No application source, database, build or full test suite was changed or run. Recommendations follow the latest production photographic-collage direction in `AGENTS.md` and `docs/DESIGN_LANGUAGE.md`; they do not propose reverting to the older demo-only visual restrictions.

## Findings that should shape this polish

The offer is substantially more concrete than its global category language suggests: the published services describe planning documents, briefs, calendars, approval rules and workflows. Preserve that specificity. The biggest present-tense problem is that the public intake is closed while some process, FAQ and service-page copy still asks people to submit. The endpoint/page gate remains in place; this is a public expectation mismatch, not evidence that applications can be sent.

The 40 guides and 32 local service pages have useful topic distinctions and practical checklists. They do not need a bulk rewrite or extra paragraphs to satisfy an arbitrary word count. The worthwhile editorial changes are a handful of headings, misleading shared labels and leads that spend too much time disclaiming an outcome instead of explaining the task.

The production media strip is labelled as reporting about OnlyFans, with genuine linked articles. It is not labelled “as seen in”, and it should stay that way. The Portuguese attribution sentence needs repair. Photographic examples and the sample brief are disclosed as illustrative. The demo has additional fictional examples with explicit demo labels; these must remain isolated from production.

## Coverage and evidence

Reviewed the public global homepage renderer, eight native homepage catalogs, all eight visual catalogs, the 40-guide/32-service editorial structure and surfaced content, service/approach pages, navigation/footer labels, closed application page, application catalog architecture, privacy/terms copy, media source registry and demo disclosure language. Representative deeper article reads were used to validate the proposed editorial edits. This is a source and UX-language review, not a claim of independent professional translation certification in every language.

Focused HTTP reads of the local SSR server at port 3000 confirmed these are rendered public strings, rather than dormant source only:

- `/`: both “Applications are not open yet. Please check back soon.” and “Your application is saved for review.”
- `/services` and `/approach`: “Start application”.
- `/apply`: closed status, with no form rendered.
- `/markets/portugal`: the ambiguous publisher-disclosure sentence and “Envia uma candidatura…”.
- `/privacy?view=tab`: “Return to your original application tab”, including when the notice is opened from a marketing footer.

The seven non-English application catalogs contain no string values identical to the English base catalog. This does not establish perfect translation, but no blanket English fallback leak was found in that comparison.

### Editorial inventory

Counts below include lead, paragraph body, checklist/output/creator-role text and the execution boundary. They exclude titles, headings, metadata, global navigation and related-link labels. A lower number is not itself a defect; headings add meaningful reading content, and these languages have different word-segmentation characteristics.

| Market         | Guides | Guide body word range | Service pages | Service body word range |
| -------------- | -----: | --------------------: | ------------: | ----------------------: |
| Argentina      |      5 |               498–524 |             4 |                 255–260 |
| Spain          |      5 |               498–524 |             4 |                 255–260 |
| Ukraine        |      5 |               443–466 |             4 |                 262–270 |
| Romania        |      5 |               464–478 |             4 |                 289–299 |
| Portugal       |      5 |               483–502 |             4 |                 283–301 |
| Poland         |      5 |               424–433 |             4 |                 240–253 |
| Greece         |      5 |               436–464 |             4 |                 254–270 |
| United Kingdom |      5 |               455–479 |             4 |                 272–279 |

Keep the five guide IDs and four service IDs, current semantic H1s, local SEO topics and URL equivalence. There is no demonstrated benefit to rewriting all 72 documents.

## Ranked actionable findings

Severity here describes the priority of a copy correction, not a security or legal incident. “Observed” is visible in source/SSR. The possible effect on reader confidence or action is a UX inference; no conversion study was performed.

### 1. P1 — Closed applications and present-tense submission instructions coexist

**Observed:** `src/agency/locales/united-kingdom.ts:139–152` tells a visitor to “Use the application…” and answers “What happens after I apply?” with “Your application is saved for review.” Equivalent submission answers occur in the Portuguese, Polish and Greek catalogs. `argentina.ts:115` says “Enviá la solicitud…”; `portugal.ts:115` says “Envia uma candidatura…”. These values are rendered unconditionally by `LocalizedMarketPage.tsx:368–375` and `449–455` while its hero and `/apply` are closed-aware.

`ServicePages.tsx:194–203` and `ApproachPage.tsx:91–97` still use “Apply for agency support” / “Start application”. `content.ts:71` says “Send an application…”.

**Likely effect:** the site repeatedly offers an action that resolves to a closed-status page. The status page itself is truthful; the journey leading into it is inconsistent.

**Before → after, while closed:**

- “Start application” → “Application status”.
- “Apply for agency support” → “Explore the support available”.
- “Review your application before sending.” → “Explore the services and prepare the questions you want to discuss.”
- “What happens after I apply?” → “Are applications open?”
- “Your application is saved for review…” → “Applications are currently closed. You can explore the services and guides while considering the support you need.”
- Process step “Send an application…” → “Identify the work you want help with, your available time and your creative boundaries.”

Keep the process useful as preparation now. If describing a future intake flow, make the heading explicitly conditional rather than offering an unavailable action. Do not remove the production gate or invent a waiting list, email alert, opening date or review SLA.

### 2. P1 — “Soon” implies an opening timetable that has not been supplied

**Observed:** every visual catalog and every application catalog repeats a local equivalent of “Please check back soon.” Examples: `visual/copy.ts:70,138,206,270,334,402,467,531`; `locales/application-en.ts:3`. No opening date is established in the current release facts.

**Before → after:**

| Locale | Proposed core closed status                    |
| ------ | ---------------------------------------------- |
| es-AR  | Las solicitudes están cerradas por el momento. |
| es-ES  | Las solicitudes están cerradas por el momento. |
| uk-UA  | Приймання заявок наразі закрито.               |
| ro-RO  | Cererile nu sunt acceptate momentan.           |
| pt-PT  | As candidaturas estão encerradas de momento.   |
| pl-PL  | Obecnie nie przyjmujemy zgłoszeń.              |
| el-GR  | Προς το παρόν δεν δεχόμαστε αιτήσεις.          |
| en-GB  | Applications are currently closed.             |

On the status page, add the existing available action: “Explore the services and guides.” The compact hero note only needs the core status. Keep one consistent translated status policy across the visual, application and editorial catalogs. Do not change any business facts to make a nicer message possible.

### 3. P2 — Portuguese media attribution can reverse who endorses whom

**Observed:** `visual/copy.ts:352` says “Estas publicações não representam referências nem recomendações da Onlytop Agency.” The possessive can read as recommendations **by** Onlytop Agency, rather than explaining that the publications do not endorse the agency.

**Before → after:**

“Artigos externos sobre o OnlyFans e a economia dos criadores. Estas publicações não representam referências nem recomendações da Onlytop Agency.”

→ “Artigos sobre o OnlyFans e a economia dos criadores. Estas publicações não apresentam nem recomendam a Onlytop Agency.”

Retain the nearby disclosure and “OnlyFans nos meios de comunicação” heading. `visual/media.ts` contains genuine linked reporting about the platform; do not rename the strip “Destaques da agência”, “Na imprensa” or “As seen in”. The approved logo treatment is not itself a reason to remove the section.

### 4. P2 — Sample controls promise content that the selected view does not contain

**Observed:** `LocalizedMarketPage.tsx:41–46` uses generic array slices for the “Ideas & direction” and “Boundaries & approval” controls. UK sample data at `locales/united-kingdom.ts:87–102` is Objective / Deliverables / Approval. Thus the “Boundaries & approval” view shows Deliverables / Approval, with no boundary item. Portugal's first narrowed view is Objective / Creative boundary, despite being called “Ideias e direção”.

**Before → after proposal:** keep one complete, explicitly illustrative brief or use explicit semantic groups. If controls remain, the document heading and visible items must match: “Objective & outputs” must show the objective and outputs; “Boundaries & approval” must actually contain the boundary and approval rule. Do not relabel slices as three separate briefs or imply three delivered projects. Root/art direction should settle the shared sample shape before copy-only changes land.

The existing sample disclosure is honest but can be shorter: “An illustrative planning document, not client work, a case study or evidence of results. An actual brief depends on your agreed scope.” → “Illustrative brief, not client work or results. Your proposal defines the actual scope.” Preserve the disclosure beside the example.

### 5. P2 — Global category language overstates the immediately demonstrated offer

**Observed:** global eyebrow `LocalizedMarketPage.tsx:174` is “OnlyFans & creator management”; footer fallback `AgencyFrame.tsx:411` is “Creator management. Clear responsibilities. Your creative control.” The actual dedicated service pages repeatedly explain planning and separately agreed execution.

**Before → after:**

- Eyebrow “OnlyFans & creator management” → “OnlyFans agency · Planning support”.
- Lead “Brand direction, content planning and subscriber experience. Clear responsibilities, a practical plan, and you in control.” → “Brand direction, content plans and subscriber experience, with clear outputs and responsibilities.”
- Footer “Creator management. Clear responsibilities. Your creative control.” → “Planning support for creators. Your accounts, your decisions.”

Keep the approved global H1 “Your content. A business behind it.” and the native semantic H1s. The goal is to identify the actual category before the reader has to discover exclusions in a FAQ. Do not imply production, daily publishing or inbox execution is already included.

### 6. P2 — Long native hero leads compete with the action and repeat exclusions below

**Observed:** `locales/{market}.ts:32` contains a full production/editing/posting/inbox exclusion list in UA, RO, PL, GR and UK. Most repeat the same list in the service summary or first FAQ. The visual audit independently found mobile order H1 → collage/credits → lead → CTA, making this density especially costly before the first action. The layout order is owned by art direction; shorter leads complement that change.

Proposed concise leads below retain the planning offer. Keep the specific execution boundary **once in the service section and/or execution FAQ**, where readers evaluate scope. Preserve women/creator inclusion elsewhere in the hero/section text and current SEO H1s rather than deleting the audience definition throughout the page.

| Market         | Proposed lead                                                                                                                 |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Argentina      | Planificá tu marca, tus contenidos y la experiencia de tus suscriptores, con prioridades y responsabilidades claras.          |
| Spain          | Planifica tu marca, tus contenidos y la experiencia de tus suscriptores, con prioridades y responsabilidades claras.          |
| Ukraine        | Допомагаємо визначити напрям бренду, спланувати контент і взаємодію з підписниками, з чіткими завданнями та відповідальністю. |
| Romania        | Sprijin pentru planificarea brandului, conținutului și experienței abonaților, cu sarcini și responsabilități clare.          |
| Portugal       | Planeia a tua marca, os conteúdos e a experiência dos subscritores, com prioridades e responsabilidades claras.               |
| Poland         | Pomagamy zaplanować markę, treści, relacje z subskrybentami i pracę, z jasnymi priorytetami i podziałem odpowiedzialności.    |
| Greece         | Σχεδιασμός ταυτότητας, περιεχομένου και εμπειρίας συνδρομητών, με σαφείς προτεραιότητες και ευθύνες.                          |
| United Kingdom | Planning support for your brand, content, subscriber experience and workflows, with clear priorities and responsibilities.    |

These are editorial proposals for implementation review. They do not claim native staff, local execution, an office or guaranteed commercial performance.

### 7. P2 — Ukrainian switches between informal and formal address

**Observed:** `visual/copy.ts:198,200,207,214` uses “Твій”, “Ти”, “Твоя”, “Твоє”; guide preview descriptions at 235/241/247 use informal imperatives. Homepage `locales/ukraine.ts:27,33`, process steps and editorial/application catalogs use formal Ви/Ваші. The formal application message is currently placed beside informal visual copy.

**Before → after:**

- “Твій творчий простір” → “Ваш творчий простір”.
- “Ти погоджуєш рішення” → “Ви погоджуєте рішення”.
- “Твоя творчість. Чіткий напрям.” → “Ваша творчість. Чіткий напрям.”
- “Твоє погодження” → “Ваше погодження”.
- “Порівняй… / Уточни… / Визнач…” → “Порівняйте… / Уточніть… / Визначте…”.

Use the existing formal catalog voice consistently; do not switch the entire legal/application corpus to informal address as a side effect of visual polish.

### 8. P2 — Service pages say “In this guide” because one TOC label serves two document types

**Observed:** `editorial/EditorialPages.tsx:386–393` uses `editorial.labels.contents` on service pages. Six catalogs define it as “In this guide” or a direct local equivalent: `packs/{argentina,spain,portugal,poland,greece,united-kingdom}.ts:17`. These pages describe a service and its outputs rather than a guide.

**Before → after:** use a neutral label valid for both surfaces: English “On this page”; AR/ES “En esta página”; PT “Nesta página”; PL “Na tej stronie”; GR “Σε αυτή τη σελίδα”. UA “Зміст” and RO “Cuprins” already work for both. Alternatively add a service-specific label if preserving guide wording is important. Do not change H1s or document identities.

### 9. P2 — Output labels are hesitant or abstract where actual documents are already listed

**Observed:** `packs/united-kingdom.ts:25` says “Possible agreed outputs”, a stacked qualifier that is hard to parse. PT `:25` says “Possíveis entregáveis acordados”. RO “Rezultate de lucru propuse” and UA “Можливі результати роботи” can be read as business outcomes rather than the documents listed immediately below.

**Before → after:**

- UK “Possible agreed outputs” → “Outputs to agree”.
- PT “Possíveis entregáveis acordados” → “Materiais a definir na proposta”.
- RO “Rezultate de lucru propuse” → “Materiale de stabilit în propunere”.
- UA “Можливі результати роботи” → “Матеріали до погодження”.
- AR/ES “Qué ejecución hay que acordar” → “Tareas que requieren un acuerdo aparte”.

The scope condition is retained. The improvement is a clearer label for concrete materials, not a promise that every visitor receives every listed output.

### 10. P2 — The privacy new-tab instruction assumes every source page was an application

**Observed:** `AgencyFrame.tsx:355–356` opens the notice with `view=tab` from all marketing footers. `ApplicationPrivacy.tsx:69–76,117–119` then renders `application-en.ts:196` “Return to your original application tab” and `:216` “Close this tab to return to your original application.” From a homepage footer, there was no application tab.

**Before → after:**

- “Return to your original application tab” → “Return to the previous tab”.
- “Close this tab to return to your original application.” → “Close this tab to return to the page you were reading.”
- Help paragraph → “Close this tab to continue on the previous page. If you have an application draft, it remains in its original tab.”

Retain the validated real-navigation `returnTo` behavior. Do not create a replacement application, pretend to restore selected photos, or add a misleading Back button.

The notice correctly identifies the monitored privacy contact, retention and deletion route as unpublished at `application-en.ts:213–215`. Keep that fact, visible current status and closed gate. Do not invent an email, retention period, reviewer identity or new business commitment to make the prose feel finished.

### 11. P3 — Repeated abstract slogans consume headings that could aid scanning

**Observed:** homepage guide heading is “Good questions. Clearer decisions.” (`visual/copy.ts:550`, with equivalents in all eight catalogs). The FAQ supporting line and closing H2 both render the same `supportingHeadline` (`LocalizedMarketPage.tsx:446,468`). The closed note also appears verbatim in hero and closing.

**Before → after:**

- Guide section “Good questions. Clearer decisions.” → “Agency fees, agreements and account access”.
- FAQ supporting slogan → remove, or use one short factual orientation such as “Scope, fees and creative control.”
- Closed closing H2 “Your creativity. A clear direction.” → “Prepare the questions that matter”.
- Closing paragraph → “Read the guides on fees, agreements and account access. Applications are currently closed.”

A single brand slogan can remain. Repeating it across two adjacent sections offers little new information. Do not replace every heading with the same keyword phrase; the proposed heading names these particular guide topics.

### 12. P3 — Editorial leads and footer disclaimers repeat the same limitation

**Observed:** UK strategy service lead `packs/united-kingdom.ts:289` ends with “not a promised revenue result”, while its execution boundary `:321` again says “Recommendations do not guarantee income or audience growth.” Community lead `:370` and boundary `:403` repeat a similar outcome disclaimer. Every service page also renders `labels.editorialNote` at `EditorialPages.tsx:414`, often starting “These guides…”, despite being a service page. Examples of long multi-purpose leads occur in the AR/ES/PT fee guides.

**Before → after, selective examples:**

- UK strategy lead → “Brand and strategy planning starts with what you want to make, who you want to reach and your creative boundaries. Agree a clear subscription offer and practical priorities you can review.”
- UK operations lead `:411` → “Map briefs, approvals, files and delays, with an owner for each task. The result is a workflow you can review and use.”
- AR fee lead `packs/argentina.ts:95` → “Antes de comparar honorarios, pedí el trabajo incluido, la base de cálculo, los plazos de pago y los gastos adicionales.”
- ES equivalent → “Antes de comparar honorarios, pide el trabajo incluido, la base de cálculo, los plazos de pago y los gastos adicionales.”
- PT fee lead → “Compara os honorários com o trabalho incluído, a base de cálculo, os prazos e as despesas adicionais. Pede que cada ponto fique explicado na proposta.”

Keep the service-specific execution boundary and accurate terms/results disclosure. On service pages use a suitable short scope note, or avoid rendering the guide-specific advice disclaimer there. This is about placing useful limits where they answer a question, not removing truthful caveats throughout the site.

### 13. P3 — A small set of native phrases is needlessly literal or gives the wrong actor

These are targeted, demonstrable edits rather than a request to retranslate whole languages:

| Source                   | Before                                    | Proposed after                                 | Reason                                                                                                                    |
| ------------------------ | ----------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `packs/argentina.ts:279` | Elegí qué decisiones querés acompañar     | Elegí dónde necesitás apoyo                    | The creator chooses where to receive support; they are not accompanying a decision. Preserves voseo.                      |
| `packs/spain.ts:279`     | Elige qué decisiones quieres acompañar    | Elige dónde necesitas apoyo                    | Same semantic issue; preserves tú.                                                                                        |
| `packs/romania.ts:42`    | începe cu munca de organizat              | definește mai întâi ce ai nevoie să organizezi | Clearer idiom and action.                                                                                                 |
| `packs/romania.ts:105`   | Verifică plățile și modul de reconciliere | Verifică plățile și calculele                  | Avoids unexplained accounting jargon in a beginner-facing checklist. Keep the body explanation of checking calculations.  |
| `visual/copy.ts:397`     | Pomysły z kierunkiem                      | Pomysły z jasnym planem                        | More natural meaning for a planning label.                                                                                |
| `visual/copy.ts:268`     | Înscrieri                                 | Cereri                                         | Matches the application/legal vocabulary and avoids implying enrolment. Use “Starea cererilor” for the full status label. |

Greek uses both “agency” and “πρακτορείο”; both are intelligible. Consistency is an optional style pass, not evidence that the whole Greek pack is wrong. Existing Portuguese “tu”, European terms such as “ficheiros” and “subscritores”, and AR/ES verb distinctions should remain.

### 14. P3 — Caption and demo headings can carry the disclosure more efficiently

**Observed:** the shared workspace photograph has caption “Illustrative photography, not a client portrait.” (`visual/copy.ts:577`, rendered below `/agency/photos/creative-workspace.webp` by `LocalizedMarketPage.tsx:75–92`). It is a workspace, not a portrait. Proposed: “Illustrative workspace photograph.” Keep the credits link.

The collage currently carries both a not-clients/team caption and named sources (`CreatorCollage.tsx:122–140`); preserve the meaning and attribution if making it more compact. Do not relabel stock subjects as staff or clients.

The isolated demo already labels all fabricated testimonial cards “Sample testimonial”, adjacent copy says they are not real, team roles are illustrative and the founder statement is a draft. These are not undisclosed production claims. Nevertheless, `demo/DemoSite.tsx:261` “Featured at” → “Press layout preview”, and `:295` “Creator reviews” → “Sample creator reviews” would make a cropped section safer and faster to interpret. Keep the global demo notice, sample labels and memory-only application behavior.

## Recommended concise global copy set

These proposed strings stay within the verified planning offer and closed status. They are not new claims about execution, staffing, rates or results.

- **Category:** OnlyFans agency · Planning support
- **H1:** Your content. A business behind it. _(retain approved H1)_
- **Lead:** Brand direction, content plans and subscriber experience, with clear outputs and responsibilities.
- **Hero actions while closed:** Explore services / Read the guides
- **Status:** Applications are currently closed.
- **Services heading:** Planning support, with clear outputs
- **Strategy preview:** Clarify your subscription offer, tone and priorities. **Outputs:** positioning brief; profile messaging review.
- **Content preview:** Turn ideas into briefs and a workable calendar. **Outputs:** content brief; draft publishing calendar.
- **Subscriber experience preview:** Plan how people discover your work and what they can expect. **Outputs:** discovery themes; communication principles.
- **Workflow preview:** Map tasks, approvals and handover. **Outputs:** responsibility map; approval checklist.
- **Sample heading:** See how a planning brief works
- **Sample disclosure:** Illustrative brief, not client work or results. Your proposal defines the actual scope.
- **Process heading:** Agree the work before it begins
- **Preparation steps while closed:** Identify your priorities / Review tasks and responsibilities / Agree the written scope before work
- **Scope sentence:** Production, editing, posting and inbox coverage require a separately agreed scope.
- **Guide heading:** Agency fees, agreements and account access
- **FAQ heading:** Scope, fees and creative control
- **Closing heading:** Prepare the questions that matter
- **Closing body:** Read the guides on fees, agreements and account access. Applications are currently closed.
- **Closing action:** Explore the guides

“Output” examples remain proposed scope items, not an unconditional package. Fees remain unpublished and are agreed before work. Ownership and final approval remain with the creator. Do not strengthen those into an unsupported technical claim that the agency will never request any access.

## What to preserve, and what is deliberately not being solved with copy

Preserve the real photograph sources and adjacent illustrative disclosure; the genuine OnlyFans media URLs and explicit non-endorsement context; labelled sample briefs; creator ownership and approval language; the difference between planning and execution; all 8 country voices and semantic page topics; and the closed intake gate. No production page reviewed supplied fabricated client statistics, earnings rates, rankings, named client stories or invented professional author credentials.

Legal/operator launch facts are already deferred. The current notice says the monitored privacy contact, retention terms, deletion route and reviewer information have not been published. Those remain missing business facts, not an invitation to manufacture a polished policy. A neutral current-status introduction can help orient readers, but it does not resolve those facts or authorise opening applications.

Do not extend this polish into fictional case studies, earned-media claims, office/native-staff claims, opening timelines, local-law assertions, review guarantees, revenue promises or made-up pricing. No new AI images or copied directory-profile content is needed.

## Suggested implementation split and verification

1. Fix closed-state consistency first: homepage process/FAQ, shared content instructions, service/approach CTAs, all status catalogs. Keep application gate unchanged.
2. Repair PT media attribution and UA voice. Use clear, neutral service TOC labels and output labels.
3. Shorten the hero leads and remove repeated slogans. Resolve sample semantics with the component owner before relabelling controls.
4. Apply the few demonstrated editorial phrase/lead edits, keeping existing H1s, article IDs, related links and substantive bodies.
5. Make privacy new-tab wording source-neutral and retain real return context. Keep current unpublished-facts notice.
6. Finish optional caption/demo-heading cleanup.

Focused review should check a global home, each native hero/status/FAQ, a native service and guide per affected label pattern, `/services`, `/approach`, `/apply`, and privacy opened from both a footer and an actual application-context URL. Confirm no submit form appears publicly and the exact same closed policy is expressed throughout. Native review should check the proposed short strings in context rather than forcing identical character counts across languages. This audit ran only focused SSR reads and catalog inspection; implementation owners should run their assigned checks after changes are frozen.
