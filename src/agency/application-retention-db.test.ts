import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

const migration = readFileSync(
  new URL(
    "../../supabase/migrations/20261206121929_onlyagencija_application_retention.sql",
    import.meta.url,
  ),
  "utf8",
);
const database = new PGlite();
const bucket = "onlyagencija-application-photos";
const applicationId = "11111111-1111-4111-8111-111111111111";
const orphanId = "22222222-2222-4222-8222-222222222222";
const photoId = "33333333-3333-4333-8333-333333333333";
const rpc =
  "public.onlyagencija_expired_orphan_photos(timestamptz,integer,text)";

async function object(name: string, days = 31, targetBucket = bucket) {
  await database.query(
    "insert into storage.objects(bucket_id,name,created_at) values($1,$2,statement_timestamp()-($3::integer*interval '1 day'))",
    [targetBucket, name, days],
  );
}
async function roleQuery<T>(
  role: string,
  sql: string,
  parameters: unknown[] = [],
) {
  await database.exec(`set role ${role}`);
  try {
    return await database.query<T>(sql, parameters);
  } finally {
    await database.exec("reset role");
  }
}
async function orphanNames(
  limit = 101,
  after: string | null = null,
  cutoff = "statement_timestamp()-interval '30 days'",
) {
  const result = await roleQuery<{ name: string }>(
    "service_role",
    `select name from public.onlyagencija_expired_orphan_photos(${cutoff},$1,$2)`,
    [limit, after],
  );
  return result.rows.map((row) => row.name);
}

beforeAll(async () => {
  await database.exec(`
    create role anon;
    create role authenticated;
    create role service_role bypassrls;
    create schema storage;
    create table storage.objects(bucket_id text not null,name text not null,created_at timestamptz not null default now());
    alter table storage.objects enable row level security;
    create table public.onlyagencija_applications(id uuid primary key);
    grant usage on schema public,storage to anon,authenticated,service_role;
    grant select on storage.objects,public.onlyagencija_applications to service_role;
  `);
  await database.exec(migration);
}, 20_000);

beforeEach(async () => {
  await database.exec(`
    reset role;
    truncate storage.objects,public.onlyagencija_applications;
    grant select on storage.objects,public.onlyagencija_applications to service_role;
    update public.onlyagencija_application_retention_state set revision=0,
      application_after_created_at=null,application_after_id=null,application_epoch_cutoff=null,orphan_after_name=null,orphan_epoch_cutoff=null,
      last_run_at=null,last_result='{}';
  `);
});
afterAll(async () => {
  await database.close();
});

