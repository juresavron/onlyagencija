# Onlytop Agency design language

## Current production contract — 6 December 2026

The full photographic/phone-collage design is approved for the global and native country agency homepages. `LocalizedMarketPage.tsx` owns their shared composition, `visual/copy.ts` owns the native visual catalogs, and `visual/CreatorCollage.tsx` supplies the licensed decorative collage. This supersedes older demo-only collage restrictions, the single-portrait/six-section layout, and the rejected ivory/cobalt or pink variations.

The hero keeps the exact SEO H1 text, with blue emphasis and deliberate English line breaks. The main English page opens directly with the headline and a concise lead. The application button is the primary action, and Services is a quieter text link. A single blue plane anchors the collage, with one full-height phone portrait and three supporting photo frames. Finite 320ms entrances and small pointer-hover responses add depth. Reduced-motion users receive the complete static composition. Do not introduce continuous floating, autoplay, fake interface metrics or unrelated decorative symbols.

Use the existing Onlyworld typography, controls, semantic tokens, cards and motion as the foundation. The source checkout is `/workspace/onlyworld`; do not change legacy tenant styling to polish agency pages. Keep the public brand **Onlytop Agency**, with internal repository/storage identifiers remaining `onlyagencija`.

The requested next release follows visual offer → agency-wide company figures → actual planning services → illustrative brief views → working process and responsibilities → native guides and linked public reporting about OnlyFans → FAQs → a blue closing panel. The latest stats reference approves an oversized two-column numerical overview. The user explicitly requires white numbers and plus signs on the existing blue; keep labels, heading and attribution white, with simple rules and generous space. This figure color pair shares the documented 2.50:1 brand contrast constraint. Reduce repetitive nested card framing around work samples, principles and reading cards. Preserve native H1s, metadata, routes and market context. See [PRODUCTION_VISUAL_RELEASE.md](PRODUCTION_VISUAL_RELEASE.md) for the earlier visual release and [PRESS_SOURCES.md](PRESS_SOURCES.md) for the media provenance. Public reporting must not imply Onlytop coverage or endorsement.

## Color and semantic ownership

`src/agency/onlyworld.css` owns the agency semantic colors and their shared class aliases inside `.onlyworld-agency`. The exact brand blue is **#00AFF0**. Keep primary actions blue with white labels and icons, as explicitly requested. Use blue for highlights, rules and selected states; use readable neutral ink for small explanatory copy. There are no pink decorations, alternate teal text accents or secondary brand palettes. Historical variable names such as `--agency-pink` are compatibility aliases to the same blue, not permission to reintroduce pink.

White/pale-blue production homepages must bind both their semantic values and the `--color-*` aliases used by shared heading, wordmark and copy classes. An inherited OS dark theme must not turn text white on a locally white surface. Informational pages may retain the source theme behavior; keep native controls and all legacy tenant theme rules intact.

The user explicitly requires white text on brand-blue panels. The closing panel and the complete figures section use white headings, labels, supporting copy and source notes. Inverse buttons remain white with blue labels. Keep the exact brand blue; do not restore dark text on a brand-blue background. The isolated demo has its own clearly labelled concept treatment.

The requested exact-blue/white primary pair is a known brand constraint; it is not evidence of full contrast compliance. Do not silently substitute another blue, switch primary labels to dark text, or claim an accessibility certification. Continue to verify contextual readability, focus and control sizing.

## Type and reading roles

All fonts are self-hosted. Keep the roles distinct rather than forcing every heading or paragraph to one size:

- **Anton:** condensed uppercase hero on the global English production homepage and the approved illustrative demo. Do not apply it to native-script country headings, service pages or long-form reading.
- **Space Grotesk with Inter fallback:** shared page and section headings, using the existing `.display`, `.h1`, `.h2`, `.h3` and wordmark foundations.
- **Inter:** body copy, controls and labels; Ukrainian/Cyrillic and Greek headings use the script-complete Inter stack where appropriate.
- **Reading copy:** use a focused prose measure and readable body sizing for native guides and detailed service/approach explanations. Keep compact metadata, captions and controls subordinate. Native contents links retain at least 44px hit areas and may form two columns when the reading width allows.

Inter Latin, extended Latin, Greek and Cyrillic subsets remain local. The Cyrillic variable files came from the official Google Fonts Inter stylesheet on 4 December 2026; its SIL OFL is retained at `/fonts/Inter-OFL.txt`. The source is `https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap` and the upstream license is `https://raw.githubusercontent.com/google/fonts/main/ofl/inter/OFL.txt`.

Anton came from the official Google Fonts CSS endpoint `https://fonts.googleapis.com/css2?family=Anton&display=swap`, source TTF `https://fonts.gstatic.com/s/anton/v27/1Ptgg87LROyAm0K0.ttf`, converted without design changes to local WOFF2. Its copyright and SIL OFL remain at `/fonts/Anton-OFL.txt`, from `https://raw.githubusercontent.com/google/fonts/main/ofl/anton/OFL.txt`.

## Components, layout and controls

