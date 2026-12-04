# Onlytop Agency — local agency SEO and localization plan

Read-only source inventory and editorial plan, 4 December 2026. No SEO, application, database, deployment or DNS changes were made for this plan. Country deployment is being handled separately; this document does not establish that a domain is live.

## Scope and objective

Build creator-facing **agency** sites in the local language for Argentina, Spain, Ukraine, Romania, Portugal, Poland and Greece. Keep the United Kingdom in the eight-market content model, with no invented UK domain. Germany and Arabic are outside the final scope.

The objective is qualified enquiries from women and other creators looking for an OnlyFans agency. A number-one position is a target, not a result or guarantee. The phrases below are editorial hypotheses; no keyword volumes, competition assessment or live SERP research are claimed.

Use Onlyworld's host-aware localization and SEO architecture. Author the agency content separately. Its fan-facing directory pages, creator profiles, “best/free/new” keywords, subscription prices, rankings and profile schemas do not belong on these agency sites.

## What Onlyworld already provides

Paths in this table are relative to `/workspace/onlyworld`.

| Area | Observed architecture | Reuse for the agency |
| --- | --- | --- |
| Country/domain config | `src/tenants/types.ts:27` defines origin, brand, live state, HTML language, hreflang, OG/Intl locales and route slugs. `src/tenants/index.ts:59–94` resolves exact apex/www hosts and rejects unknown production hosts. | An agency-only host/locale registry. Do not fall back to another country or add directory/database fields the agency does not need. |
| Translations | `src/i18n/index.ts:1–97` uses typed message keys, lazy catalogs and SSR/client preloading. `src/hooks/useTenant.ts` supplies locale-aware translation helpers. | An agency catalog covering navigation, services, CTA, form labels, validation, status, accessibility labels, privacy, terms and SEO. Render the same language on the server and during hydration. |
| Long-form content | `src/tenants/content/index.ts` loads tenant-specific content packs separately from UI strings; editorial update dates are explicit. | Native agency homepage copy, service explanations, sample-brief labels and FAQs. Translate the approved offer, not Onlyworld's directory prose. |
| Local URLs | `src/tenants/index.ts:107–131` maps internal/public paths; `src/router.tsx:12–51` rewrites both directions while preserving query/hash. | A smaller agency route map for services, service details, approach, application, privacy and terms. Review slugs before publishing. Onlyworld's ASCII/transliteration rule is a project convention, not a search-engine requirement. |
| Canonical and metadata | `src/lib/seo.ts:16–17,189–224` builds origin-aware canonical, title, description, OG URL/text and Twitter text. | One self-canonical URL per actual local page. Local titles, descriptions, OG locale and agency share images. Remove tracking/prefill queries from canonical URLs. |
| Language alternates | `src/lib/seo.ts:44–140` uses explicit route equivalence, reciprocal/self-included sets and live-state filtering. Its current clusters cover only same-language siblings. | Keep that discipline, but build a **new agency equivalence map**. Equivalent translated agency pages can be cross-language alternates; the directory's same-language-only membership is not a general rule. |
| Structured data | `src/lib/seo.ts:142–153,233–295` safely serializes JSON-LD and builds website, organization and breadcrumb nodes. | Safe serializer, `WebSite`, accurate `Organization`, `Service` and breadcrumbs. One agency operator does not establish seven local companies or offices. Do not copy creator `Person`, directory `SearchAction`, subscription `Offer`, review scores or rankings. |
| Sitemap | `src/lib/sitemap.server.ts` combines localized static routes with directory/database content; `src/routes/sitemap[.]xml.tsx` resolves the host and handles failures. | A small agency URL registry and host-local XML sitemap. No creator queries, categories, empty directories or invented city pages. `lastmod` reflects real substantive edits, not the current clock. |
| Robots/index controls | `src/routes/robots[.]txt.tsx` generates a per-host sitemap URL. `src/server.ts` handles pre-live state, canonical redirects and preview-host noindex. | Explicit release state, preview protection, correct host-local robots and sitemap. Do not block a URL in robots while expecting a crawler to read its noindex. Named AI crawler rules are a policy choice, not a ranking advantage. |
| Readiness checks | `src/tenants/launch-readiness.ts:41–130` checks unique domains/slugs, origin/brand consistency, locale fields and registered content. | Equivalent agency checks plus rendered-language, metadata, alternate and sitemap checks. Do not inherit directory creator-count gates. |

