# Agency country domains

## Live status — 2026-12-05

Argentina, Spain, Romania, Portugal, Poland and Greece are attached to the dedicated `onlytop-agency` Worker with both apex and www custom domains. Public HTTPS/native SEO and canonical redirects were verified before releasing those six homepages for indexing. Ukraine's Cloudflare zone remains pending and is not attached. The UK domain remains unset. See [the release record](LOCAL_AGENCY_SEO_RELEASE.md) for validation and remaining application/Search Console requirements. The earlier DNS observations below are retained as history.


## Current launch direction

The user authorizes launching all seven purchased domains as **local agency websites**, rather than creator directories. Each apex root will serve its own country agency landing; www redirects to that apex. The UK domain remains deliberately unset, with its market page kept on the central agency site. Country-domain directory routes and promotion are excluded.

Cloudflare account ownership, active zone status, origin routing and TLS must be verified before custom-domain attachment. The country sites stay noindexed during the initial routing verification. Native-language agency SEO follows deployment, using es-AR, es-ES, uk-UA, ro-RO, pt-PT, pl-PL and el-GR; the UK uses en-GB when its public canonical location is ready. Onlyworld’s existing Worker and domains are outside this release.

The earlier directory naming and cart observations below remain historical context. `Market.directoryDomain` is retained as an internal field name for compatibility.

On **2026-12-04**, the user confirmed purchasing these seven domains and adding them to Cloudflare. Those are user-confirmed actions; the public DNS observations below are separate verification. No live application deployment has been verified. The United Kingdom remains a supported market, with its directory domain explicitly unset at the user's request.

| Market         | Directory domain      | Current directory route     |
| -------------- | --------------------- | --------------------------- |
| Argentina      | `onlytopargentina.eu` | `/directory/argentina`      |
| Spain          | `onlytopspain.eu`     | `/directory/spain`          |
| Ukraine        | `onlytopukraine.eu`   | `/directory/ukraine`        |
| Romania        | `onlytopromania.eu`   | `/directory/romania`        |
| Portugal       | `onlytopportugal.eu`  | `/directory/portugal`       |
| Poland         | `onlytoppoland.eu`    | `/directory/poland`         |
| Greece         | `onlytopgreece.eu`    | `/directory/greece`         |
| United Kingdom | Unset (`null`)        | `/directory/united-kingdom` |

`directoryDomain` in `src/agency/markets.ts` records this metadata. It does not activate a domain or change navigation. The agency, directory, and application links continue to use internal routes for all eight markets. No domain is inferred for the United Kingdom, and Germany is not part of the selected markets.

## Public DNS and HTTPS observations

Checked **2026-12-04, 16:13–16:14 Europe/Ljubljana** (15:13–15:14 UTC), using DNS-over-HTTPS through the environment's normal HTTPS proxy.

| Domain                | Public NS result                                               | Apex A / AAAA result             |
| --------------------- | -------------------------------------------------------------- | -------------------------------- |
| `onlytopargentina.eu` | Cloudflare: `ivy.ns.cloudflare.com`, `nikon.ns.cloudflare.com` | No answers, DNS status `NOERROR` |
| `onlytopspain.eu`     | Same Cloudflare nameservers                                    | No answers, DNS status `NOERROR` |
| `onlytopukraine.eu`   | `NXDOMAIN` from Cloudflare and Google resolvers                | `NXDOMAIN`                       |
| `onlytopromania.eu`   | Same Cloudflare nameservers                                    | No answers, DNS status `NOERROR` |
| `onlytopportugal.eu`  | Same Cloudflare nameservers                                    | No answers, DNS status `NOERROR` |
| `onlytoppoland.eu`    | Same Cloudflare nameservers                                    | No answers, DNS status `NOERROR` |
| `onlytopgreece.eu`    | Same Cloudflare nameservers                                    | No answers, DNS status `NOERROR` |

Six domains therefore have publicly visible Cloudflare nameservers, but no apex IPv4 or IPv6 address answers were returned. This verifies delegation observed by the resolver, not the owning Cloudflare account, zone activation status, or a working deployment. Ukraine's public registration/delegation propagation remains unresolved: both independent resolvers returned `NXDOMAIN` for NS and A queries, and Cloudflare also returned `NXDOMAIN` for AAAA. The underlying cause was not established.

Read-only HTTPS requests to all seven apex domains failed at the environment proxy's CONNECT step with **403** (`curl` exit `56`, HTTP status `000`). No origin website response was obtained, so these failures do not establish that the websites themselves return 403. The environment reported an enforced unrestricted network policy during the check; the CONNECT failure's cause remains undiagnosed. No proxy settings or network configuration were changed.

Sanitized results are retained on the Cloud machine at `/workspace/.cache/onlyagencija/domain-dns.json`. DNS observations can change as registration and delegation propagate; recheck after a relevant state change.

## Cart pricing

The supplied cart showed **€5.99 per domain for one year**, or **€41.93 for seven domains**, and a displayed regular price of **€19.99**. The user subsequently confirmed the purchase; a final receipt or renewal quote has not been reviewed. The regular-price display does not establish a renewal rate.

## Before connecting domains

1. Resolve Ukraine's missing public delegation, then recheck its NS records. Confirm the intended zones are active in the deployment account before attaching custom domains.
2. Select and configure the dedicated Onlytop Agency deployment target. The Onlyworld reference's tenant domains, `fans-network` Worker, existing account configuration, and legacy deployment workflow are not the target for these hostnames.
3. Configure the required DNS, hostname routing, and certificates against that target, mapping each hostname to its corresponding directory market.
4. Verify the served country, HTTPS, redirects, and canonical URLs before switching public navigation to external domains. Configure durable production application storage before accepting public applications.

This work records mappings and read-only public checks; it performs no registration, DNS updates, deployment, external-link switch, or changes to template tenant configuration. Keep the United Kingdom domain unset until the user supplies a choice.
