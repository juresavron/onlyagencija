# Onlytop Agency development

## Run locally

Use the existing `/workspace/onlyagencija` checkout with **Node 24** and npm. Cloud tasks already have isolated workspaces; do not create a worktree for normal development.

```sh
cd /workspace/onlyagencija
npm ci --no-audit --no-fund
NODE_USE_ENV_PROXY=1 npm run dev -- --host 0.0.0.0 --port 3000 --strictPort
```

The agency site needs no Supabase credentials and no `DEMO_FIXTURES` flag. That flag belongs to the legacy template directory, not the Onlytop Agency homepage or its country pages.

## Routes and ownership

| Route                | Purpose                                                        |
| -------------------- | -------------------------------------------------------------- |
| `/`                  | Compact agency homepage, services, markets and application CTA |
| `/services`          | Service overview                                               |
| `/services/$service` | Four service detail pages                                      |
| `/approach`          | Partnership and process                                        |
| `/apply`             | Focused creator application                                    |
| `/markets/$market`   | Agency offering for the selected country                       |
| `/markets`           | Agency market selection hub                                    |
| `/directory`         | Creator directory country selection                            |
| `/directory/$market` | Published creator profiles for the selected country            |
| `/design-language`   | Live design guide; its form is a local demonstration           |
| `/api/applications`  | Write-only creator application endpoint                        |

The final shared country selection is **Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece, and the United Kingdom**. Their URL IDs are `argentina`, `spain`, `ukraine`, `romania`, `portugal`, `poland`, `greece`, and `united-kingdom`. Germany is excluded. `MARKET_IDS` in `src/agency/markets.ts` is the central list, imported by the application schema as `APPLICATION_MARKETS`; navigation and the form use the shared market definitions. The market tests check this contract. Unknown country IDs return a not-found response.

`src/agency/AgencyHome.tsx` composes the homepage. `content.ts` holds service, process, FAQ, and principle copy. `MarketPages.tsx` supplies the agency and directory country pages, and `DirectoryLanding.tsx` supplies country selection. Shared visual components and tokens come from the original `src/components/` and `src/styles.css`; `AgencyFrame` supplies the common agency navigation. Read [DESIGN_LANGUAGE.md](DESIGN_LANGUAGE.md) before changing agency interfaces.

Country actions link to `/apply?market=<id>`; service actions also carry `service=<id>`, and listing actions carry `intent=directory`. The form validates and preselects the country and builds an editable brief. The directory dataset is currently empty for all eight markets, with explicit coming-soon copy. Search appears only when real published profiles exist. Do not populate it with fictional people, illustrative stock portraits, or Onlyworld demo fixtures.

## Creator applications

`InquiryForm.tsx` has three screens: Your application → Photos → Review & send. Goals and a profile link remain optional on the first screen. The separate Photos screen requires at least one portfolio photo; review supports inspecting/removing photos and returning directly after edits. Removing the last photo returns to the required Photos screen. All submissions use multipart **`POST /api/applications`** with an `application` JSON part and repeated `photos` files. Both client and server reject applications without a photo, including direct JSON requests. The form becomes interactive after hydration so an immediate click cannot trigger native submission or lose the selected service brief. Client and server share `applications.schema.ts`, including country and consent. The server acknowledges success only after the complete save.

Portfolio photos require one to three JPEG/PNG/WebP files, 5 MiB each, with a 16 MiB total multipart request limit. The server checks actual signatures/container structure and rejects dimensions above 12,000 pixels per side or 50 megapixels. These checks do not fully decode or scan image content. SVG, GIF, empty, unsupported and malformed files are rejected. The UI provides previews, removal and immediate selection errors. Photos stay private and are never saved in browser drafts; restored photo/review steps resume at Photos so files can be selected again.

Written drafts use same-tab `sessionStorage` with a two-hour expiry. One discoverable active draft preserves the current screen; changes of enquiry context offer a choice to keep the draft or start with the new context. Photos and consent are never stored there. A confirmed save clears the draft and keeps only a minimal two-hour receipt (reference, time, photo count). Clear draft requires explicit confirmation. Photos remain in page memory and must be selected again after leaving/reloading. Privacy roundtrips preserve allowlisted enquiry context without putting personal fields in the URL.

In development, applications are appended as JSON Lines to:

```text
/workspace/.data/onlyagencija/applications.jsonl
```

