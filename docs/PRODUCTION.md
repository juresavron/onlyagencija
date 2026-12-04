# Onlytop Agency production deployment

The dedicated Cloudflare Worker is **`onlytop-agency`**. Its initial release uses
its own `workers.dev` address with `workers_dev: true` and `routes: []`. The
inherited template Worker, account, domains and deployment automation are not
deployment targets. Public branding is Onlytop Agency; internal
`ONLYAGENCIJA_*` bindings and application storage names remain unchanged.

## Current release

The initial preview is live at **https://onlytop-agency.worldfans.workers.dev/**
in Cloudflare account `a92371cf91375ec80a58c86db49c4cdb`. It is noindexed and has
no custom-domain routes. Onlyworld's `fans-network` Worker and domain bindings
were not changed. The agency database migration is applied and verified.
Applications remain unavailable until the private Worker server secret and the
operator's privacy/contact/retention details are configured. A page preview does
not establish successful application or attachment persistence.

## Manual deployment

Create the GitHub environment **`onlytop-agency-production`** and configure these
environment secrets from the verified intended Cloudflare account:

| Environment secret              | Purpose                                           |
| ------------------------------- | ------------------------------------------------- |
| `ONLYTOP_CLOUDFLARE_ACCOUNT_ID` | Explicit 32-character ID of the intended account  |
| `ONLYTOP_CLOUDFLARE_API_TOKEN`  | Token permitted to deploy Workers in that account |

Run the **Deploy Onlytop Agency** workflow manually. Pushes do not deploy.
The workflow typechecks, tests, builds and validates the generated
`dist/server/wrangler.json` before running Wrangler against that exact file.
The artifact guard requires the dedicated name, enabled `workers.dev`, empty
custom routes, agency isolation, the agency Supabase project, and the explicit
account. The workflow never changes DNS, zone settings or Worker secrets.

For a direct deployment, use the same verified account and a suitable token,
build first, inspect the generated configuration, and deploy that artifact.
Changing only a CLI Worker name cannot remove inherited custom-domain routes.
Do not deploy an old build artifact. The root `DEPLOY.md` points to this dedicated release procedure.

## Applications

`wrangler.jsonc` supplies the nonsecret runtime bindings:

```text
ONLYAGENCIJA_DEPLOYMENT=agency
ONLYAGENCIJA_SUPABASE_URL=https://twdsyvypmqyjsrxjrzih.supabase.co
```

The application adapter also needs the agency project's native server secret
configured privately on **`onlytop-agency`** as
`ONLYAGENCIJA_SUPABASE_SECRET_KEY`. The deployment workflow does not install or
replace it. A Cloud environment proxy credential binding is not itself proof
that the actual server secret is available to a deployed Worker.

Follow [SUPABASE.md](SUPABASE.md) for the single agency migration, private
bucket, access boundaries and a deliberate synthetic end-to-end verification.
Before public applications open, publish the operator's privacy contact,
retention terms and final operator/website terms. Do not invent those details.

## Verify the first release

Use the dedicated `workers.dev` URL reported by Wrangler. Confirm that the
homepage identifies Onlytop Agency; supported market and application links,
photos and interactive controls work; unknown routes return 404; and retained
template routes do not expose another site's content. The initial address is
noindexed. Verify storage failures never produce a successful receipt.

Custom domains are a later, explicit routing change. [DOMAINS.md](DOMAINS.md)
records the seven purchased directory domains and the unset UK domain. Verify
zone ownership/activation, directory-to-market resolution, HTTPS, redirects
and canonical URLs before adding routes or switching navigation. Public
indexing also requires agency-specific metadata, robots and sitemap output.
