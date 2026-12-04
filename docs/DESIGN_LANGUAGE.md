# Onlytop Agency — Onlyworld design structure

Use Onlyworld's actual components and styles as the foundation, while giving the homepage an agency-specific photographic layout inspired by the supplied recordings. The user approved the clean foundation but asked for more agency character. The earlier custom editorial design is superseded. `/workspace/onlyworld` is the reference checkout; the shared components and `src/styles.css` in this application retain that source system.

## Use the source components

- `Section` and `SectionHeader` from `src/components/Section.tsx` provide the original centered headings, fading dividers, `max-w-7xl` containers, and section spacing.
- `PageHeader` supplies the original centered country/directory page title and breadcrumbs.
- `FormField` and the original `.input`, `.select`, `.textarea`, `.field-label`, and `.field-error` classes supply the application form.
- The homepage follows the user-selected photographic reference: a generous split hero with a large real creator portrait on the right, two-line talent/focus headline on the left, clear actions, and a market-chip strip beneath. Keep the creator imagery prominent rather than substituting a small generic workspace image.
- Services follow the selected reference: four image-led cards across desktop, two at tablet widths and one on narrow phones. Keep clear service titles, practical output copy and visible links. The same licensed portrait may appear in the hero and relevant service card, as in the reference.
- The application panel follows `components/home/HomeCta.tsx`; FAQs follow the original `routes/faq.tsx` native details/summary treatment.
- `src/agency/AgencyFrame.tsx` adapts `SiteHeader` and `SiteFooter` with agency-specific English copy and links. The sticky header and accessible mobile menu are retained; footer content is compact and /apply has a quiet task-focused shell. The wrapper supplies English context and avoids directory data queries.

## Styling rules

Keep self-hosted Space Grotesk and Inter, standard widths, responsive grids, rounded cards, pill buttons, focus states and motion tokens. The user's latest correction keeps the original Onlyworld blue as the primary color for actions, branding and highlights. Pink must be visible in section labels and rules, service-card numbers/arrows, photo trim, navigation underlines and the application-panel border. Keep surfaces white or their original neutral/blue tint. Primary buttons use the exact wordmark blue, #00AFF0, with white labels and icons, matching Onlyworld. Use white buttons with blue labels on solid blue CTA surfaces. Keep readable blue headline emphasis. A soft pink hero tint follows the selected screenshot; readable darker pink supplies label text and stronger pink supplies decorative details. Apply the agency accents inside `.onlyworld-agency`, keeping the underlying Onlyworld stylesheet and legacy pages intact. Do not introduce a second type scale. Reuse `.display`, `.h1`, `.h2`, `.h3`, `.lead`, `.copy`, `.caption`, `.eyebrow`, `.microlabel`, `.card-base`, `.card-hover`, `.btn`, `.chip`, and `.rule-fade`.

`src/agency/onlyworld.css` holds the scoped agency palette and accessibility corrections: white labels and icons on blue buttons, deeper blue text on light surfaces, lighter blue text in dark mode, visible focus rings, and 44px controls. Pink has separate decorative tokens and a readable text variant. Redeclare related semantic tokens together so soft backgrounds and hover states follow the primary blue. Page CSS may fix layout and anchor offsets; it must not become another visual system.

The rejected ivory/cobalt Studio Standard, serif accents, tilted imagery, photo collage, oversized asymmetric hero and dark editorial panels must not return to agency pages. Old files such as `src/design-system/tokens.css`, `components.tsx`, and `showcase.css` are inactive legacy experiments. `/design-language` now demonstrates the actual Onlyworld classes and shared components.

## Content and markets

Keep the agency's services, process, FAQs and application workflow. Support exactly Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece and the United Kingdom through `src/agency/markets.ts`; Germany is excluded. Do not fabricate clients, creator profiles, testimonials, earnings or results.

No AI-generated imagery. The homepage uses real illustrative photographs with provenance in `PHOTO_CREDITS.md`; retain notices and do not imply pictured people are clients or staff. The references contribute split imagery, service clarity and creator-focused storytelling, not their logos, people, testimonials or performance claims.

## Functionality

The homepage is `/`, agency market pages are `/markets/$market`, and the eight-market directory starts at `/directory`. Country directories are `/directory/$market`. Empty directories remain honest until actual profiles are published.

Applications continue to save through `POST /api/applications` on the Cloud development machine. Email is deferred. Production needs a durable application store before public launch; see `DEVELOPMENT.md`. Styling changes must preserve validation, country prefill, error messages, consent, reference numbers and private storage behavior.

## Agency information architecture

Use only the two agency recordings (TDM and Creators Inc) for inspiration; the user explicitly withdrew the restaurant reference. TDM contributes service clarity, partnership responsibilities and an application journey. Creators Inc contributes creator imagery, editorial section rhythm and visual service presentation. Keep those ideas within the existing fonts, palette, controls and responsive foundations.

The latest user correction restores the photographic homepage composition shown in the selected screenshot. The audit guides clear service outputs, responsibilities, essential FAQs and a closing application CTA, while preserving the large portrait, image-led service cards, generous spacing and market strip of that design. The application has two screens: Your application and Review & send. Optional profile/photo details stay inside the first screen; draft reconciliation and a minimal receipt support continuity. Service, country and directory context carry into an editable brief. Services, approach, market hub and country pages follow the same compact structure. The homepage has no embedded wizard or support planner.

## Visual acceptance reference

The user selected the earlier [photographic homepage composition](design/homepage-reference.png). This archived reference shows the previous name and pink palette; use its composition and creator focus with the current Onlytop Agency name and blue-primary/pink-detail palette. UX improvements must not replace the chosen design language with a generic text-first layout. The application remains a dedicated two-screen flow.