The directory is created with mode `0700` and the file with mode `0600`. Attachments are stored beside it under `application-attachments/<applicationUUID>/<photoUUID>.<extension>`, with `0700` directories and `0600` files. Original names never choose filesystem paths. Records contain photo metadata and relative private paths, not base64 or public URLs. Failure before the record append removes the new attachment directory. The path is outside the checkout and static assets. To use a different local destination, set `ONLYAGENCIJA_APPLICATIONS_PATH` when starting Vite:

```sh
ONLYAGENCIJA_APPLICATIONS_PATH=/tmp/onlyagencija-dev/applications.jsonl npm run dev -- --host 0.0.0.0 --port 3000 --strictPort
```

There is **no HTTP endpoint for reading applications** and no email notification integration yet. A receipt means the application was saved, not that an email was sent. Use synthetic data for smoke submissions and inspect the local file only when necessary.

The dedicated Supabase adapter uses the user's agency project, `https://twdsyvypmqyjsrxjrzih.supabase.co`; see [SUPABASE.md](SUPABASE.md) for its standalone migration and secure server bindings. A configured agency secret selects this adapter. An explicit development `ONLYAGENCIJA_APPLICATIONS_PATH` keeps isolated QA on local disk. Without a secret, development can use the local store; production returns **503**. The production build removes the development filesystem branch and import. Missing tables, failed attachments or failed record saves never produce a successful receipt. Email notifications remain separate.

Onlyworld's Supabase connection and template deployment identity are not reused for these applications. The original template features remain separate from the agency workflow; `/workspace/onlyworld` is the reference checkout.

## Photography

Use real photography only; **no AI-generated images**. Agency photos are under `public/agency/photos/`. Their pinned sources, checksums, license notice, and presentation limits are recorded in [PHOTO_CREDITS.md](PHOTO_CREDITS.md) and `PHOTO_LICENSES/`. The people pictured are illustrative stock subjects, not claimed agency clients, employees, listings, or endorsements. Keep provenance and required notices with replacement assets.

## Validation

From the checkout root:

```sh
npx tsc --noEmit
npm test -- --maxWorkers=1
npm run build
```

The build produces `dist/client` and `dist/server/wrangler.json`. Tests cover the application schema, request handling, persistence failures, local file storage, and the shared market selection, alongside the retained template suite. Credential-dependent live Supabase launch checks intentionally skip when their service key is absent; they are not required for agency development.

For a functional smoke check, visit the homepage, an agency country page, the corresponding directory, and the application link. Confirm the selected market survives navigation; submit synthetic details and check that a returned reference corresponds to the saved record. Also check a narrow viewport, keyboard navigation, validation errors, and the directory's search/clear state. Production storage remains a separate integration requirement even when the build and local workflow pass.

### Review applications internally

Run `node scripts/review-applications.mjs` on the Cloud machine to list application references, dates, markets, review status, and photo counts. Run `node scripts/review-applications.mjs --reference OA-...` to inspect one application privately, including its private attachment paths. This is read-only and uses the same development path override; there is no public read endpoint or automatic email notification.

## Visual source

The active agency pages use Onlyworld’s shared components, typography, controls, and header/footer foundation. Homepage composition, service storytelling, support selection, and the application journey adapt the two agency recordings (TDM and Creators Inc). The withdrawn restaurant recording is excluded. The previous Studio Standard styling is superseded; see `DESIGN_LANGUAGE.md`.

## Support-plan prefill

`SupportPlanner` carries a chosen stage and service IDs into `/apply?services=...&stage=...`. Service detail pages use `/apply?service=<id>`. `applicationBrief` filters unknown and duplicate IDs and creates an editable message; market query prefill continues to work independently. Directory listing intent is allowlisted into the brief. The server controls receipt references, status, timestamps and attachment metadata.

`/privacy` describes the actual application-data and draft behavior, and `/terms` explains the website/application basics. Final operator/contact details and retention terms remain a public-launch requirement. These notices do not reuse another tenant's legal identity.

## Release boundary

Use [PRODUCTION.md](PRODUCTION.md) for the dedicated `onlytop-agency` Worker. The agency-only edge branch blocks inherited admin, directory APIs and server functions and supplies neutral agency machine routes. The first release is noindexed and has no custom-domain routes. Public country-directory domains are reserved for later verified routing.
