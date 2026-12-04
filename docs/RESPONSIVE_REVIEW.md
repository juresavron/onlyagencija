# Responsive layout and enquiry review

4 December 2026. Scope: the isolated `/demo` and `/demo/apply` concept, plus the agency-wide blue/white checkbox treatment.

## Shared layout standards

- One fluid gutter and an 80rem content cap align headers, sections and closing panels.
- Body copy uses 16px, field/control labels 14px, and supporting text 12px. Section titles share a 30–40px scale. The condensed hero remains the intentional exception and scales within its own column.
- Primary buttons and enquiry fields are 48px tall. Form inputs use 16px text. Compact menu controls keep the source 44px target.
- Cards share a 20px radius and fluid 20–32px padding; inner controls use a 12px radius. The decorative phone retains its device proportions.
- Section spacing and grid gaps use shared fluid tokens. Small-phone headers retain a single-line brand and a compact Apply label. Tiny collage callouts are removed on small phones.
- Selected controls use exact #00AFF0 with white labels/icons. Native agency checkboxes use a white SVG tick on blue rather than relying on a browser-selected tick color.

## Enquiry redesign

The long sidebar, market dropdown, service checklist and duplicate preview-consent checkbox have been removed. The form now asks for name and email, with an optional profile link and goals note. It uses a single focused card, an editable review and an honest preview confirmation.

Supported market context travels through page/enquiry/back links. The demo can recognise the configured market domain or a recognised referring country page. Arbitrary query fields and unrelated referrers are ignored. A global entry is left unclassified rather than guessing a country. This is demo context only; no application is sent, no database write is made, and values stay in component memory.

The review wraps long email/profile strings. Returning to edit restores focus to the heading and preserves the values, fixing the previous off-screen heading and lost-focus behavior.

## Validation

| Check | Result |
| --- | --- |
| Homepage widths | 320, 375, 390, 430, 540, 640, 767, 768, 820, 912, 1023, 1024, 1280, 1440, 1920px: no page or headline overflow |
| Selected work controls | Blue rgb(0,175,240), white rgb(255,255,255) at all 15 widths |
| Enquiry widths | 320, 390, 540, 640, 768, 1024, 1280, 1920px: no horizontal overflow |
| Enquiry controls | Inputs and submit action measured 48px; input type measured 16px at all 8 widths |
| Country-context journey | Spain context preserved from the demo page through entry and review; no market selector rendered |
| Enquiry interactions | Details → review → edit preserved long sample values; focus returned to the heading. Details → review → confirmation completed without sending an enquiry |
| Context unit checks | 4 passed: supported context preservation, unsupported values, country-domain entry, and referrer isolation |
| Code checks | Scoped ESLint, TypeScript and production build passed |

These are browser viewport and interaction checks, not a claim that every physical device or browser engine has been tested. PR #2 and the public homepage's content remain separate from this demo redesign. The public application's backend and launch prerequisites are unchanged.

## Enquiry and enlarged-text follow-up

The enquiry still has no country selector. A shared, validated context now follows all demo calls to action, brand/back links and the confirmation link. It retains supported market and service values from the entry page, known country domain or trusted referrer; a direct global visit remains unclassified. Personal fields and unrelated query parameters are excluded from links.

Name/email are explicitly required. Inline errors are associated with their fields and focus the first invalid input. Review trims whitespace and normalizes a pasted www profile link to HTTPS; non-web profile schemes are rejected. Edit preserves those normalized values. The demo remains in memory and sends no application requests.

At enlarged text sizes, navigation switches according to its available space, the wordmark and headline can wrap, and long labels stay within their cards. A header taking more than a quarter of the viewport height scrolls away so it cannot cover a focused action. The enquiry header always scrolls with the page. Progress circles move above their labels in narrow reading space, and work-sample numbers keep their width.

Follow-up checks covered 320, 375, 390, 540, 768, 1024, 1440 and 1920px at normal and 200% root text, plus the 320×568 validation → review → edit → confirmation journey. All page and headline widths fit; keyboard focus remained visible after the tall-header guard. Context checks covered six entry/back-link journeys and 35 unit cases. The full suite passed 874 tests, with 2 existing credential-dependent skips.

Current screenshots: [desktop enquiry](screenshots/demo-enquiry-desktop.png), [mobile enquiry](screenshots/demo-enquiry-mobile.png), [approved hero](screenshots/demo-hero-desktop.png).