Existing reusable language assets: Spain Spanish, European Portuguese, Polish, Greek and English. **Argentina-specific Spanish, Ukrainian and Romanian tenant/catalog/content packs are absent.** Mexican Spanish is not an Argentine catalog. The current font assets cover Latin/Greek/Balkan characters, not Cyrillic; test Ukrainian with a suitable self-hosted Cyrillic face or a deliberate system fallback. Greek headings already fall back from Space Grotesk to Inter.

## Agency-specific gaps found in the current repository

These observations refer to `/workspace/onlyagencija` at inventory time; the deployment agent is changing host routing concurrently.

- `src/agency/AgencyFrame.tsx:347` forces `EnglishUIContext=true`; most agency copy is hardcoded English in agency components and `content.ts`. Removing the flag alone will not create translations and could expose inherited directory strings. Add an agency locale context/catalog.
- `src/routes/__root.tsx:259` emits `noindex, nofollow` for agency pages; `:475–478` sets their HTML language to `en`. The agency branch does not use Onlyworld's localized metadata/schema helpers.
- The country canonical currently points to the host root (`src/routes/__root.tsx:269–274`). That suits a country homepage, but a future local service page needs its own path, not a root canonical.
- `src/agency/hosts.ts:35–55` maps each country `/` to its market page. `:60–103` redirects service, application and legal routes to the central agency origin with market context. That is deployment routing, not a complete native-language journey. If central routes remain, they must honor the selected market's language; otherwise local visitors land in English after the first click.
- `src/routes/robots[.]txt.tsx` and `src/routes/sitemap[.]xml.tsx` still resolve inherited directory tenants. New agency hosts need dedicated branches/registries rather than another tenant's sitemap or a 404.
- `Market.directoryDomain` in `src/agency/markets.ts` now supplies the proposed local **agency** host mapping. Its directory-oriented name/comment should be corrected when the deployment work settles. Do not create a second conflicting domain list.

## Country, language and search intent

Use regional BCP 47 tags consistently: `es-AR`, `es-ES`, `uk-UA`, `ro-RO`, `pt-PT`, `pl-PL`, `el-GR`, `en-GB`. Ukrainian language is **uk**, country is **UA**; British English is **en-GB**, not en-UK. OG locale uses underscores, for example `uk_UA`.

The domains below are the owner's configured mapping, not a claim of verified deployment.

| Market / locale / domain | Native creator-side keyword hypotheses | Proposed H1 |
| --- | --- | --- |
| Argentina · es-AR · `onlytopargentina.eu` | agencia de OnlyFans en Argentina; agencia para creadores de OnlyFans; asesoría para creadores de OnlyFans | Agencia para creadores de OnlyFans en Argentina |
| Spain · es-ES · `onlytopspain.eu` | agencia de OnlyFans en España; agencia para creadores de OnlyFans; asesoramiento para creadores de OnlyFans | Agencia para creadores de OnlyFans en España |
| Ukraine · uk-UA · `onlytopukraine.eu` | агенція OnlyFans в Україні; агентство для авторів OnlyFans; планування контенту OnlyFans | Агенція для авторів OnlyFans в Україні |
| Romania · ro-RO · `onlytopromania.eu` | agenție OnlyFans România; agenție pentru creatori OnlyFans; consultanță pentru creatori OnlyFans | Agenție pentru creatori OnlyFans din România |
| Portugal · pt-PT · `onlytopportugal.eu` | agência OnlyFans Portugal; agência para criadores de OnlyFans; consultoria para criadores OnlyFans | Agência para criadores de OnlyFans em Portugal |
| Poland · pl-PL · `onlytoppoland.eu` | agencja OnlyFans Polska; agencja dla twórców OnlyFans; planowanie treści na OnlyFans | Agencja dla twórców OnlyFans w Polsce |
| Greece · el-GR · `onlytopgreece.eu` | agency OnlyFans Ελλάδα; πρακτορείο OnlyFans Ελλάδα; υποστήριξη δημιουργών OnlyFans | Agency για δημιουργούς OnlyFans στην Ελλάδα |
| UK · en-GB · **domain unset** | OnlyFans agency UK; agency for OnlyFans creators; OnlyFans content planning | An OnlyFans agency for creators in the UK |

