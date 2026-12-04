# Onlyagencija application storage

The agency project is **`https://twdsyvypmqyjsrxjrzih.supabase.co`**. Its application table and private photo bucket are separate from the Onlyworld reference project. A project URL alone does not provide authenticated access or establish that the migration has been applied.

## Apply only the agency migration

Current verified state (4 December 2026): the standalone migration has been applied to project `twdsyvypmqyjsrxjrzih` through the Fans Supabase connection. The application table, constraints, RLS, restricted grants and private bucket boundary were verified against the live database. The private bucket has the intended 5 MiB limit and JPEG/PNG/WebP MIME types. The dedicated deployed Worker still needs its native server secret; the Cloud environment's binding is not available in that Worker. Live JSON and photo submissions correctly return 503 without a receipt while it is missing, and no synthetic application or photo was stored.

In that project's Supabase Dashboard SQL Editor, verify the project reference is **`twdsyvypmqyjsrxjrzih`**, then run only:

```text
supabase/migrations/20261204190000_onlyagencija_applications_private_storage.sql
```

Paste that file's complete SQL into the editor. Do **not** run the repository's entire migration history or an unreviewed `supabase db push`: existing migrations and `supabase/config.toml` belong to the legacy Onlyworld project. This migration adds the agency objects without migrating its creator directory or other template data.

The migration can be reapplied: it preserves table records and stored objects, reapplies the restricted table grants and bucket access boundary, and forces the dedicated bucket back to private with the intended limits. Existing policies for other buckets are not dropped or replaced.

## Server configuration

Configure these values through secure environment or deployment settings:

| Variable                           | Required value or purpose                                  |
| ---------------------------------- | ---------------------------------------------------------- |
| `ONLYAGENCIJA_SUPABASE_URL`        | `https://twdsyvypmqyjsrxjrzih.supabase.co`                 |
| `ONLYAGENCIJA_SUPABASE_SECRET_KEY` | This project's server-side secret/service-role-capable key |

Never commit a key, put it in a `VITE_` variable, send it to the browser, or reuse the template project's credentials. An anon/publishable key cannot perform these private application operations. Keep the key's destination scoped to this exact project hostname when configuring a proxy-backed secret binding.

In this managed Cloud environment, run Node24 server processes with `NODE_USE_ENV_PROXY=1` (or `node --use-env-proxy`) so fetch uses the inherited HTTPS proxy and its credential binding. Preserve the existing proxy/CA variables. Authenticated health and the actual adapter upload/cleanup were verified with this setting. Deployed Cloudflare Workers use native server bindings and fetch.

## Schema and access

`public.onlyagencija_applications` stores:

- `id`: UUID primary key, default `gen_random_uuid()`.
- `reference`: unique `OA-<UUID>` receipt; `created_at`: timestamp with time zone, default now.
- `status`: `new`, `reviewing`, `contacted`, or `closed`, default `new`.
- `name`, `email`, and `market`: required text; the market is one of Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece, or the United Kingdom's existing URL IDs.
- `profile_url` and `message`: nullable text.
- `consent`: required and true.
- `photos`: JSONB array, default `[]`, limited to three attachment metadata records. Photo bytes are stored in the private bucket, never in this field.

Photo metadata retains the server-created fields `id`, `originalName`, `contentType`, `size`, and `privatePath`. Paths are bucket-relative; do not convert them to public URLs. The server can provide the application UUID explicitly as `id`, or use the database default.

Row-level security is enabled. `PUBLIC`, `anon`, and `authenticated` have no table privileges or application policies. `service_role` receives only select, insert, update, and delete privileges; table owners retain their normal administrative authority.

The `onlyagencija-application-photos` bucket has `public = false`, a **5 MiB / 5,242,880-byte per-file limit**, and allowed MIME types `image/jpeg`, `image/png`, and `image/webp`. The server also validates the count and photo content before storing uploads.

The migration adds **one restrictive denial policy**, `onlyagencija_application_photos_server_only`, on `storage.objects` for `anon` and `authenticated`. Both its `USING` and `WITH CHECK` conditions exclude the agency bucket. It creates no permissive client policy: even an existing broad permissive policy cannot grant these roles access to the agency's objects. Existing policies and access for other buckets remain unchanged, and the server's `service_role` retains its RLS bypass. Do not create a public upload/read policy for the browser form or apply global privilege changes to other buckets.

## Verify without exposing applications

After applying the migration, inspect the table's RLS/grants and the bucket's private flag, limit, and MIME types in the dashboard. Confirm the application table has no client policy and the bucket has the restrictive denial boundary. Review application records only through authorized server/admin access; there is no public application-reading endpoint.

The isolated regression test is:

```sh
npx vitest run src/agency/applications-db.test.ts
```

It uses an in-memory PostgreSQL engine and a minimal Storage schema stub. It verifies table constraints, exact market acceptance, client denial, service-role CRUD, safe repeated application, and denial of private photos even with an intentionally broad pre-existing client policy. It also checks that unrelated buckets retain their existing access. It does not validate the live project's credentials, the actual Supabase Storage API, or a production deployment.

Live end-to-end verification still requires the migration and working server credentials. Use only a deliberate synthetic application and approved test photos, verify the saved record and private objects, then remove test data through authorized administration. Do not report a receipt before both record and attachment persistence have succeeded. Email notification remains a separate integration.
