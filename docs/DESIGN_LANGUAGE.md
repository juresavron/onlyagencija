# Onlytop Agency — Onlyworld design structure

## Production visual direction — 5 December 2026

The user now explicitly requests the full visual design in production, including the photo/phone collage and magazine marks. This supersedes the older demo-only visual restrictions below. `LocalizedMarketPage.tsx` is the shared global/country experience, `visual/copy.ts` owns eight native visual catalogs, and `visual/CreatorCollage.tsx` supplies the licensed decorative composition. Preserve each native H1, metadata and editorial routes. Country headings retain script-complete Space Grotesk/Inter; only the global English hero uses condensed Anton.

The production flow is visual offer → linked public media coverage of OnlyFans → actual planning services → interactive illustrative brief views → process/working principles → local guide previews → FAQs → blue closing panel. Magazine provenance is in `PRESS_SOURCES.md`. Do not copy fictional testimonials, founder quotes or team identities from the illustrative demo. Reuse those layouts for truthful responsibilities and service details. Applications remain closed, with clear native status and useful services/guides paths; don't invent contact details or open storage-backed intake.

Use Onlyworld's actual components and styles as the foundation, while giving the homepage an agency-specific photographic layout inspired by the supplied recordings. The user approved the clean foundation but asked for more agency character. The earlier custom editorial design is superseded. `/workspace/onlyworld` is the reference checkout; the shared components and `src/styles.css` in this application retain that source system.

## Use the source components

- `Section` and `SectionHeader` from `src/components/Section.tsx` provide the original centered headings, fading dividers, `max-w-7xl` containers, and section spacing.
- `PageHeader` supplies the original centered country/directory page title and breadcrumbs.
- `FormField` and the original `.input`, `.select`, `.textarea`, `.field-label`, and `.field-error` classes supply the application form.
- The homepage hero adapts the source type scale and actions into a clean split layout with one real editorial photograph. Keep the application action prominent and avoid layered collage or decorative claims.
- Services use compact output-led rows and the source bordered surfaces and type scale. One clearly labeled illustrative scope sample makes the work concrete. Avoid repeating large stock-photo cards.
- The application panel follows `components/home/HomeCta.tsx`; FAQs follow the original `routes/faq.tsx` native details/summary treatment.
- `src/agency/AgencyFrame.tsx` adapts `SiteHeader` and `SiteFooter` with agency-specific English copy and links. The sticky header and accessible mobile menu are retained; footer content is compact and /apply has a quiet task-focused shell. The wrapper supplies English context and avoids directory data queries.

## Styling rules

Keep self-hosted Space Grotesk and Inter, standard widths, responsive grids, rounded cards, pill buttons, focus states and motion tokens. The current brand color is the exact Onlytop wordmark blue, **#00AFF0**. Use this same token for actions, highlights, rules, borders and tinted surfaces. The earlier dark teal heading/label substitution and pink decorations are superseded. Primary buttons use white labels and icons on #00AFF0; buttons on the blue closing panel use the inverse white background with blue labels. Small copy stays neutral ink for contrast; the hero uses a blue underline beneath ink lettering. Keep surfaces white or pale blue. Apply agency accents inside `.onlyworld-agency`, keeping the underlying Onlyworld stylesheet and legacy pages intact. Reuse `.display`, `.h1`, `.h2`, `.h3`, `.lead`, `.copy`, `.caption`, `.eyebrow`, `.microlabel`, `.card-base`, `.card-hover`, `.btn`, `.chip`, and `.rule-fade`.

Local agency pages keep the same six-section system and use their own native catalogs, including navigation, application, privacy and terms. Ukrainian uses Inter for Cyrillic headings where Space Grotesk has no glyphs. Inter Cyrillic/Cyrillic-extended variable WOFF2 subsets were obtained from the official Google Fonts Inter stylesheet on 4 December 2026; the unmodified files are self-hosted under `public/fonts`, with the upstream SIL Open Font License in `public/fonts/Inter-OFL.txt`. Their source is `https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap` and license source `https://raw.githubusercontent.com/google/fonts/main/ofl/inter/OFL.txt`.

`src/agency/onlyworld.css` holds the single brand-blue token, white labels and icons on blue buttons, matching Onlyworld, neutral small text, visible focus rings and 44px controls. Legacy accent-token names resolve to that same blue or neutral ink. Soft backgrounds and hover states follow the primary blue. The homepage pairs a concise three-line headline with a balanced creative portrait, a slim service strip, compact service cards and a blue closing panel. Keep its illustrative photography disclosure and avoid the generic laptop hero.

