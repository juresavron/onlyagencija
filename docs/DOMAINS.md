# Agency production domains

## Approved scope — 6 December 2026

The user purchased and approved exactly six new `.com` sites and explicitly requested using **only the new domains**. All old `.eu` hostnames are retired from the application host registry and deployment configuration. Do not attach them as redirects or reintroduce them through canonicals, language alternates or sitemaps.

| Site        | Canonical hostname           | Language |
| ----------- | ---------------------------- | -------- |
| Main agency | `onlytopagency.com`          | English  |
| Argentina   | `onlytopagencyargentina.com` | es-AR    |
| Greece      | `onlytopagencyellada.com`    | el-GR    |
| Poland      | `onlytopagencypolska.com`    | pl-PL    |
| Romania     | `onlytopagencyromania.com`   | ro-RO    |
| Ukraine     | `onlytopagencyukraine.com`   | uk-UA    |

Each approved apex has a matching `www` custom domain; `www` and HTTP navigation canonicalize to the HTTPS apex. The native country root serves its matching agency homepage, guides, services and published articles. The main English site is the neutral agency home and English reading context, also available to UK visitors without inventing a dedicated UK hostname.

Spain, Portugal and the UK retain their full internal market/application context on the main agency host. Their `directoryDomain` values are `null`; their internal market pages remain noindexed and do not enter country language alternates or sitemaps. `directoryDomain` is an internal historical field name, not a creator directory deployment.

## Release verification

Use only the dedicated `onlytop-agency` Worker and the native `wrangler.jsonc`; never the inherited Onlyworld/fans-network configuration. The config has exactly twelve custom domains (six apex/www pairs). The artifact guard rejects unapproved domains, old `.eu` names, paths, wildcards, duplicates and unpaired hosts. It also checks the agency runtime marker, dedicated Supabase URL, compatibility with explicit account selection, workers.dev availability and hourly retention schedule.

Ukraine's new `.com` apex/www, native HTML/metadata, private-route boundaries and HTTPS passed the first routing release verification on 6 December 2026 (Worker version `84cb37ac-4ef1-491d-a5b7-aa4e418e8282`; 81 live checks across all six sites). Ukraine is now included in `INDEXABLE_AGENCY_MARKETS` for the indexing release. This is separate from the suspended old Ukrainian `.eu` registration; that old domain is not required for this launch.

Main English public source pages are indexable on `onlytopagency.com` and included in its sitemap. Published global blog content joins that sitemap with real dates. Empty article indexes, application/legal/demo/private/internal market pages and workers.dev/local previews stay noindexed. Country sitemaps include only each released country's actual source routes and published articles.

Keep private admin authorization, host-only cookies, country admin denial, intake policy, 30-day retention and the server secret unchanged. Registration or Cloudflare activation alone is not evidence that the agency site has been deployed: record the production deployment receipt and check live HTTPS, native rendered content, self-canonicals, redirects, crawler files and unauthenticated admin denial.
