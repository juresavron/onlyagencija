import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

// Real standalone agency migrations, exercised only inside in-memory Postgres.
// This suite never reads credentials or connects to an external database.
const baseMigration = readFileSync(
  new URL(
    "../../../supabase/migrations/20261204190000_onlyagencija_applications_private_storage.sql",
    import.meta.url,
  ),
  "utf8",
);
const reviewMigration = readFileSync(
  new URL(
    "../../../supabase/migrations/20261205220000_onlyagencija_admin_review_audit.sql",
    import.meta.url,
  ),
  "utf8",
);
const globalContextMigration = readFileSync(
  new URL(
    "../../../supabase/migrations/20261206223400_onlyagencija_global_application_context.sql",
    import.meta.url,
  ),
  "utf8",
);
const db = new PGlite();
const applicationId = "11111111-1111-4111-8111-111111111111";
const actor = "22222222-2222-4222-8222-222222222222";
const otherActor = "33333333-3333-4333-8333-333333333333";
let existingRecord: Record<string, unknown>;

async function existingSupabaseSurface(database: PGlite) {
  await database.exec(`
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
    grant select, insert, update, delete on storage.objects to anon, authenticated, service_role;
    create policy existing_broad_client_access on storage.objects
      for all to anon, authenticated using (true) with check (true);
    insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
      values ('unrelated', 'unrelated', true, 12345, array['text/plain']);
    insert into storage.objects (bucket_id, name) values ('unrelated', 'existing.txt');
  `);
  await database.exec(baseMigration);
}
async function seed(database = db) {
  await database.query(
    `insert into public.onlyagencija_applications
      (id, reference, name, email, market, consent)
     values ($1, $2, 'Synthetic review applicant', 'review@example.invalid', 'greece', true)`,
    [applicationId, `OA-${applicationId}`],
  );
}
async function record() {
  return (
    await db.query<Record<string, unknown>>(
      `select status, revision::int as revision, updated_at::text as updated_at,
      status_updated_by from public.onlyagencija_applications where id = $1`,
      [applicationId],
    )
  ).rows[0];
}
async function events() {
  return (
    await db.query<Record<string, unknown>>(
      `select revision::int as revision, previous_status, status, actor_user_id,
      changed_at::text as changed_at from public.onlyagencija_application_status_audit
      where application_id = $1 order by revision`,
      [applicationId],
    )
  ).rows;
}
async function change(
  next: string,
  previous: string,
  revision: number,
  user: string | null = actor,
) {
  return db.query<Record<string, unknown>>(
    `update public.onlyagencija_applications set status = $1, status_updated_by = $2
      where id = $3 and status = $4 and revision = $5
      returning status, revision::int as revision, updated_at::text as updated_at, status_updated_by`,
    [next, user, applicationId, previous, revision],
  );
}

beforeAll(async () => {
  await existingSupabaseSurface(db);
  await seed(); // A genuinely pre-existing row, before additive review DDL.
  await db.exec(reviewMigration);
  await db.exec(globalContextMigration);
  existingRecord = await record();
});
beforeEach(async () => {
  await db.exec(
    "reset role; truncate public.onlyagencija_applications cascade",
  );
  await db.exec(baseMigration);
  await db.exec(reviewMigration);
  await db.exec(globalContextMigration);
  await seed();
  await db.exec("set role service_role");
});
afterAll(async () => {
  await db.close();
});

