# Hero and application-review polish

This is the unreleased PR #14 candidate. The existing blog and admin sign-in are already public; the refinements below have not been deployed.

## Hero

The phone collage now has one larger lead portrait, a single blue backdrop and three thumbnail images instead of six repeated tiles. The English headline has deliberate line breaks and blue emphasis; every native SEO heading remains intact. Shorter native leads explain collaborative planning and creator control. The primary action precedes the selection note on mobile, with clearer separation before the collage.

Entrances last 320ms with small finite staggering. Fine-pointer hover adds a small depth response. Reduced-motion and touch users receive a complete static composition, with no autoplay or looping effects. Photography remains licensed, illustrative and credited; no client or team identity is implied.

Narrow-screen refinement also fixes enlarged heading word breaks, wrapping sample-plan controls, and overflowing result figures/watermarks. Result dates normalize equivalent Unicode spacing from server/browser Intl implementations, preventing a hydration rebuild without changing the periods, figures or original screenshots.

[Desktop hero](screenshots/hero-polish/hero-desktop.png) · [Mobile hero](screenshots/hero-polish/hero-mobile.png)

## Supplied course photography

The operator-cleared photographs from pages 4 and 7 of _Course Structure_ now lead the shared global/native/demo hero: the poolside portrait fills the phone and the creator-room portrait occupies the supporting right frame. The blue palette and native illustrative disclosure remain. Credits identify the source supplier and the remaining Creative Tim stock set separately; no client or team relationship is implied.

Original JPEG bytes remain unchanged; seven responsive WebP files are proportionally resized without AI generation, retouching or upscaling. The source manifest records clearance, dimensions and hashes. The 564px-wide source also exposed a missing-640px fallback risk: responsive candidates now cap to the original width and remove duplicate candidates. Nine asset-contract tests check file existence, source-width limits and that regression. See [photo provenance](PHOTO_CREDITS.md) and the [course source audit in PR #15](https://github.com/juresavron/onlyagencija/blob/codex/creator-acquisition-guides/docs/COURSE_SOURCE_AUDIT.md).

The course-photo recheck passed 24 targeted layout states across global English, Greek and Ukrainian, including 320/390/768/1024/1440px, enlarged text, dark preference, reduced motion and desktop hover. Both supplied photos decode without failed requests; captions, credits and action order remain correct. Updated screenshots use normal viewport captures after explicit font readiness; the global phone heading remains three complete lines. The production build, full TypeScript, changed-source lint and 1,369 tests passed (two existing skips), with the same compiled page/isolation checks below.

## Private admin

The phone header is more compact. Filters collapse on phones while keeping active context and clearing controls visible; search still uses a POST body and never enters the URL. The loaded applicant name leads the detail page, with the private reference in the record. Photos precede long optional notes, a single attachment has a larger preview, and its enlarged view keeps a visible close control. Refresh retains keyboard focus; opening a loaded application focuses its identity once.

Inbox availability and empty-state wording now follow the actual application release flag. Authentication, role verification, private photo transport, expiry, revision-safe status updates and atomic auditing are unchanged. All authenticated captures use explicitly synthetic fixtures, not real applicant records or a consumed owner invitation.

[Phone inbox](screenshots/hero-polish/admin-inbox-mobile.png) · [Desktop review](screenshots/hero-polish/admin-detail-desktop.png)

## Blog and release boundary

The blog was already implemented. Verified-TLS checks passed 49 public URLs: seven homepages, seven indexes and all 35 articles published across the global site and six released country sites. The 42 editorial pages had native headings, titles, descriptions and self-canonicals. Source catalogs contain five articles for all eight markets; Ukraine and the UK remain staged. The admin manages applications and private photos; articles are maintained in source catalogs.

## Verification

- Production build and compiled Worker checks passed: 84 native country pages, six neutral global guide pages, 42 country-host isolation probes and the central admin authorization/cookie/route boundaries, with external network access blocked.
- 1,360 tests passed with two existing skips; the date regression's 11 tests also passed after correcting its TypeScript mock typing. Full TypeScript and changed-source lint passed.
- Repository-wide lint still reports pre-existing errors in untouched template files; changed-source lint is clean.
- The hero audit covered 45 standard viewport visits and a final 48-case recheck, including 200% text at 320/390/768/1024px across all nine home contexts. No document overflow, split H1 words, failed hero images or hydration errors remained. Thirteen keyboard and three pointer/motion checks passed.
- Admin review passed eleven mocked layout states at 320/390/1440px, enlarged text and dark preference, plus nine behavior checks covering filter focus, search privacy, detail/refresh focus, photo inspection, revision-safe updates, session expiry and empty intake state.
- A browser readiness-probe race was retried in a fresh context and passed; original and retry evidence remain in the Cloud QA artifacts.
- The exact-blue/white pairing retains its documented 2.50:1 contrast constraint. These checks do not claim complete contrast compliance, search rankings, production login success, a live submission or verification of the deployed cleanup scheduler.

Compiled checks passed using an isolated December workerd binary matching the lockfile. The previously installed April binary did not recognize the production `fetch_redirect_error` flag. No project dependency, lockfile or production compatibility setting was changed to run the check.
