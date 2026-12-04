# Onlytop Agency

Agency website built from the Onlyworld foundation, with the original blue,
visible pink accents and licensed real photography. Supports Argentina, Spain,
Ukraine, Romania, Portugal, Poland, Greece and the United Kingdom.

The site includes service and market pages, honest empty directory states,
and a two-screen private application with optional portfolio uploads, draft
recovery and a saved confirmation.

## Development

Use Node 24, then run:

```sh
npm ci
npm run dev -- --host 0.0.0.0 --port 3000
```

See [development instructions](docs/DEVELOPMENT.md),
[design language](docs/DESIGN_LANGUAGE.md) and
[application storage](docs/SUPABASE.md).

## Deployment

The target is the dedicated `onlytop-agency` Cloudflare Worker. Deployment is
manual, with no custom-domain routes for the first workers.dev release.
See [production instructions](docs/PRODUCTION.md) for credentials, the single
agency migration and the remaining public-intake requirements.

## Screenshots

- [Selected visual reference](docs/design/homepage-reference.png)
- [Desktop homepage](docs/screenshots/home-desktop.png)
- [Mobile homepage](docs/screenshots/home-mobile.png)
- [Mobile application](docs/screenshots/application-mobile.png)
