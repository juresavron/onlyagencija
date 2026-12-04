# Country search and blog coverage audit — 4 December 2026

## Result

The audit covered all 25 country sites with separate content, technical SEO,
and search-intent reviews. The implementation adds 23 localized comparison
guides and expands the existing Croatian and Spanish guides. Evergreen
coverage grows from 32 to 55 articles. Each market has exactly one evergreen
comparison guide linked to its localized `/best` page.

The existing 12 weekly editions (Italy, Croatia, Switzerland, Germany;
15, 22 and 29 November) remain separate from evergreen coverage.

## Search intent and implementation

- The country homepage remains the main destination for `OnlyFans + country`.
- The localized comparison page addresses choosing the best country profiles.
  Its title and H1 now include that intent in all 18 language catalogs.
- Each comparison guide addresses adult creator discovery, local scope,
  subscription comparison and the limitations of ordering or promoted placement.
- The homepage and comparison page link to the relevant guide. Articles link
  to other guides on the same market, with the comparison guide prioritized.
- Existing article slugs remain available. No parallel Croatian or Spanish
  comparison URL was created.
- Blog index, self-canonicals, SSR article metadata and sitemap enumeration
  already existed. Existing sitemap tests verify all evergreen article URLs
  stay on their own country domains.

## Verified directory snapshot

Source: read-only SQL against the OnlyWorld production `sites` and `creators`
tables on 4 December 2026. Visible means `is_visible = true`. Recorded city
means a nonempty `city_slug`, counted per profile, not distinct cities. Zero
price means the saved subscription price equals zero; it does not certify
the present official offer. These figures describe the directory, not the
whole national creator market.

| Market | Domain | Visible profiles | Profiles with city | Saved zero price | Evergreen before → after |
| --- | --- | ---: | ---: | ---: | --- |
| AT | osterreichfans.com | 20 | 8 | 5 | 1 → 2 |
| AU | australia-fans.com | 21 | 7 | 2 | 1 → 2 |
| BA | bosnafans.com | 5 | 1 | 1 | 1 → 2 |
| BE | belgique-fans.com | 21 | 2 | 2 | 1 → 2 |
| CH | schweizfans.com | 18 | 5 | 7 | 1 → 2 |
| CZ | ceskofans.com | 21 | 7 | 3 | 1 → 2 |
| DE | deutschland-fans.com | 19 | 2 | 5 | 1 → 2 |
| DK | danmarkfans.com | 21 | 3 | 3 | 1 → 2 |
| ES | espanolafans.com | 14 | 6 | 3 | 3 → 3, expanded |
| FI | suomi-fans.com | 21 | 5 | 5 | 1 → 2 |
| FR | france-fans.com | 18 | 3 | 4 | 1 → 2 |
| GB | uk-fans.com | 20 | 3 | 8 | 1 → 2 |
| GR | greecefans.com | 21 | 7 | 6 | 1 → 2 |
| HR | hrvatskafans.com | 10 | 2 | 0 | 3 → 3, expanded |
| IE | irelandfans.com | 19 | 5 | 4 | 2 → 3 |
| IT | italiafans.com | 16 | 2 | 5 | 3 → 4 |
| MX | mexico-fans.com | 17 | 6 | 0 | 1 → 2 |
| NL | nederlandfans.com | 18 | 7 | 2 | 1 → 2 |
| NO | norge-fans.com | 21 | 3 | 3 | 1 → 2 |
| NZ | newzealandfans.com | 21 | 5 | 2 | 1 → 2 |
| PL | polskafans.com | 20 | 4 | 1 | 1 → 2 |
| PT | portugal-fans.com | 21 | 4 | 0 | 1 → 2 |
| RS | srbijafans.com | 19 | 8 | 2 | 1 → 2 |
| SCT | scotlandfans.com | 21 | 5 | 1 | 1 → 2 |
| SE | sverigefans.com | 21 | 3 | 2 | 1 → 2 |

## Material findings

Country association in the directory is not independent proof of residency
or nationality. All visible records in this snapshot lacked saved fact evidence.
The source does not support a verified women-only national ranking. Content
therefore explains comparison criteria and does not fabricate a top-ten list,
gender, earnings, subscriber totals or national popularity claims. Existing
country evidence requirements and promoted-placement disclosures are preserved.

Country content is localized rather than just changing country names. Examples:
UK versus British/English scope, Irish versus city criteria, Scotland versus UK
list duplication, Switzerland's languages, Belgium's French-language scope,
Mexico's saved-price sample with no zero-price entries, and sparse local data
in Italy and Germany.

## Weekly archive defect

A fresh HTTP request to Croatia's `tjedni-izbor-2026-11-15` returned the
29 November headline and canonical URL. The database RPC correctly selected
15 November when passed that date. Inspection of the prior production bundle
showed the optional `p_week_start` property missing from the generated RPC call.

The dated article lookup now lives alongside the list lookup in the server
module, passes the requested date directly to the RPC, and requires exact
agreement with the requested slug. It returns not found instead of substituting
a newer edition. Regression cases cover dated requests, mixed-week responses,
missing editions, invalid dates/prefixes and undated listing.

## Validation

- TypeScript check passed.
- Full offline test suite: 670 passed, 2 environment-dependent tests skipped.
- Production build passed. Its weekly server asset preserves `p_week_start`
  and resolves the exact requested slug.
- Coverage validation found 55 evergreen articles, exactly one comparison
  guide per market, unique slugs, and all 32 previous slugs preserved.
- Comparison-guide descriptions fit 160 characters; localized directory
  metadata passed the existing length and localization tests.

## Search guidance used

- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)

The content uses natural query language and distinct local information. It
does not create many interchangeable city or country doorway URLs. Search
volume was not measured, and the audit does not claim Google indexing or a
ranking position. Publication and crawl eligibility are separate from those
outcomes.
