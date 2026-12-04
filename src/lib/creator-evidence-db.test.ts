import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const db = new PGlite();
const check = {
  sourceUrl: "https://onlyfans.com/ana",
  checkedAt: "2020-01-01T00:00:00.000Z",
};
const allChecks = {
  identity: check,
  price: check,
  freeTrial: check,
  responseTime: check,
  location: { ...check, countryBasis: "residency", countryCode: "HR" },
};

beforeAll(async () => {
  await db.exec(`create table public.creators (
    id text primary key default 'ana', name text default 'Ana', age integer default 21, image text default '',
    handle text default 'ana', profile_url text default 'https://onlyfans.com/ana', instagram text default '', tiktok text default '', telegram text default '',
    city text default 'Zagreb', city_slug text default 'zagreb', site_id text default 'hr', price numeric default 9.99, price_full numeric,
    free_trial boolean default true, response_time text default '< 24h', verified boolean default true
  );`);
  await db.exec(
    readFileSync(
      new URL(
        "../../supabase/migrations/20261023165118_creator_fact_evidence.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
});
beforeEach(async () => {
  await db.exec("truncate public.creators");
});
afterAll(async () => {
  await db.close();
});

describe("database evidence enforcement", () => {
  it("defaults existing/new facts to unverified without rewriting the legacy flag", async () => {
    const result = await db.query<{ fact_evidence: object; verified: boolean }>(
      "insert into creators default values returning fact_evidence, verified",
    );
    expect(result.rows[0]).toEqual({ fact_evidence: {}, verified: true });
  });

  it("rejects unrelated sources, future dates and invented country codes at the server", async () => {
    for (const evidence of [
      { identity: { ...check, sourceUrl: "https://onlyfans.com/someoneelse" } },
      { price: { ...check, checkedAt: "2099-01-01T00:00:00Z" } },
      {
        location: { ...check, countryBasis: "nationality", countryCode: "ZZ" },
      },
    ]) {
      await expect(
        db.query("insert into creators (fact_evidence) values ($1::jsonb)", [
          JSON.stringify(evidence),
        ]),
      ).rejects.toThrow();
    }
  });

  it("keeps valid independent checks but invalidates changed facts for every writer", async () => {
    await db.query("insert into creators (fact_evidence) values ($1::jsonb)", [
      JSON.stringify(allChecks),
    ]);
    const result = await db.query<{ fact_evidence: typeof allChecks }>(
      "update creators set price = 12, free_trial = false returning fact_evidence",
    );
    expect(result.rows[0].fact_evidence).toEqual({
      identity: check,
      responseTime: check,
      location: allChecks.location,
    });
    const sourceEdit = await db.query<{
      fact_evidence: object;
      verified: boolean;
    }>(
      "update creators set profile_url = 'https://onlyfans.com/new' returning fact_evidence, verified",
    );
    expect(sourceEdit.rows[0]).toEqual({ fact_evidence: {}, verified: true });
  });

  it("allows a fresh separate check after a changed detail has been saved", async () => {
    await db.query("insert into creators (fact_evidence) values ($1::jsonb)", [
      JSON.stringify(allChecks),
    ]);
    await db.exec(
      "update creators set city = 'Split', city_slug = 'split', response_time = '< 12h'",
    );
    const result = await db.query<{ fact_evidence: typeof allChecks }>(
      "update creators set fact_evidence = $1::jsonb returning fact_evidence",
      [JSON.stringify(allChecks)],
    );
    expect(result.rows[0].fact_evidence).toEqual(allChecks);
  });
});
