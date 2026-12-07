# Independent Onlyworld aggregate-referral review

Read-only review of the proposed analytics source snapshot/classifier, input/output contracts, focused collector/database tests, additive migration `20261207120000_onlyagencija_onlyworld_referrals.sql` and release documentation. No production, private-record, secret or migration access was performed; no repository files were edited.

## Result

No remaining code/privacy/access-control blocker after the normalization correction described below. Deploy the additive constraint expansion before the new collector, then use a freshly loaded admin build.

## Corrected finding

The first patch stripped `www.` both in `analyticsSourceFor` and in `isOnlyworldReferrerHost`, so `www.www.greecefans.com` was incorrectly recognized. Root changed the caller to retain the parsed lowercased hostname and added double-www rejection cases for all 25 network domains. The reviewed revised source normalizes once, preserving exact apex/www recognition and rejecting suffix, prefix and private-subdomain lookalikes. HTTP(S) parsing, invalid-scheme rejection and unknown-referrer fallback remain.

## Privacy and data boundaries

- The snapshot avoids importing the inherited tenant/content bundle into the public collector. Tests compare all 25 registry domains with the reviewed snapshot.
- Classification stays in the browser; the analytics JSON contains only the bounded page/source and existing optional market dimensions. Raw referrer paths, queries, fragments and hostnames do not enter that payload or daily counter schema. The analytics POST uses `referrerPolicy: no-referrer`.
- Existing DNT/GPC/bot filtering, same-origin checks, bounded request parsing, strict input validation and private admin authorization are unchanged. Referral categories remain client-reported aggregate observations, not authenticated provenance, people or application attribution.
- The migration expands one CHECK constraint inside a transaction. It performs no data updates, reclassification, grants, function replacement, RLS or retention change. Existing Other history remains Other. Repeat application, old/new counter preservation, browser-role denial and private summary support are covered by focused tests. Existing cleanup applies to all source categories.

## Operational/documentation notes

1. Migration must precede the collector deployment. Before expansion the new source is rejected; after expansion old collectors can still send their existing categories. Do not remove the enum value or delete history to roll back.
2. Old open admin tabs and old rollback builds use a strict source enum. After new Onlyworld rows exist, their analytics summary parser rejects that new category. Reload admin after deployment; an older application rollback can temporarily lose analytics display without losing counters. A new-source-aware build restores it.
3. Qualify “raw hostnames are never sent/stored” as the analytics payload/counter-storage contract. Ordinary website navigation can still transmit an origin Referer under strict-origin-when-cross-origin; hosting delivery metadata is already separately disclosed. This does not require adding identifiers or weakening referrer policy.

Root owns the focused/full test results and deployment checks. This source review does not assert that a production migration or release has occurred.

## Final resolution

The revised release documentation now explicitly scopes the privacy claim to analytics payload/storage, distinguishes ordinary origin Referer delivery, requires an admin refresh and records the old-build rollback display limitation without deleting history. The caller normalization and all-25 double-www regression cases remain corrected. Root reports the matcher retake and lint passing. Final read-only review: approved, no unresolved finding.
