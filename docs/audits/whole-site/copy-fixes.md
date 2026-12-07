# Confirmed copy fixes

Status: implemented and frozen on `codex/agency-whole-site-audit`, based on `b20c0d5d9dda39123d7ca32bba928546bb4f7406`. No production changes, submissions, private-data reads or deployments were performed.

## Editorial availability

Ten unconditional closed-intake paragraphs conflicted with the open application journey. They now direct readers to the application page for current availability and requirements, while preserving the original planning/execution, fees, ownership and approval distinctions:

- Argentina and Spain: `guides[starting-out]`, final proposal-evaluation section.
- Poland and Greece: `guides[starting-out]` and `servicePages[strategy|content|operations]`, final paragraphs.

The dynamic `labels.applicationNote` closed-intake messages remain unchanged. No titles, descriptions, slugs, metadata, sources, links, section IDs or other article content changed.

## Application helper and active privacy disclosure

The general `detailsHelp` no longer says the applicant must choose a country. It now matches the already-correct `detailsHelpKnownMarket`: name/email are required, goals/profile links are optional and a photo is required before sending.

The active `privacyShare` accurately describes name/email plus one to three portfolio photographs for internal/private review, optional goals/profile links, automatic country-page context when available, and recorded consent/submission time/reference. It does not imply IP geolocation, a country selector or a guessed UK context.

Eight physical catalogs cover nine contexts: global English, Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece and the UK. UK inherits `applicationEn` and therefore receives both fixes without a duplicate override. Its source file is unchanged. Guarded pre-launch/privacy fallback strings are unchanged.

## Onlyworld handoff terminology

The active `photoHelp` now says photographs are used only for private application review and are not published as profiles, testimonials or marketing material, matching the existing privacy policy. The active `receiptDisclaimer` identifies the submission as a private request for agency support; it does not publish a profile, confirm acceptance or start an agreement. This removes fan-directory terminology from the recruitment application without changing its storage or policy.

Both keys are updated in the same eight physical catalogs and inherited by the UK. Photo count/format/size limits, no-explicit-image and no-ID instructions, consent and the 30-day policy remain unchanged.

## Validation

- Scoped ESLint passes for all 12 changed source files.
- Prettier and `git diff --check` pass.
- An independent source-data comparison against the baseline confirms exactly ten editorial paragraph changes and thirty-two locale-key changes (`detailsHelp`, `privacyShare`, `photoHelp` and `receiptDisclaimer` in eight catalogs), with all remaining metadata/content and guarded messages preserved.
- The comparison also resolves UK inheritance and confirms its effective helper/privacy/photo/receipt messages match the corrected English source.

Evidence: `copy-structural-verification.json`, `copy-lint.log`, `copy-format.log`. The verification script runs local TypeScript data modules only; it performs no network or private-record operation. Root owns the final build and rendered-page verification.

## Adults-only eligibility follow-up

After the initial audit fixes were committed as `985332a`, the user requested all remaining fixes. The real first-step application instructions now state that applicants must be 18 or over, in all eight physical catalogs and all nine effective locale contexts. Both `detailsHelp` and `detailsHelpKnownMarket` carry the concise native notice because direct and localized enquiries render different helper branches. UK continues to inherit the English source.

This is eligibility clarity in the existing application intro, not a new verification workflow. No age/DOB input, checkbox, identity-document request, country selector, validation rule or backend field was added. Existing instructions, photo requirements, intake availability, consent and retention remain unchanged.

Targeted verification passes all 27 application-i18n tests, including nine new cases checking adult-only wording in both intro branches. Scoped ESLint, Prettier and diff checks pass. The follow-up structural comparison against `985332a` confirms exactly 16 prepended intro values, all original instruction suffixes and all other catalog values preserved, with UK inheritance intact. See `adult-eligibility-structural.json`, `adult-eligibility-tests.log`, `adult-eligibility-lint.log` and `adult-eligibility-format.log`. Root owns the final build and rendered route checks.
