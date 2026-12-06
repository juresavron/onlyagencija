import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { APPLICATION_MARKETS } from "./application-context";

const db = new PGlite();
const migration = readFileSync(
  new URL(
    "../../supabase/migrations/20261204190000_onlyagencija_applications_private_storage.sql",
    import.meta.url,
  ),
  "utf8",
);
const bucket = "onlyagencija-application-photos";
const globalContextMigration = readFileSync(
  new URL(
    "../../supabase/migrations/20261206223400_onlyagencija_global_application_context.sql",
    import.meta.url,
  ),
  "utf8",
);
const reference = (index = 1) =>
  `OA-11111111-1111-4111-8111-${String(index).padStart(12, "0")}`;

async function insert(overrides: Record<string, unknown> = {}, index = 1) {
  const record = {
    reference: reference(index),
    name: "Schema test creator",
    email: "schema-test@example.invalid",
    market: "greece",
    consent: true,
    ...overrides,
  };
  const fields = Object.keys(record);
  // Column names come only from the fixed test objects below, never user input.
  return db.query<Record<string, unknown>>(
    `insert into public.onlyagencija_applications (${fields.join(", ")})
     values (${fields.map((_, index) => `$${index + 1}`).join(", ")})
     returning *`,
    Object.values(record),
  );
}