describe("independent agency review migration security and atomicity", () => {
  it("audits international applications with both private review triggers preserved", async () => {
    const internationalId = "44444444-4444-4444-8444-444444444444";
    await db.query(
      `insert into public.onlyagencija_applications
        (id, reference, name, email, market, consent)
       values ($1, $2, 'Synthetic international applicant', 'global@example.invalid', 'global', true)`,
      [internationalId, `OA-${internationalId}`],
    );
    const updated = await db.query(
      `update public.onlyagencija_applications set status = 'reviewing', status_updated_by = $1
       where id = $2 and status = 'new' and revision = 0
       returning market, status, revision::int as revision, status_updated_by`,
      [actor, internationalId],
    );
    expect(updated.rows).toEqual([
      {
        market: "global",
        status: "reviewing",
        revision: 1,
        status_updated_by: actor,
      },
    ]);
    expect(
      (
        await db.query(
          `select revision::int as revision, previous_status, status, actor_user_id
           from public.onlyagencija_application_status_audit where application_id = $1`,
          [internationalId],
        )
      ).rows,
    ).toEqual([
      {
        revision: 1,
        previous_status: "new",
        status: "reviewing",
        actor_user_id: actor,
      },
    ]);
    expect(
      (
        await db.query(
          `select tgname from pg_trigger
           where tgrelid = 'public.onlyagencija_applications'::regclass and not tgisinternal
           order by tgname`,
        )
      ).rows,
    ).toEqual([
      { tgname: "onlyagencija_status_audit" },
      { tgname: "onlyagencija_status_revision" },
    ]);
  });

  it("preserves existing intake without inventing a historical reviewer or timestamp", () => {
    expect(existingRecord).toEqual({
      status: "new",
      revision: 0,
      updated_at: null,
      status_updated_by: null,
    });
  });

  it("records the verified actor, real timestamp and one revision in the same statement", async () => {
    const result = await change("reviewing", "new", 0);
    expect(result.rows).toHaveLength(1);
    const saved = result.rows[0];
    expect(saved).toMatchObject({
      status: "reviewing",
      revision: 1,
      status_updated_by: actor,
    });
    expect(Number.isNaN(Date.parse(String(saved.updated_at)))).toBe(false);
    expect(await events()).toEqual([
      {
        revision: 1,
        previous_status: "new",
        status: "reviewing",
        actor_user_id: actor,
        changed_at: saved.updated_at,
      },
    ]);
  });

  it("rejects stale writers and ABA status changes using the revision predicate", async () => {
    await change("reviewing", "new", 0);
    expect((await change("closed", "new", 0)).rows).toEqual([]);
    await change("new", "reviewing", 1, otherActor);
    expect((await change("closed", "new", 0)).rows).toEqual([]);
    expect(await record()).toMatchObject({
      status: "new",
      revision: 2,
      status_updated_by: otherActor,
    });
    expect(
      (await events()).map(({ revision, previous_status, status }) => ({
        revision,
        previous_status,
        status,
      })),
    ).toEqual([
      { revision: 1, previous_status: "new", status: "reviewing" },
      { revision: 2, previous_status: "reviewing", status: "new" },
    ]);
  });

  it("keeps no-op status, direct revision, actor and timestamp assignments from fabricating events", async () => {
    await change("reviewing", "new", 0);
    const before = await record();
    await db.query(
      `update public.onlyagencija_applications set status = 'reviewing',
      revision = 900, updated_at = '2000-01-01', status_updated_by = $1 where id = $2`,
      [otherActor, applicationId],
    );
    expect(await record()).toEqual(before);
    expect(await events()).toHaveLength(1);
  });

  it("cannot change an unreviewed status without an actor", async () => {
    await expect(change("reviewing", "new", 0, null)).rejects.toThrow(
      /actor is required/,
    );
    expect(await record()).toEqual({
      status: "new",
      revision: 0,
      updated_at: null,
      status_updated_by: null,
    });
    expect(await events()).toEqual([]);
  });

  it("rolls back status, timestamp, actor and revision if audit insertion loses permission", async () => {
    await db.exec(
      "reset role; revoke insert on public.onlyagencija_application_status_audit from service_role; set role service_role",
    );
    await expect(change("reviewing", "new", 0)).rejects.toThrow(
      /permission denied/,
    );
    expect(await record()).toEqual({
      status: "new",
      revision: 0,
      updated_at: null,
      status_updated_by: null,
    });
    expect(await events()).toEqual([]);
  });

  it("rolls back the status statement when an audit constraint rejects the event", async () => {
    await db.query(
      `insert into public.onlyagencija_application_status_audit
      (application_id, revision, previous_status, status, actor_user_id, changed_at)
      values ($1, 1, 'new', 'closed', $2, '2000-01-01')`,
      [applicationId, otherActor],
    );
    await expect(change("reviewing", "new", 0)).rejects.toThrow(
      /unique constraint/,
    );
    expect(await record()).toEqual({
      status: "new",
      revision: 0,
      updated_at: null,
      status_updated_by: null,
    });
    expect(await events()).toHaveLength(1);
  });

  it("allows service audit reads/inserts but prevents rewriting or deleting its history", async () => {
    await change("reviewing", "new", 0);
    await expect(
      db.query(
        "update public.onlyagencija_application_status_audit set status = 'closed'",
      ),
    ).rejects.toThrow(/permission denied/);
    await expect(
      db.query("delete from public.onlyagencija_application_status_audit"),
    ).rejects.toThrow(/permission denied/);
    expect(await events()).toHaveLength(1);
  });

  it.each(["anon", "authenticated"])(
    "keeps %s clients away from records, audit and trigger functions",
    async (role) => {
      await change("reviewing", "new", 0);
      await db.exec(`reset role; set role ${role}`);
      await expect(
        db.query("select * from public.onlyagencija_applications"),
      ).rejects.toThrow(/permission denied/);
      await expect(
        db.query("select * from public.onlyagencija_application_status_audit"),
      ).rejects.toThrow(/permission denied/);
      await expect(
        db.query("select public.onlyagencija_status_revision()"),
      ).rejects.toThrow(/permission denied/);
      await expect(
        db.query("select public.onlyagencija_status_audit()"),
      ).rejects.toThrow(/permission denied/);
      await db.exec("reset role");
      const rights = await db.query<{ revision: boolean; audit: boolean }>(
        `select has_function_privilege($1, 'public.onlyagencija_status_revision()', 'execute') as revision,
        has_function_privilege($1, 'public.onlyagencija_status_audit()', 'execute') as audit`,
        [role],
      );
      expect(rights.rows).toEqual([{ revision: false, audit: false }]);
    },
  );

  it("keeps browser reads/writes denied by RLS even after accidental client table grants", async () => {
    await change("reviewing", "new", 0);
    await db.exec(`reset role;
      grant select, update on public.onlyagencija_applications to authenticated;
      grant select, insert on public.onlyagencija_application_status_audit to authenticated;
      set role authenticated`);
    expect(
      (await db.query("select * from public.onlyagencija_applications")).rows,
    ).toEqual([]);
    expect(
      (
        await db.query(
          "select * from public.onlyagencija_application_status_audit",
        )
      ).rows,
    ).toEqual([]);
    expect(
      (
        await db.query(
          "update public.onlyagencija_applications set status = 'closed' returning id",
        )
      ).rows,
    ).toEqual([]);
    await expect(
      db.query(
        `insert into public.onlyagencija_application_status_audit
      (application_id, revision, previous_status, status, actor_user_id, changed_at)
      values ($1, 2, 'reviewing', 'closed', $2, now())`,
        [applicationId, actor],
      ),
    ).rejects.toThrow(/row-level security/);
    await db.exec("reset role");
    expect(await record()).toMatchObject({ status: "reviewing", revision: 1 });
    expect(await events()).toHaveLength(1);
  });

  it("has no browser policies or security-definer review RPC, while service triggers can execute", async () => {
    await db.exec("reset role");
    expect(
      (
        await db.query(`select policyname from pg_policies where schemaname = 'public'
      and tablename in ('onlyagencija_applications', 'onlyagencija_application_status_audit')`)
      ).rows,
    ).toEqual([]);
    const functions = await db.query<{
      name: string;
      result: string;
      elevated: boolean;
      service: boolean;
    }>(
      `select p.proname as name, p.prorettype::regtype::text as result, p.prosecdef as elevated,
        has_function_privilege('service_role', p.oid, 'execute') as service
       from pg_proc p where p.oid in ('public.onlyagencija_status_revision()'::regprocedure,
         'public.onlyagencija_status_audit()'::regprocedure) order by p.proname`,
    );
    expect(functions.rows).toHaveLength(2);
    for (const fn of functions.rows)
      expect(fn).toMatchObject({
        result: "trigger",
        elevated: false,
        service: true,
      });
    await db.exec("set role service_role");
    await expect(
      db.query("select public.onlyagencija_status_revision()"),
    ).rejects.toThrow(/trigger functions can only be called as triggers/);
  });

  it("reapplies without losing existing events, reopening private photos or changing unrelated buckets", async () => {
    await change("reviewing", "new", 0);
    const before = { application: await record(), events: await events() };
    await db.exec("reset role");
    await db.exec(reviewMigration);
    await db.exec(reviewMigration);
    expect({ application: await record(), events: await events() }).toEqual(
      before,
    );
    expect(
      (
        await db.query(`select public, file_size_limit::int as file_size_limit, allowed_mime_types
      from storage.buckets where id = 'unrelated'`)
      ).rows,
    ).toEqual([
      {
        public: true,
        file_size_limit: 12345,
        allowed_mime_types: ["text/plain"],
      },
    ]);
    await db.exec("set role authenticated");
    expect((await db.query("select name from storage.objects")).rows).toEqual([
      { name: "existing.txt" },
    ]);
    await expect(
      db.query(`insert into storage.objects (bucket_id, name)
      values ('onlyagencija-application-photos', 'forbidden.png')`),
    ).rejects.toThrow(/row-level security/);
  });

  it("rolls back additive columns too if the DDL transaction encounters an incompatible existing object", async () => {
    const isolated = new PGlite();
    try {
      await existingSupabaseSurface(isolated);
      await seed(isolated);
      await isolated.exec(
        "create view public.onlyagencija_application_status_audit as select 1 as unrelated",
      );
      await expect(isolated.exec(reviewMigration)).rejects.toThrow();
      await isolated.exec("rollback");
      const columns =
        await isolated.query(`select column_name from information_schema.columns
        where table_schema = 'public' and table_name = 'onlyagencija_applications'
        and column_name in ('revision', 'updated_at', 'status_updated_by')`);
      expect(columns.rows).toEqual([]);
      expect(
        (
          await isolated.query(
            "select status from public.onlyagencija_applications",
          )
        ).rows,
      ).toEqual([{ status: "new" }]);
    } finally {
      await isolated.close();
    }
  }, 20_000);
});
