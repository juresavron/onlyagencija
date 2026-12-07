# Whole-site audit follow-up

Client date: 7 December 2026. This implements the user's “do all fixes” follow-up
to [the whole-site audit](WHOLE_SITE_AUDIT.md). It updates the same agency and
Onlyworld review branches; no production deployment or migration is claimed.

## Agency changes

- Add a concise native 18+ eligibility notice to both real application intro
  branches in all nine effective contexts. No age/DOB field, checkbox, identity
  document, market selector or backend eligibility process was added.
- Recognize the 25 exact Onlyworld apex/www origins as one anonymous aggregate
  referral category in the existing Analytics section. Reject lookalike and
  double-www hosts; preserve DNT/GPC, strict dimensions, private authorization,
  historical totals and 12-month aggregate retention. No identifiers, raw
  referrers or attribution to individual applications are added.
- Narrow Tailwind's source scan to agency/routes and real shared dependencies,
  preserving inline styles and progressive first rendering. The measured CSS
  reduction is about 14%; compressed homepage/services HTML falls about 9–10%.
  A dependency-coverage regression protects shared public, demo and private-admin
  utilities. The original delivery configuration and all visual rules remain.
- Add a public-only health script, synthetic contract tests, a scheduled/manual
  GitHub monitor and post-deployment checks for all six approved `.com` sites.
  Check native home identity, robots/sitemaps, public route coverage and strict
  HTTPS www redirects, with bounded requests and no private access.
- Connect the real multipart submission, private storage adapter, verified admin
  photo review and withdrawal handlers in isolated lifecycle regressions for
  global and native entry. Existing bounded retention needs no algorithm change.
- Fix the inherited enlarged Ukrainian optional-details layout by giving its
  text more width and bounding the disclosure gap/icon. Native words stay whole
  at unchanged text sizes; normal phone layout and all three steps are preserved.

The external-CSS experiment was rejected because it delayed cold first paint.
The retained timing samples do not establish a reliable cold speed improvement
or a field Core Web Vitals result. See the [measured performance
report](audits/whole-site/technical.md) and [independent referral
review](audits/whole-site/referrals.md).

## Verification

- Exact-source production build and full TypeScript pass. Full serial suite:
  **1,572 passed, two existing skips, 98 files**. Public-monitor contracts:
  **29 passed**. Scoped lint, formatting and diff checks pass.
- Compiled checks pass 85 native source pages, 11 neutral English guides and 55
  country-host isolation probes, plus existing application/admin boundaries.
  Published-blog/security fixtures pass all 26 groups. These checks block
  external networking and create no production records.
- Final [public/admin UI verification](audits/whole-site/follow-up-ui.md) passes
  22 bounded checks, five final built form retakes and the synthetic
  application/withdrawal journey. This includes native 18+ copy, no-JS/hydrated
  public styling, shared admin Applications/Analytics/Blog primitives, required
  photos, draft recovery, review editing, save/withdrawal failure recovery and
  receipt handling. All APIs are isolated fixtures, not real submissions.
- The actual public baseline passes **23 of 24** checks across the six live
  sites. The sole failure is Ukraine's currently published empty `/insights`
  sitemap entry; the prepared PR's sitemap fix resolves it after deployment.
  All six native homepages, robots files and HTTPS www redirects pass.

## Onlyworld directory reading

The companion branch fixes the inherited enlarged-text sources in headings,
eyebrows, creator cards/prices/tags, blog links, Why panels and footer. Grid
columns adapt when text needs more room, with one grid-level observer keeping
native image selection aligned to actual cover width. It preserves ordinary
2/3/4-column layouts, SSR fallbacks, source images/URLs and existing content.
It does not mask document overflow or remove essential text.

The independent final matrix passes **24 states**: 18 language catalogs at
320px/200% and six ordinary phone/tablet/desktop states. Populated creator-card
fixtures are Greek; other native pages exercise their actual localized empty
directory/prose/Why/footer states. Agency mapping, skip navigation, menu/Escape,
focus, touch targets and retained fan Add profile remain operable. Full serial
Onlyworld tests pass **729 with two existing skips across 60 files**. Its own
review documents contain final build and screenshot receipts.

[Enlarged Ukrainian application](screenshots/whole-site-audit/application-ukraine-200.png)
· [Normal application](screenshots/whole-site-audit/application-mobile.png)

## Release and account work

1. Apply only the new additive
   `20261207120000_onlyagencija_onlyworld_referrals.sql` migration to the dedicated
   agency project before deploying the new collector. It is tested locally and
   has **not** been applied to production. Refresh open admin tabs after release;
   see [migration/rollback details](AGENCY_BLOG_ANALYTICS_RELEASE.md).
2. Deploy each reviewed repository to its own existing target and rerun public
   health checks. The new GitHub schedule becomes active after merge to the
   default branch; it is not already running from an open PR. The deployment
   guard requires the explicit dedicated Cloudflare account, which is not
   configured in this local follow-up invocation; no account/deploy guard pass
   is claimed here.
3. Use authorized account access to verify the live Worker version/cron, last
   aggregate cleanup result, owner session, deliberate private-persistence smoke
   test and external alert preferences. Public uptime does not prove private
   storage or cleanup. See [OPERATIONS.md](OPERATIONS.md).
4. Verify the six Google properties and submit their actual sitemaps through the
   owner's Search Console account. The prepared [exact property/sitemap
   list](SEARCH_CONSOLE_RELEASE.md) makes that work concrete; no Google account
   connection is available in this task.
5. Add further public business/contact identity and a dated, permissioned case
   narrative only when supplied. Preserve **Only Agency**, the deferred public
   email, on-site withdrawal, initials-only reviews and existing proof limits.
   [Internal evidence template](TRUST_INPUTS.md) records the missing inputs.

No retired `.eu` host is restored, no new country/domain is invented, and no
ranking, earnings, office, reviewer or independent-verification claim is added.