The rejected ivory/cobalt Studio Standard, serif accents, tilted imagery, photo collage, oversized asymmetric hero and dark editorial panels must not return to agency pages. Old files such as `src/design-system/tokens.css`, `components.tsx`, and `showcase.css` are inactive legacy experiments. `/design-language` now demonstrates the actual Onlyworld classes and shared components.

## Content and markets

Keep the agency's services, process, FAQs and application workflow. Support exactly Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece and the United Kingdom through `src/agency/markets.ts`; Germany is excluded. Do not fabricate clients, creator profiles, testimonials, earnings or results.

No AI-generated imagery. The homepage uses real illustrative photographs with provenance in `PHOTO_CREDITS.md`; retain notices and do not imply pictured people are clients or staff. The references contribute split imagery, service clarity and creator-focused storytelling, not their logos, people, testimonials or performance claims.

## Functionality

The homepage is `/`, agency market pages are `/markets/$market`, and the eight-market directory starts at `/directory`. Country directories are `/directory/$market`. Empty directories remain honest until actual profiles are published.

Applications continue to save through `POST /api/applications` on the Cloud development machine. Email is deferred. Production needs a durable application store before public launch; see `DEVELOPMENT.md`. Styling changes must preserve validation, country prefill, error messages, consent, reference numbers and private storage behavior.

## Agency information architecture

Use only the two agency recordings (TDM and Creators Inc) for inspiration; the user explicitly withdrew the restaurant reference. TDM contributes service clarity, partnership responsibilities and an application journey. Creators Inc contributes creator imagery, editorial section rhythm and visual service presentation. Keep those ideas within the existing fonts, palette, controls and responsive foundations.

The approved audit is implemented as six homepage sections: offer, concrete services, illustrative scope, responsibilities/process, markets/essential FAQs, and a closing application CTA. The application has two screens: Your application and Review & send. Optional profile/photo details stay inside the first screen; draft reconciliation and a minimal receipt support continuity. Service, country and directory context carry into an editable brief. Services, approach, market hub and country pages follow the same compact structure. The homepage has no embedded wizard or support planner.

## Demo hero reference update — 4 December 2026

The latest Creators Inc recording (11:57:21(1)) explicitly requests its hero composition: a bold condensed uppercase headline, a brush underline and a phone surrounded by angled creator imagery. Apply that composition only to `/demo`. Use locally hosted Anton with its SIL Open Font License, the existing sourced stock photographs, exact Onlytop blue and existing pill actions. The phone is a decorative creative concept, not a real social profile; it has no follower counts, verification badge, analytics graph or earnings claims. The surrounding callouts describe planning and creator approval. Keep the visible stock/no-client caption and source credits.

Anton is supplied by the official Google Fonts CSS endpoint (`https://fonts.googleapis.com/css2?family=Anton&display=swap`), source TTF `https://fonts.gstatic.com/s/anton/v27/1Ptgg87LROyAm0K0.ttf`, converted without design changes to locally hosted WOFF2. Copyright and SIL OFL are retained at `/fonts/Anton-OFL.txt` from `https://raw.githubusercontent.com/google/fonts/main/ofl/anton/OFL.txt`. The font is preloaded only on the demo route.

Hero validation: production build and scoped lint passed; browser checks confirmed the font and all images loaded, with no page or headline overflow at 320px, 390px, 768px and 1280px. The hero remains decorative and has no simulated analytics or interactive social controls.

## Responsive and enquiry refinement

The hero scales within its column rather than continuing to grow with the viewport once the 80rem container is capped. Gutters and section gaps scale fluidly. Small-phone headers use a compact Apply label and retain the wordmark on one line; the main actions stay together. Miniature collage callouts are omitted below 480px.

The demo enquiry is one focused card: name and email are required; a public profile link and goals are optional. There is no market selector or service checklist. Supported market context survives demo-page/enquiry/back links, country-domain entry or a recognised source page. A global entry stays unclassified. Review preserves details and editing returns keyboard focus to the heading. No enquiry is sent or saved. Checkbox fill, ticks and selected controls use the exact blue/white combination.

Shared demo tokens now govern body/label/supporting typography, section titles, gutters, grid gaps, card padding/radius and control height. Primary controls and fields use 48px height; input text is 16px. See `RESPONSIVE_REVIEW.md` for measured checks and enquiry context behavior.
