# Deploying Onlytop Agency

Use [docs/PRODUCTION.md](docs/PRODUCTION.md) for this repository.

The deployment target is the dedicated `onlytop-agency` Cloudflare Worker. The first release uses its own `workers.dev` address with no custom routes. The GitHub workflow is manual. It does not change DNS, zone settings or runtime secrets.

Do not use the inherited Onlyworld `fans-network` Worker, its Supabase project, its domains or its old deployment instructions. Keep `/workspace/onlyworld` as a read-only reference.

Apply only the standalone agency migration described in [docs/SUPABASE.md](docs/SUPABASE.md), provide the actual server secret privately on the dedicated Worker, and verify a deliberate synthetic save before opening public intake. A local development save or Cloud proxy credential alone does not prove production persistence.