beforeAll(async () => {
  // Model only Supabase's existing role and bucket surfaces. No live service,
  // credentials, extensions, legacy migrations, or application data are used.
  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role bypassrls;
    create schema storage;
    create table storage.buckets (
      id text primary key, name text not null unique,
      public boolean not null default false,
      file_size_limit bigint, allowed_mime_types text[]
    );
    create table storage.objects (
      id uuid primary key default gen_random_uuid(),
      bucket_id text references storage.buckets(id), name text not null
    );
    alter table storage.objects enable row level security;
    grant usage on schema public, storage to anon, authenticated, service_role;
    grant select, insert, update, delete on storage.objects
      to anon, authenticated, service_role;
    create policy existing_broad_client_access on storage.objects
      for all to anon, authenticated using (true) with check (true);
    insert into storage.buckets (id, name) values ('unrelated', 'unrelated');
  `);
  await db.exec(migration);
  await db.exec(globalContextMigration);
});

beforeEach(async () => {
  await db.exec(
    "reset role; truncate public.onlyagencija_applications, storage.objects",
  );
  await db.exec(migration);
  await db.exec(globalContextMigration);
});

afterAll(async () => {
  await db.close();
});

describe("isolated Onlyagencija application migration", () => {
  it("creates defaults and preserves real metadata without public application policies", async () => {
    const result = await insert();
    expect(result.rows[0]).toMatchObject({
      reference: reference(),
      name: "Schema test creator",
      email: "schema-test@example.invalid",
      market: "greece",
      status: "new",
      profile_url: null,
      message: null,
      consent: true,
      photos: [],
    });
    expect(result.rows[0].id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
    );
    expect(result.rows[0].created_at).toBeTruthy();
    const policies = await db.query(
      "select policyname from pg_policies where schemaname = 'public' and tablename = 'onlyagencija_applications'",
    );
    expect(policies.rows).toEqual([]);
    const rls = await db.query<{ enabled: boolean }>(
      "select relrowsecurity as enabled from pg_class where oid = 'public.onlyagencija_applications'::regclass",
    );
    expect(rls.rows[0].enabled).toBe(true);
  });

  it("denies client photo access despite broad policies and preserves other buckets", async () => {
    await db.query(
      "insert into storage.objects (bucket_id, name) values ($1, 'private.webp'), ('unrelated', 'existing.webp')",
      [bucket],
    );
    for (const role of ["anon", "authenticated"]) {
      await db.exec(`set role ${role}`);
      expect(
        (await db.query("select name from storage.objects order by name")).rows,
      ).toEqual([{ name: "existing.webp" }]);
      await expect(
        db.query(
          "insert into storage.objects (bucket_id, name) values ($1, 'blocked.webp')",
          [bucket],
        ),
      ).rejects.toThrow(/row-level security policy/);
      expect(
        (
          await db.query(
            "update storage.objects set name = 'blocked-update.webp' where bucket_id = $1 returning id",
            [bucket],
          )
        ).rows,
      ).toEqual([]);
      expect(
        (
          await db.query(
            "delete from storage.objects where bucket_id = $1 returning id",
            [bucket],
          )
        ).rows,
      ).toEqual([]);
      await expect(
        db.query(
          "update storage.objects set bucket_id = $1 where bucket_id = 'unrelated'",
          [bucket],
        ),
      ).rejects.toThrow(/row-level security policy/);
      await db.query(
        "insert into storage.objects (bucket_id, name) values ('unrelated', 'allowed.webp')",
      );
      expect(
        (
          await db.query(
            "update storage.objects set name = 'updated.webp' where name = 'allowed.webp' returning name",
          )
        ).rows,
      ).toEqual([{ name: "updated.webp" }]);
      await db.query("delete from storage.objects where name = 'updated.webp'");
      await db.exec("reset role");
    }
    await db.exec("set role service_role");
    expect(
      (
        await db.query(
          "select name from storage.objects where bucket_id = $1",
          [bucket],
        )
      ).rows,
    ).toEqual([{ name: "private.webp" }]);
    await db.query(
      "insert into storage.objects (bucket_id, name) values ($1, 'server-upload.webp')",
      [bucket],
    );
    await db.exec("reset role");
    const policies = await db.query<{ policyname: string; permissive: string }>(
      "select policyname, permissive from pg_policies where schemaname = 'storage' and tablename = 'objects' order by policyname",
    );
    expect(policies.rows).toEqual([
      { policyname: "existing_broad_client_access", permissive: "PERMISSIVE" },
      {
        policyname: "onlyagencija_application_photos_server_only",
        permissive: "RESTRICTIVE",
      },
    ]);
  });

  it("accepts the shared country contexts and international applications", async () => {
    for (const [index, market] of APPLICATION_MARKETS.entries()) {
      await expect(insert({ market }, index + 1)).resolves.toBeTruthy();
    }
    await expect(insert({ market: "germany" }, 20)).rejects.toThrow(
      /onlyagencija_applications_market_allowed/,
    );
    await expect(insert({ market: "unknown" }, 21)).rejects.toThrow(
      /onlyagencija_applications_market_allowed/,
    );
    await expect(insert({ market: null }, 22)).rejects.toThrow(
      /not-null constraint/,
    );
  });

  it("preserves existing country records when expanding the context constraint", async () => {
    const before = (await insert()).rows[0];
    await db.exec(globalContextMigration);
    const after = await db.query(
      "select * from public.onlyagencija_applications where reference = $1",
      [reference()],
    );
    expect(after.rows).toEqual([before]);
    const international = await insert({ market: "global" }, 2);
    expect(international.rows[0].market).toBe("global");
  });

  it("enforces unique OA UUID receipts, consent, and allowed review statuses", async () => {
    await insert();
    await expect(insert()).rejects.toThrow(/unique constraint/);
    await expect(insert({ reference: "OA-not-a-uuid" })).rejects.toThrow(
      /onlyagencija_applications_reference_format/,
    );
    await expect(insert({ consent: false }, 2)).rejects.toThrow(
      /onlyagencija_applications_consent_required/,
    );
    await expect(insert({ consent: null }, 3)).rejects.toThrow(
      /not-null constraint/,
    );
    for (const [index, status] of [
      "reviewing",
      "contacted",
      "closed",
    ].entries())
      await expect(insert({ status }, index + 4)).resolves.toBeTruthy();
    await expect(insert({ status: "accepted" }, 8)).rejects.toThrow(
      /onlyagencija_applications_status_allowed/,
    );
  });

  it("accepts up to three metadata objects and rejects other JSON shapes", async () => {
    const metadata = {
      id: "22222222-2222-4222-8222-222222222222",
      originalName: "portfolio.webp",
      contentType: "image/webp",
      size: 1024,
      privatePath:
        "11111111-1111-4111-8111-111111111111/22222222-2222-4222-8222-222222222222.webp",
    };
    const result = await insert({
      photos: JSON.stringify(Array(3).fill(metadata)),
    });
    expect(result.rows[0].photos).toEqual(Array(3).fill(metadata));
    for (const [index, photos] of [
      Array(4).fill(metadata),
      metadata,
      "not an array",
      null,
    ].entries()) {
      await expect(
        insert({ photos: JSON.stringify(photos) }, index + 2),
      ).rejects.toThrow(/onlyagencija_applications_photos_array_max_three/);
    }
  });

  it("grants only service_role CRUD and denies clients even with a later read grant", async () => {
    await insert({ market: "global" });
    for (const role of ["anon", "authenticated"]) {
      await db.exec(`set role ${role}`);
      await expect(
        db.query("select * from public.onlyagencija_applications"),
      ).rejects.toThrow(/permission denied/);
      await expect(insert({}, 2)).rejects.toThrow(/permission denied/);
      await db.exec("reset role");
    }
    await db.exec(
      "grant select on public.onlyagencija_applications to authenticated; set role authenticated",
    );
    expect(
      (await db.query("select * from public.onlyagencija_applications")).rows,
    ).toEqual([]);
    await db.exec("reset role");
    await db.exec(migration);
    await db.exec("set role service_role");
    expect(
      (await db.query("select reference from public.onlyagencija_applications"))
        .rows,
    ).toHaveLength(1);
    await expect(insert({}, 2)).resolves.toBeTruthy();
    await db.query(
      "update public.onlyagencija_applications set status = 'reviewing' where reference = $1",
      [reference(2)],
    );
    await db.query(
      "delete from public.onlyagencija_applications where reference = $1",
      [reference(2)],
    );
    await expect(
      db.exec("truncate public.onlyagencija_applications"),
    ).rejects.toThrow(/permission denied/);
  });

  it("reapplies safely and repairs bucket privacy without deleting data", async () => {
    await insert();
    await db.query(
      "update storage.buckets set public = true, file_size_limit = 99999999, allowed_mime_types = array['text/plain'] where id = $1",
      [bucket],
    );
    await db.exec(migration);
    await db.exec(migration);
    expect(
      (await db.query("select reference from public.onlyagencija_applications"))
        .rows,
    ).toEqual([{ reference: reference() }]);
    const settings = await db.query(
      "select id, name, public, file_size_limit, allowed_mime_types from storage.buckets where id = $1",
      [bucket],
    );
    expect(settings.rows).toEqual([
      {
        id: bucket,
        name: bucket,
        public: false,
        file_size_limit: 5242880,
        allowed_mime_types: ["image/jpeg", "image/png", "image/webp"],
      },
    ]);
  });
});