An agency query can imply hands-on management. The lead directly below each H1 must qualify the real offer: brand direction, content planning, subscriber experience and workflows. Production, editing, posting and inbox coverage are included only when confirmed in the scope. Do not advertise a service merely because a keyword has commercial intent.

Use feminine-inclusive language naturally in the introduction, without turning every heading into a long gender pair: for example `creadoras y creadores`, `авторок і авторів`, `creatoare și creatori`, `twórczynie i twórcy`. Do not describe the service as exclusively for women unless that is an actual eligibility policy. Avoid fan/profile queries, “best girls/models”, job-recruitment terms and income promises; they target a different need.

## Native page outlines

Keep the audited six-section structure: clear category → specific service outputs → labeled sample brief → ownership/process → essential FAQ → application CTA. Each market gets the same real offer with native wording, not invented local success stories or cosmetic keyword repetition.

| Market | Local heading sequence for services / sample / responsibilities / application |
| --- | --- |
| Argentina | **Qué podemos ayudarte a planificar** → **Un ejemplo de brief y calendario de contenido** → **Tu cuenta, tus límites y un alcance por escrito** → **Contanos qué ayuda necesitás** |
| Spain | **Qué incluye el trabajo de planificación** → **Un ejemplo de brief y calendario** → **Responsabilidades, acceso y honorarios** → **Cuéntanos qué apoyo necesitas** |
| Ukraine | **Що входить у планування** → **Приклад контент-плану та брифу** → **Ваші межі, доступ до акаунта й умови співпраці** → **Розкажіть, з чим потрібна допомога** |
| Romania | **Ce include planificarea** → **Un exemplu de brief și calendar de conținut** → **Responsabilități, acces la cont și onorarii** → **Spune-ne ce ajutor cauți** |
| Portugal | **O que inclui o apoio de planeamento** → **Um exemplo de briefing e calendário de conteúdos** → **Responsabilidades, acessos e condições** → **Conta-nos de que apoio precisas** |
| Poland | **Co obejmuje wsparcie w planowaniu** → **Przykładowy brief i plan treści** → **Zakres pracy, dostęp do konta i opłaty** → **Powiedz, jakiego wsparcia potrzebujesz** |
| Greece | **Τι περιλαμβάνει ο σχεδιασμός** → **Ένα παράδειγμα brief και πλάνου περιεχομένου** → **Ρόλοι, πρόσβαση και όροι συνεργασίας** → **Πες μας τι υποστήριξη χρειάζεσαι** |
| UK | **What the planning work includes** → **An example brief and content plan** → **Account ownership, responsibilities and fees** → **Apply for agency support** |

Language review points: consistent Argentine **voseo**, Spain **tú**; European Portuguese **planeamento / subscrição / contacto**; Ukrainian throughout, with no Russian substitution. Greek should test the loanword **agency** against **πρακτορείο** with current SERPs and a Greek reviewer; the latter can suggest talent representation. These drafts need native review, especially category choice, formal/informal address and URL slugs.

Essential localized FAQs answer: What work is included? Who owns accounts and approves content? How are fees agreed? What happens after applying? They must reflect the real process. Localize the full application, errors, review, privacy/draft explanation and confirmation, not only titles and H1s.