describe("service-only orphan retention migration", () => {
  it("returns only expired objects without an application in the fixed private bucket", async () => {
    await database.query(
      "insert into public.onlyagencija_applications(id) values($1)",
      [applicationId],
    );
    const orphan = `${orphanId}/${photoId}.png`;
    await object(orphan);
    await object(`${applicationId}/${photoId}.png`);
    await object(`44444444-4444-4444-8444-444444444444/${photoId}.jpg`, 5);
    await object(
      `55555555-5555-4555-8555-555555555555/${photoId}.webp`,
      31,
      "unrelated",
    );
    expect(await orphanNames()).toEqual([orphan]);
    expect(
      (
        await database.query(
          "select count(*)::int as count from storage.objects",
        )
      ).rows,
    ).toEqual([{ count: 4 }]);
  });

  it("rejects malformed, traversal, uppercase and unsupported paths without unsafe UUID casts", async () => {
    for (const name of [
      "../../private.png",
      `not-a-uuid/${photoId}.png`,
      `${orphanId}/${photoId}.jpeg`,
      `${orphanId}/${photoId}.png/other`,
      `${orphanId.toUpperCase()}/${photoId}.PNG`,
      `${orphanId}/../${photoId}.png`,
    ])
      await object(name);
    expect(await orphanNames()).toEqual([]);
  });

  it("caps a future caller cutoff at the actual thirty-day age", async () => {
    const old = `${orphanId}/${photoId}.jpg`;
    await object(old);
    await object(`${applicationId}/${photoId}.jpg`, 2);
    expect(
      await orphanNames(101, null, "statement_timestamp()+interval '1 year'"),
    ).toEqual([old]);
    expect(await orphanNames(101, null, "null::timestamptz")).toEqual([]);
  });

  it("caps results at101 and supports deterministic keyset pagination", async () => {
    await database.exec(`insert into storage.objects(bucket_id,name,created_at)
      select '${bucket}', 'aaaaaaaa-aaaa-4aaa-8aaa-'||lpad(i::text,12,'0')||'/${photoId}.png',
      statement_timestamp()-interval '31 days' from generate_series(1,105) as i;`);
    const first = await orphanNames(10_000);
    expect(first).toHaveLength(101);
    const next = await orphanNames(2, first[99]);
    expect(next).toEqual([
      first[100],
      `aaaaaaaa-aaaa-4aaa-8aaa-000000000102/${photoId}.png`,
    ]);
  });

  it("keeps browser roles unable to execute the RPC or access retention state", async () => {
    const privileges = (
      await database.query<{
        role: string;
        execute: boolean;
        state_select: boolean;
      }>(
        `select role,
      has_function_privilege(role,$1,'EXECUTE') as execute,
      has_table_privilege(role,'public.onlyagencija_application_retention_state','SELECT') as state_select
      from (values('anon'),('authenticated'),('service_role')) as roles(role)`,
        [rpc],
      )
    ).rows;
    expect(privileges).toEqual([
      { role: "anon", execute: false, state_select: false },
      { role: "authenticated", execute: false, state_select: false },
      { role: "service_role", execute: true, state_select: true },
    ]);
    for (const role of ["anon", "authenticated"]) {
      await expect(
        roleQuery(
          role,
          "select * from public.onlyagencija_expired_orphan_photos(now(),1,null)",
        ),
      ).rejects.toMatchObject({ code: "42501" });
      await expect(
        roleQuery(
          role,
          "select * from public.onlyagencija_application_retention_state",
        ),
      ).rejects.toMatchObject({ code: "42501" });
    }
  });

  it("uses invoker privileges and a pinned catalog-only search path", async () => {
    const metadata = (
      await database.query(
        `select prosecdef,proconfig from pg_proc where oid=$1::regprocedure`,
        [rpc],
      )
    ).rows[0];
    expect(metadata).toEqual({
      prosecdef: false,
      proconfig: ["search_path=pg_catalog"],
    });
    await database.exec("revoke select on storage.objects from service_role");
    await expect(
      roleQuery(
        "service_role",
        "select * from public.onlyagencija_expired_orphan_photos(now(),1,null)",
      ),
    ).rejects.toMatchObject({ code: "42501" });
  });

  it("enables RLS and grants only state reads/updates to the server role", async () => {
    const metadata = (
      await database.query(
        `select relrowsecurity from pg_class where oid='public.onlyagencija_application_retention_state'::regclass`,
      )
    ).rows[0];
    expect(metadata).toEqual({ relrowsecurity: true });
    await roleQuery(
      "service_role",
      "update public.onlyagencija_application_retention_state set revision=1,last_result='{\"selected\":0}' where id=true",
    );
    await expect(
      roleQuery(
        "service_role",
        "delete from public.onlyagencija_application_retention_state",
      ),
    ).rejects.toMatchObject({ code: "42501" });
    await expect(
      roleQuery(
        "service_role",
        "insert into public.onlyagencija_application_retention_state(id) values(true)",
      ),
    ).rejects.toMatchObject({ code: "42501" });
    expect(
      (
        await database.query(
          "select revision::int as revision from public.onlyagencija_application_retention_state",
        )
      ).rows,
    ).toEqual([{ revision: 1 }]);
  });

  it("preserves cursor progress on reapply and rejects a stale state write", async () => {
    await roleQuery(
      "service_role",
      "update public.onlyagencija_application_retention_state set revision=1,application_after_created_at=now()-interval '31 days',application_after_id=$1,application_epoch_cutoff=now()-interval '30 days',orphan_after_name=$2,orphan_epoch_cutoff=now()-interval '30 days' where id=true and revision=0",
      [applicationId, `${orphanId}/${photoId}.webp`],
    );
    const stale = await roleQuery(
      "service_role",
      "update public.onlyagencija_application_retention_state set revision=1 where id=true and revision=0 returning id",
    );
    expect(stale.rows).toHaveLength(0);
    await database.exec(migration);
    expect(
      (
        await database.query(
          "select revision::int as revision,application_after_id,orphan_after_name from public.onlyagencija_application_retention_state",
        )
      ).rows,
    ).toEqual([
      {
        revision: 1,
        application_after_id: applicationId,
        orphan_after_name: `${orphanId}/${photoId}.webp`,
      },
    ]);
    await expect(
      roleQuery(
        "service_role",
        "update public.onlyagencija_application_retention_state set application_after_id=null where id=true",
      ),
    ).rejects.toMatchObject({ code: "23514" });
  });
});