- Reuse `Section`, `SectionHeader` and `PageHeader` for shared structure. Marketing composition may vary within the approved visual system; prose columns stay narrower than the outer page grid.
- Reuse `.card-base`, `.card-hover`, `.btn`, `.chip`, `.input`, `.select`, `.textarea`, `.field-label`, `.field-error`, `.caption` and `.rule-fade`. Keep the existing rounded surfaces and pill actions; do not introduce a new framework or unrelated geometry.
- Links navigate; buttons perform actions. Stretched service-card links are intentional and make the complete surface actionable without nested anchors.
- Preserve focus indicators, logical reading/tab order, labelled fields, nearby associated errors and meaningful disabled states. Targets remain at least 44px. Large body actions must keep ordinary words intact at narrow widths and enlarged text sizes; use responsive padding and natural phrase wrapping.
- Keep form input text readable on touch devices. Do not let a local theme override break browser-native fields, checkbox states or their focus rings.
- Source motion uses 120ms feedback, 200ms small transitions and 320ms short entrances. Hover effects should respect pointer capability; essential content remains immediate. Honor `prefers-reduced-motion`.

`AgencyFrame.tsx` adapts the source header/footer with agency links and native copy. Keep its nonmodal mobile disclosure, Escape return-focus, close-on-focus-leave, enlarged-text behavior and quiet application shell. The internal `/design-language` route demonstrates the current contract; it remains unavailable in production. Old Studio Standard files under `src/design-system/` are not the current reference.

## Mobile alignment and reading measure

Below the stacked homepage breakpoint (900px), center the complete introduction blocks for services, work samples, figures, results, reach, guides and FAQs, including their bounded paragraphs and secondary links. Center the actual hero paragraph box as well as its text. Keep card descriptions, document rows, numbered process steps, country links, FAQ answers and article prose aligned for reading. Desktop composition remains unchanged.

Mobile headline sizing follows the available container after gutters and card padding. Keep normal typography intact while giving enlarged text enough width for complete native words; do not solve narrow layouts by reducing all body text. Small-phone navigation keeps the wordmark, native application action and menu usable together. The application shows three equally spaced steps at ordinary sizes and a readable vertical sequence when enlarged text needs more room. Public mobile breadcrumbs retain parent navigation without visually repeating the full current headline. All application/photo requirements and native heading text remain intact.

## Imagery and truthful content

No AI-generated imagery. Use the existing licensed local photographs, retain their credits and notices, and preserve the visible illustrative-photo disclosure. Do not identify stock subjects as agency clients, founders, employees or team members. Responsive image derivatives may optimize delivery without changing the photographic content or provenance. See [PHOTO_CREDITS.md](PHOTO_CREDITS.md).

The two supplied agency recordings, TDM and Creators Inc, provide composition and service-storytelling inspiration. The restaurant recording was withdrawn. Do not copy reference logos, people, testimonials or performance claims.

Production excludes fictional reviews, client cases, founder statements, team identities, earnings and claimed press coverage. The three operator-supplied statement screenshots are now authorized results material. Their original pixels, amounts and date ranges stay unchanged; matching frames and diagonal Onlytop Agency overlays provide visual consistency. Distinct periods are explicit, with no total, client identity, independent verification or typical-earnings claim. `/demo` and `/demo/apply` are explicitly isolated illustrative concepts. Their sample proof stays visibly labelled, publication marks remain placeholders until verified, and the enquiry stays in memory without API/database writes. Do not move demo proof or review/rating structured data into production.

The four agency figures supplied and confirmed by the user on 5 December 2026 are an authorized exception to the previously absent company metrics: 25+ creators, 67,320+ subscribers, 4+ years in the industry and 24 team members. Present them as agency-wide, company-reported figures, with native labels and explicit locale formatting. Use a static semantic definition list; do not simulate live growth or introduce count-up motion. They are not country-specific rosters, independently verified results, ratings or evidence that stock subjects work with the agency. Retain the source/definition limits in [AGENCY_METRIC_PROVENANCE.md](AGENCY_METRIC_PROVENANCE.md).

## Markets, editorial and intake boundaries

Preserve Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece and the United Kingdom through `src/agency/markets.ts`; Germany is excluded. Purchased country domains are local agency sites, not promoted creator directories. Keep the six approved active markets and the staged Ukraine/UK contexts, including their release gates, native URLs, SEO and local guide/service equivalence.

Native guides target adult creators considering agency support. Lead with acquiring paying subscribers, pricing content, paid versus free accounts, understanding the top 0.01% goal and legal questions, alongside the retained agency selection, fees, contracts, account ownership and beginner guides. Use useful steps, explicitly hypothetical calculations and a relevant route to agency services. Preserve old URLs and equivalent native topics. Official resources support further checking; do not imply that inaccessible platform terms were read or invent percentile income cutoffs, legal conclusions, performance guarantees or standard prices. Use Onlytop Agency as the brand byline without invented people, credentials, dates, client evidence or results. Native editorial packs must match for SSR and hydration.

The user now authorizes public applications for three new models across the entire agency, with selection underway. The operator is Only Agency and retention is 30 days. Email remains deferred; no address is invented. The application privacy notice and receipt link to an on-site withdrawal flow using a private application reference plus the application email. Automatic cleanup covers both saved records and stranded uploads. The latest user direction requires a dedicated Photos step: Your application → Photos → Review & send. Require one to three private JPEG/PNG/WebP portfolio photos, 5 MiB each, on both client and server. Keep profile links and goals optional, preserve context/draft handling, and resume restored photo/review drafts at Photos because photo files are never stored in drafts. Keep user reference/email values out of URLs and public responses. Native release states remain six released countries with Ukraine/UK staged.
