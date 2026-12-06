import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, afterAll, beforeEach, describe, expect, it } from "vitest";
import { emptyBlogDocument } from "./contracts";
const migration = readFileSync(
  new URL(
    "../../../supabase/migrations/20261206133856_onlyagencija_blog_cms.sql",
    import.meta.url,
  ),
  "utf8",
);
const database = new PGlite();
const actor = "22222222-2222-4222-8222-222222222222";
async function role<T>(name: string, sql: string, values: unknown[] = []) {
  await database.exec(`set role ${name}`);
  try {
    return await database.query<T>(sql, values);
  } finally {
    await database.exec("reset role");
  }
}
async function insert(slug = "weekly-plan", market = "spain") {
  const draft = {
    ...emptyBlogDocument(market as "spain"),
    slug,
    title: "Initial draft",
  };
  const result = await role<{ id: string }>(
    "service_role",
    "insert into public.onlyagencija_blog_posts(market,slug,draft,updated_by) values($1,$2,$3::jsonb,$4) returning id",
    [market, slug, JSON.stringify(draft), actor],
  );
  return result.rows[0].id;
}
beforeAll(async () => {
  await database.exec(
    "create role anon; create role authenticated; create role service_role bypassrls;",
  );
  await database.exec(migration);
}, 20000);
beforeEach(async () => {
  await database.exec("reset role; truncate public.onlyagencija_blog_posts;");
});
afterAll(async () => {
  await database.close();
});
describe("private article snapshot migration", () => {
  it("denies browser roles every table operation and gives service only necessary privileges", async () => {
    for (const name of ["anon", "authenticated"])
      await expect(
        role(name, "select * from public.onlyagencija_blog_posts"),
      ).rejects.toMatchObject({ code: "42501" });
    const metadata = (
      await database.query(
        "select relrowsecurity from pg_class where oid='public.onlyagencija_blog_posts'::regclass",
      )
    ).rows[0];
    expect(metadata).toEqual({ relrowsecurity: true });
    await insert();
    await expect(
      role("service_role", "delete from public.onlyagencija_blog_posts"),
    ).rejects.toMatchObject({ code: "42501" });
    expect(
      (
        await database.query(
          "select prosecdef,proconfig from pg_proc where oid='public.onlyagencija_blog_revision()'::regprocedure",
        )
      ).rows[0],
    ).toEqual({ prosecdef: false, proconfig: ["search_path=pg_catalog"] });
  });
  it("keeps drafts separate and preserves live timestamps through save/unpublish/republish", async () => {
    const id = await insert();
    await role(
      "service_role",
      "update public.onlyagencija_blog_posts set published=draft,revision=1 where id=$1",
      [id],
    );
    const first = (
      await database.query<{ published_at: Date; published_updated_at: Date }>(
        "select published_at,published_updated_at from public.onlyagencija_blog_posts where id=$1",
        [id],
      )
    ).rows[0];
    await role(
      "service_role",
      "update public.onlyagencija_blog_posts set draft=jsonb_set(draft,'{title}','\"Private revision\"'),revision=2 where id=$1",
      [id],
    );
    const draft = (
      await database.query<{
        draft: string;
        live: string;
        published_at: Date;
        published_updated_at: Date;
        published_revision: number;
      }>(
        "select draft->>'title' as draft,published->>'title' as live,published_at,published_updated_at,published_revision::int from public.onlyagencija_blog_posts where id=$1",
        [id],
      )
    ).rows[0];
    expect(draft).toMatchObject({
      draft: "Private revision",
      live: "Initial draft",
      published_revision: 1,
    });
    expect(draft.published_at).toEqual(first.published_at);
    expect(draft.published_updated_at).toEqual(first.published_updated_at);
    await role(
      "service_role",
      "update public.onlyagencija_blog_posts set published=null,revision=3 where id=$1",
      [id],
    );
    expect(
      (
        await database.query(
          "select published,published_revision,published_at from public.onlyagencija_blog_posts where id=$1",
          [id],
        )
      ).rows[0],
    ).toEqual({
      published: null,
      published_revision: null,
      published_at: first.published_at,
    });
    await role(
      "service_role",
      "update public.onlyagencija_blog_posts set published=draft,revision=4 where id=$1",
      [id],
    );
    const next = (
      await database.query<{
        title: string;
        published_at: Date;
        published_updated_at: Date;
        published_revision: number;
      }>(
        "select published->>'title' as title,published_at,published_updated_at,published_revision::int from public.onlyagencija_blog_posts where id=$1",
        [id],
      )
    ).rows[0];
    expect(next.title).toBe("Private revision");
    expect(next.published_at).toEqual(first.published_at);
    expect(next.published_revision).toBe(4);
    expect(next.published_updated_at.getTime()).toBeGreaterThanOrEqual(
      first.published_updated_at.getTime(),
    );
  });
  it("requires exact revisions, rejects stale writes and keeps article addresses immutable", async () => {
    const id = await insert();
    await expect(
      role(
        "service_role",
        "update public.onlyagencija_blog_posts set revision=2 where id=$1",
        [id],
      ),
    ).rejects.toMatchObject({ code: "23514" });
    await role(
      "service_role",
      "update public.onlyagencija_blog_posts set revision=1 where id=$1 and revision=0",
      [id],
    );
    expect(
      (
        await role(
          "service_role",
          "update public.onlyagencija_blog_posts set revision=1 where id=$1 and revision=0 returning id",
          [id],
        )
      ).rows,
    ).toHaveLength(0);
    await expect(
      role(
        "service_role",
        "update public.onlyagencija_blog_posts set slug='changed-url',revision=2 where id=$1",
        [id],
      ),
    ).rejects.toMatchObject({ code: "23514" });
    await expect(
      role(
        "service_role",
        "update public.onlyagencija_blog_posts set market='poland',revision=2 where id=$1",
        [id],
      ),
    ).rejects.toMatchObject({ code: "23514" });
  });
  it("makes published translation groups unique per market and preserves state on reapply", async () => {
    const first = await insert();
    const second = await insert("another-plan");
    await role(
      "service_role",
      "update public.onlyagencija_blog_posts set published=jsonb_set(draft,'{translationKey}','\"weekly-plan\"'),revision=1 where id=$1",
      [first],
    );
    await expect(
      role(
        "service_role",
        "update public.onlyagencija_blog_posts set published=jsonb_set(draft,'{translationKey}','\"weekly-plan\"'),revision=1 where id=$1",
        [second],
      ),
    ).rejects.toMatchObject({ code: "23505" });
    await database.exec(migration);
    expect(
      (
        await database.query(
          "select count(*)::int as count from public.onlyagencija_blog_posts",
        )
      ).rows[0],
    ).toEqual({ count: 2 });
  });
});
