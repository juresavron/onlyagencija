# Search Console release

The six public sites are independent properties. Native routes, canonical links,
robots and sitemaps are prepared in code; Google ownership verification and
submission require access to the owner's Google Search Console account. This
repository does not contain Google credentials or a verification token. No
verification, sitemap submission, indexing or ranking result is claimed here.

| Domain property              | Sitemap to submit                                |
| ---------------------------- | ------------------------------------------------ |
| `onlytopagency.com`          | `https://onlytopagency.com/sitemap.xml`          |
| `onlytopagencyargentina.com` | `https://onlytopagencyargentina.com/sitemap.xml` |
| `onlytopagencyellada.com`    | `https://onlytopagencyellada.com/sitemap.xml`    |
| `onlytopagencypolska.com`    | `https://onlytopagencypolska.com/sitemap.xml`    |
| `onlytopagencyromania.com`   | `https://onlytopagencyromania.com/sitemap.xml`   |
| `onlytopagencyukraine.com`   | `https://onlytopagencyukraine.com/sitemap.xml`   |

1. In [Search Console](https://search.google.com/search-console), add each domain
   property. Use its actual Google-issued DNS verification record in the
   corresponding Cloudflare zone, or Google's account integration when offered.
   Preserve existing DNS and do not invent a verification token.
2. After the reviewed production release and successful public health check,
   submit the exact sitemap above for each verified property. An intentionally
   empty additional-article collection stays out of the sitemap; the substantive
   native guides remain available.
3. Inspect the homepage and one native guide per property. Record Google's
   reported canonical, crawl/index status and date. Request indexing only for
   real public pages; applications, private admin, legal/demo routes and the
   internal Spain/Portugal/UK contexts remain intentionally noindexed.
4. Review the Pages, Sitemaps and Core Web Vitals reports after Google has data.
   Track localized agency/management, fees, contracts, pricing and subscriber
   acquisition queries alongside actual qualified applications. Report dates,
   impressions/clicks and position honestly; a submitted sitemap cannot promise
   first place or immediate indexing.

The retired `.eu` hostnames are excluded. Do not reconnect them, submit them or
use them as redirects. No new agency country/domain is created by the Onlyworld
recruitment links.