## URL, metadata and entity decisions after deployment

1. **Start with one useful native country homepage per host.** It must explain the agency, outputs, sample, responsibilities, application and contact/privacy facts. Do not generate city, category or profile pages to fill a sitemap. Add service pages only when each has substantive translated content beyond a country-name swap.
2. **Choose the local journey before freezing URLs.** Preferred: local service/legal pages and a native application, backed by the same components. A centralized application can work if market context determines its complete language and review/confirmation flow. Do not redirect every local content route to an English Worker and call the site fully localized.
3. **Use host-local canonicals.** HTTPS apex plus the reviewed localized path; normalize www/trailing slash once. Each translated country page remains self-canonical. Application/prefill/query states and demos do not become indexable landing pages. Unknown production hosts and nonexistent paths must not silently become another market homepage.
4. **Create agency metadata from locale config.** Title pattern: `[native agency + country phrase] | Onlytop Agency`; a short natural description naming planning outputs and an application next step. Actual rendered title/description length and clipping matter more than padding every title to a fixed character count. Never add “#1”, “best”, “leading”, fabricated dates or guaranteed income.
5. **Map real equivalents for hreflang.** Published/indexable home ↔ translated home; service ↔ corresponding translated service. Include reciprocal links and self. Do not link all pages to foreign homepages. Omit an unpublished locale, a redirect or noindexed URL. UK stays absent until it has a real destination. An `x-default` chooser is optional; do not invent one. Translations across languages can belong to the same set.
6. **Model one real operator.** Owner supplied the operator name **Onlytop Agency**. Separate country websites may have their own `WebSite` IDs, but do not imply separate local organizations, addresses or offices. Use a coherent shared Organization identity and factual Service/area-served information. Add contact, social profiles, people, offers, reviews and results only when verified. The current sample brief is illustrative, not a case study.
7. **Publish agency robots/sitemaps.** Each domain lists only its actual canonical indexable URLs. Keep preview/demo/admin/private endpoints out of the index; robots is not access control. Directory DB availability must not determine an agency sitemap. Optional `llms.txt` can be a later truthful index, not a ranking strategy.

## Facts and assets still needed

Known: public brand/operator name is Onlytop Agency; final eight markets; the seven owner-provided domains; planning-service areas; illustrative brief; no published client results.

Still to supply: monitored contact/privacy route; retention/deletion policy; actual reviewers and follow-up process; real execution capabilities and coverage; fee/commission model; supported communication languages; real operator/team identity and approved photos; genuine case studies/reviews with permission; any actual local presence. Translating a page does not establish local staff, an office, native-speaking service delivery or a track record. Do not fill these gaps in visible copy or JSON-LD.

## Delivery order and acceptance

1. **Finish and verify deployment first**, as instructed. No SEO source edits from this inventory. Confirm host ownership/routing, HTTPS, one-hop canonical redirects and correct country root. Keep preview/index shields deliberate while native content is unfinished.
2. Build the agency-only locale/config/message layer, including new es-AR/uk/ro content and Cyrillic font coverage. Translate one country journey end to end, then apply the same tested pattern to the remaining markets.
3. Review the native intent/wording against local search results and an actual native reviewer. Prioritize a correct, useful page over creating many URLs. Author a small number of useful guides only when they answer real creator questions and add substance.
4. Verify raw SSR HTML per host: locale, native copy, title, description, canonical, OG, schema, robots/header directives, sitemap, alternates, error/404 behavior and no inherited directory identity. Check mobile, keyboard, diacritics/Cyrillic and application language/context. Do not remove noindex merely because a domain resolves.
5. When content/indexing is ready, submit each verified domain sitemap through Search Console and inspect the canonical URL. Measure nonbrand creator-intent impressions, clicks, CTR, search position and qualified applications by market. Treat ranking improvement as observed over time; neither deployment nor schema establishes a number-one result.

This plan reuses Onlyworld's engineering discipline while keeping the agency offer, language, identities and evidence accurate.
