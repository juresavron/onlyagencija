# Mobile agency polish

Candidate based on main `7d0f4c390b77cb32d2f4a8ba5d090a9ed0648bfd`. The public course-photo hero is already live; these additional mobile alignment and reading refinements have not been deployed.

## Changes

- Centered complete homepage introduction stacks on phones and tablets, including bounded paragraphs and secondary links. The 768px hero paragraph now shares the headline/action axis instead of sitting 88px to its left. Cards, FAQ questions/answers, work documents and prose retain their reading alignment.
- Bounded mobile headline sizes to actual content containers, with wider enlarged-text card measures and capped gutters/panel padding. Native heading text is unchanged. The compact enlarged process view gives headings the full reading width while the ordinary numbered layout remains.
- Kept the wordmark, native application action and menu together on small phones, with touch targets of at least 44px. Enlarged text may still use the accessible wrapping/relaxed-header behavior.
- Made application progress use equal, centered columns at ordinary phone sizes and readable rows when enlarged text needs room. Required-photo selection, previews, review/edit, removal and validation are unchanged.
- Removed visual repetition of full current titles in mobile guide/blog breadcrumbs, retaining parent links and the accessible current title. Detailed article headings and prose remain left-aligned.
- Centered the capped single-column results grid at intermediate widths. The approved blue, existing photographs, statements and company-reported figures remain.

## Review images

[Phone hero](screenshots/mobile-polish/home-mobile.png) · [Services](screenshots/mobile-polish/services-mobile.png) · [Tablet hero](screenshots/mobile-polish/hero-tablet.png) · [Greek phone](screenshots/mobile-polish/greece-mobile.png) · [Application](screenshots/mobile-polish/application-mobile.png) · [Guides](screenshots/mobile-polish/guides-mobile.png)

## Verification

- Production build, full TypeScript, changed-style Prettier and diff checks pass. Shared Onlyworld sources are unchanged.
- Compiled checks pass 119 native source pages, 11 neutral global guide pages and 77 country-host isolation probes, including the existing application/admin boundaries. The separate published-blog fixture suite passes all 29 groups with seven illustrative fixture articles. Both compiled suites block external networking.
- Final homepage review passes 24 frozen-artifact states: all nine home contexts at 390px and 320px/200% text, representative 320/430/768/1024/1440px layouts and Greek 320px. Headline words, complete introduction/lead axes, native application context, document width, images and runtime checks pass. Menu, planning views, FAQ, dark preference, reduced motion and restrained pointer hover are checked.
- Final public journeys pass 12 states with actual Chromium mobile/coarse-pointer emulation. These cover compact navigation/Escape focus, all three application steps at 390/430px, required-photo errors, a client-only photo preview, review and last-photo removal, Greek ordinary/enlarged layouts and service/guide/withdrawal headings. Detailed articles retain their left reading edge. No save request or private record is used.
- Published Insights index/article checks use TLS-verified public GET replay with the final CSS injected at 320px/200% and 390px. Parent breadcrumb links remain; current titles stay accessible without repeating above the H1. Publication content and dates are not changed. This is visual candidate evidence, not a deployment.
- Final screenshot captures use loaded self-hosted fonts and normal viewports; pre/post H1 geometry matches exactly. Exact saved screenshots are opened for visual review. Earlier source prototypes and stale-preview errors are excluded from final client pass counts.

The full isolated serial unit run passes all 94 files: 1,544 tests passed and two existing credential-gated tests skipped (`npm test -- --maxWorkers=1`, with the agency runtime credential unset). Earlier concurrent runs encountered external-CMS and database-startup timeouts; the isolated serial run and the separate deployment-boundary retake pass without changing source tests or timeout settings.

## Boundaries

This changes seven agency CSS files and design documentation. It does not modify shared Onlyworld components, native copy/SEO, routes, analytics, publishing, Auth, application/private-photo storage, retention or country release gates. Public blog checks use published content; local form checks use synthetic details and a local image, without submitting an application or accessing private records.
