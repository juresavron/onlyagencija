import { describe, expect, it, vi } from "vitest";
import {
  ApplicationRetentionError,
  APPLICATION_RETENTION_CRON,
  APPLICATION_RETENTION_DAYS,
  handleApplicationWithdrawal,
  MAX_RETENTION_APPLICATIONS,
  MAX_RETENTION_ORPHAN_PHOTOS,
  MAX_RETENTION_REQUESTS,
  MAX_RETENTION_WALL_TIME_MS,
  MAX_RETENTION_APPLICATION_TIME_MS,
  APPLICATION_RETENTION_STATE_TABLE,
  APPLICATION_RETENTION_ORPHAN_RPC,
  MAX_WITHDRAWAL_BYTES,
  runApplicationRetention,
} from "./application-privacy.server";
import {
  APPLICATION_PHOTOS_BUCKET,
  APPLICATIONS_TABLE,
  ONLYAGENCIJA_SUPABASE_ORIGIN,
} from "./applications.supabase.server";
import { serveAgencyRequest } from "./production.server";

const origin = "https://onlytop-agency.worldfans.workers.dev";
const id = "11111111-1111-4111-8111-111111111111";
const secondId = "33333333-3333-4333-8333-333333333333";
const photoId = "22222222-2222-4222-8222-222222222222";
const reference = `OA-${id}`;
const email = "private@example.invalid";
const secret = "sb_secret_privacy_test_only";
const config = { url: ONLYAGENCIJA_SUPABASE_ORIGIN, secretKey: secret };
const bindings = {
  ONLYAGENCIJA_SUPABASE_URL: config.url,
  ONLYAGENCIJA_SUPABASE_SECRET_KEY: secret,
};
const photo = () => ({
  id: photoId,
  originalName: "private-portrait.png",
  contentType: "image/png",
  size: 1024,
  privatePath: `${id}/${photoId}.png`,
});
const application = () => ({ id, email, photos: [photo()] });
const payload = () => ({ reference, email, confirm: true });
const json = (body: unknown, status = 200) => Response.json(body, { status });
function request(
  body: unknown = payload(),
  headers: Record<string, string | undefined> = {},
  url = `${origin}/api/application-withdrawal`,
  method = "POST",
) {
  const allHeaders = new Headers({
    origin: new URL(url).origin,
    "content-type": "application/json",
    "sec-fetch-site": "same-origin",
  });
  for (const [name, value] of Object.entries(headers)) {
    if (value === undefined) allHeaders.delete(name);
    else allHeaders.set(name, value);
  }
  return new Request(url, {
    method,
    headers: allHeaders,
    ...(["GET", "HEAD"].includes(method)
      ? {}
      : { body: typeof body === "string" ? body : JSON.stringify(body) }),
  });
}
function mockFetch(
  callback: (url: URL, init: RequestInit) => Response | Promise<Response>,
) {
  return vi.fn(async (url: RequestInfo | URL, init: RequestInit = {}) =>
    callback(new URL(String(url)), init),
  );
}
function matchingFetch() {
  return mockFetch((url, init) =>
    init.method === "GET"
      ? json([application()])
      : url.pathname.startsWith("/storage/")
        ? json([{ name: photo().privatePath }])
        : json([{ id }]),
  );
}
async function withdraw(body: unknown = payload(), fetch = matchingFetch()) {
  return handleApplicationWithdrawal(request(body), {
    configuration: config,
    fetch,
  });
}

describe("private application withdrawal", () => {
  it("removes only the bound private photos before deleting the matched row", async () => {
    const fetch = matchingFetch();
    const response = await withdraw(payload(), fetch);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(fetch).toHaveBeenCalledTimes(3);
    const [lookupUrl, lookup] = fetch.mock.calls[0];
    const query = new URL(String(lookupUrl)).searchParams;
    expect(query.get("id")).toBe(`eq.${id}`);
    expect(query.get("reference")).toBe(`eq.${reference}`);
    expect(query.get("select")).toBe("id,email,photos");
    expect(query.get("limit")).toBe("1");
    expect(String(lookupUrl)).not.toContain(email);
    expect(lookup?.method).toBe("GET");
    const [storageUrl, storage] = fetch.mock.calls[1];
    expect(new URL(String(storageUrl)).pathname).toBe(
      `/storage/v1/object/${APPLICATION_PHOTOS_BUCKET}`,
    );
    expect(storage?.method).toBe("DELETE");
    expect(JSON.parse(String(storage?.body))).toEqual({
      prefixes: [photo().privatePath],
    });
    const [deleteUrl, deletion] = fetch.mock.calls[2];
    expect(new URL(String(deleteUrl)).pathname).toBe(
      `/rest/v1/${APPLICATIONS_TABLE}`,
    );
    expect(new URL(String(deleteUrl)).searchParams.get("photos")).toBe(
      `eq.${JSON.stringify([photo()])}`,
    );
    expect(new URL(String(deleteUrl)).searchParams.get("select")).toBe("id");
    expect(deletion?.method).toBe("DELETE");
    for (const [url, options] of fetch.mock.calls) {
      expect(new URL(String(url)).origin).toBe(ONLYAGENCIJA_SUPABASE_ORIGIN);
      expect(new Headers(options?.headers).get("apikey")).toBe(secret);
      expect(new Headers(options?.headers).has("authorization")).toBe(false);
      expect(options).toMatchObject({ redirect: "error", cache: "no-store" });
    }
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("referrer-policy")).toBe("no-referrer");
    expect(response.headers.get("x-robots-tag")).toContain("noindex");
    expect(response.headers.has("set-cookie")).toBe(false);
  });

  it("returns the same response for missing records and a wrong email without deleting", async () => {
    for (const rows of [
      [],
      [{ ...application(), email: "different@example.invalid" }],
    ]) {
      const fetch = mockFetch(() => json(rows));
      const response = await withdraw(payload(), fetch);
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({ ok: true });
      expect(fetch).toHaveBeenCalledOnce();
    }
  });

  it("normalizes only reference casing and the exact application email", async () => {
    const fetch = matchingFetch();
    const response = await withdraw(
      {
        reference: ` ${reference.toUpperCase()} `,
        email: ` ${email.toUpperCase()} `,
        confirm: true,
      },
      fetch,
    );
    expect(response.status).toBe(200);
    expect(
      new URL(String(fetch.mock.calls[0][0])).searchParams.get("reference"),
    ).toBe(`eq.${reference}`);
  });

  it.each([
    { ...payload(), reference: "OA-not-a-random-reference" },
    { ...payload(), email: "not-an-email" },
    { ...payload(), confirm: false },
    { ...payload(), confirm: "true" },
    { reference, email },
    { ...payload(), path: "other/object" },
  ])(
    "rejects malformed or unconfirmed requests before storage access",
    async (body) => {
      const fetch = matchingFetch();
      const response = await withdraw(body, fetch);
      expect(response.status).toBe(400);
      expect(await response.json()).toMatchObject({ code: "validation_error" });
      expect(fetch).not.toHaveBeenCalled();
    },
  );

  it.each([
    { origin: undefined },
    { origin: "null" },
    { origin: "https://attacker.invalid" },
    { "sec-fetch-site": "cross-site" },
    { "sec-fetch-site": "same-site" },
  ])(
    "rejects cross-origin calls before configuration or storage",
    async (headers) => {
      const fetch = matchingFetch();
      const response = await handleApplicationWithdrawal(
        request(payload(), headers),
        { fetch },
      );
      expect(response.status).toBe(403);
      expect(fetch).not.toHaveBeenCalled();
    },
  );

  it("rejects non-loopback HTTP before accessing credentials", async () => {
    const fetch = matchingFetch();
    const response = await handleApplicationWithdrawal(
      request(
        payload(),
        {},
        origin.replace("https:", "http:") + "/api/application-withdrawal",
      ),
      { fetch },
    );
    expect(response.status).toBe(403);
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each([
    "https://onlytopspain.eu",
    "https://greecefans.com",
    "https://unknown.invalid",
  ])("does not expose withdrawal on %s", async (host) => {
    const fetch = matchingFetch();
    const response = await handleApplicationWithdrawal(
      request(payload(), {}, host + "/api/application-withdrawal"),
      { fetch },
    );
    expect(response.status).toBe(404);
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each(["GET", "DELETE", "PUT"])(
    "rejects %s without storage access",
    async (method) => {
      const fetch = matchingFetch();
      const response = await handleApplicationWithdrawal(
        request(payload(), {}, undefined, method),
        { fetch },
      );
      expect(response.status).toBe(405);
      expect(response.headers.get("allow")).toBe("POST");
      expect(fetch).not.toHaveBeenCalled();
    },
  );

  it("bounds declared and actual body size, including a streaming body", async () => {
    const fetch = matchingFetch();
    const declared = await handleApplicationWithdrawal(
      request({}, { "content-length": String(MAX_WITHDRAWAL_BYTES + 1) }),
      { fetch },
    );
    expect(declared.status).toBe(413);
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new Uint8Array(MAX_WITHDRAWAL_BYTES + 1));
        controller.close();
      },
    });
    const streaming = new Request(`${origin}/api/application-withdrawal`, {
      method: "POST",
      headers: { origin, "content-type": "application/json" },
      body,
      duplex: "half",
    } as RequestInit & { duplex: "half" });
    expect(
      (await handleApplicationWithdrawal(streaming, { fetch })).status,
    ).toBe(413);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejects non-JSON and malformed JSON without storage calls", async () => {
    const fetch = matchingFetch();
    expect(
      (
        await handleApplicationWithdrawal(
          request(payload(), { "content-type": "text/plain" }),
          { fetch },
        )
      ).status,
    ).toBe(415);
    expect(
      (await handleApplicationWithdrawal(request("{broken"), { fetch })).status,
    ).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each([
    "https://other.supabase.co",
    `${ONLYAGENCIJA_SUPABASE_ORIGIN}/path`,
    `${ONLYAGENCIJA_SUPABASE_ORIGIN}?key=secret`,
    "https://user:password@twdsyvypmqyjsrxjrzih.supabase.co",
  ])(
    "never forwards the server key to invalid configuration %s",
    async (url) => {
      const fetch = matchingFetch();
      const response = await handleApplicationWithdrawal(request(), {
        configuration: { url, secretKey: secret },
        fetch,
      });
      expect(response.status).toBe(503);
      expect(await response.text()).not.toContain(secret);
      expect(fetch).not.toHaveBeenCalled();
    },
  );

  it.each([
    { ...photo(), privatePath: `other/${photoId}.png` },
    { ...photo(), privatePath: `${id}/../private.png` },
    { ...photo(), privatePath: `${id}/${photoId}.jpg` },
    { ...photo(), id: secondId },
  ])(
    "rejects storage metadata outside the application/photo UUID boundary",
    async (badPhoto) => {
      const fetch = mockFetch(() =>
        json([{ ...application(), photos: [badPhoto] }]),
      );
      const response = await withdraw(payload(), fetch);
      expect(response.status).toBe(503);
      expect(fetch).toHaveBeenCalledOnce();
    },
  );

  it("keeps the row for retry if private object deletion fails", async () => {
    let storageFails = true;
    const fetch = mockFetch((url, init) => {
      if (init.method === "GET") return json([application()]);
      if (url.pathname.startsWith("/storage/"))
        return json([], storageFails ? 503 : 200);
      return json([{ id }]);
    });
    expect((await withdraw(payload(), fetch)).status).toBe(503);
    expect(
      fetch.mock.calls.filter(
        ([url, init]) =>
          init?.method === "DELETE" && String(url).includes("/rest/"),
      ),
    ).toHaveLength(0);
    storageFails = false;
    expect((await withdraw(payload(), fetch)).status).toBe(200);
  });

  it("retries safely after objects were removed but row deletion failed", async () => {
    let rowFails = true;
    const fetch = mockFetch((url, init) => {
      if (init.method === "GET") return json([application()]);
      if (url.pathname.startsWith("/storage/")) return json([]);
      return rowFails ? json({}, 503) : json([{ id }]);
    });
    expect((await withdraw(payload(), fetch)).status).toBe(503);
    rowFails = false;
    expect((await withdraw(payload(), fetch)).status).toBe(200);
  });

  it("does not claim completion for a changed record that still matches", async () => {
    const fetch = mockFetch((_, init) =>
      init.method === "GET" ? json([application()]) : json([]),
    );
    const response = await withdraw(payload(), fetch);
    expect(response.status).toBe(503);
    expect(fetch).toHaveBeenCalledTimes(4);
  });

  it("accepts a concurrent completed deletion and skips storage for records without photos", async () => {
    let reads = 0;
    const fetch = mockFetch((_, init) => {
      if (init.method === "GET")
        return json(++reads === 1 ? [{ ...application(), photos: [] }] : []);
      return json([]);
    });
    const response = await withdraw(payload(), fetch);
    expect(response.status).toBe(200);
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(
      fetch.mock.calls.some(([url]) => String(url).includes("/storage/")),
    ).toBe(false);
  });

  it("fails closed on redirect responses and oversized service responses", async () => {
    for (const response of [
      new Response(null, {
        status: 302,
        headers: { location: "https://evil.invalid" },
      }),
      new Response("[]", { headers: { "content-length": String(600 * 1024) } }),
    ]) {
      const fetch = mockFetch(() => response);
      expect((await withdraw(payload(), fetch)).status).toBe(503);
      expect(fetch).toHaveBeenCalledOnce();
    }
  });

  it("retains the raw legacy service key only in the trusted server request", async () => {
    const legacy = "header.payload.signature";
    const fetch = mockFetch(() => json([]));
    const response = await handleApplicationWithdrawal(request(), {
      configuration: { ...config, secretKey: legacy },
      fetch,
    });
    expect(response.status).toBe(200);
    expect(
      new Headers(fetch.mock.calls[0][1]?.headers).get("authorization"),
    ).toBe(`Bearer ${legacy}`);
    expect(await response.text()).not.toContain(legacy);
  });
});

describe("bounded thirty-day application retention", () => {
  const now = new Date("2026-12-06T03:15:00.000Z");
  const cutoff = "2026-11-06T03:15:00.000Z";
  const expired = () => ({ id, photos: [photo()], created_at: cutoff });
  const emptyState = () => ({
    id: true,
    revision: 0,
    application_after_created_at: null as string | null,
    application_after_id: null as string | null,
    application_epoch_cutoff: null as string | null,
    orphan_after_name: null as string | null,
    orphan_epoch_cutoff: null as string | null,
  });
  function retentionFetch(
    callback: (url: URL, init: RequestInit) => Response | Promise<Response>,
    orphans: string[] = [],
  ) {
    const state = emptyState();
    return mockFetch((url, init) => {
      if (url.pathname === `/rest/v1/${APPLICATION_RETENTION_STATE_TABLE}`) {
        if (init.method === "GET") return json([{ ...state }]);
        const body = JSON.parse(String(init.body));
        Object.assign(state, body);
        return json([{ id: true, revision: state.revision }]);
      }
      if (url.pathname === `/rest/v1/rpc/${APPLICATION_RETENTION_ORPHAN_RPC}`) {
        const body = JSON.parse(String(init.body));
        return json(
          orphans
            .filter((name) => body.p_after === null || name > body.p_after)
            .slice(0, body.p_limit)
            .map((name) => ({ name })),
        );
      }
      return callback(url, init);
    });
  }
  const applicationRead = (fetch: ReturnType<typeof mockFetch>) =>
    fetch.mock.calls.find(
      ([url, init]) =>
        new URL(String(url)).pathname === `/rest/v1/${APPLICATIONS_TABLE}` &&
        init?.method === "GET",
    )!;
  const applicationDelete = (fetch: ReturnType<typeof mockFetch>) =>
    fetch.mock.calls.find(
      ([url, init]) =>
        new URL(String(url)).pathname === `/rest/v1/${APPLICATIONS_TABLE}` &&
        init?.method === "DELETE",
    )!;
  const stateWrites = (fetch: ReturnType<typeof mockFetch>) =>
    fetch.mock.calls
      .filter(
        ([url, init]) =>
          new URL(String(url)).pathname ===
            `/rest/v1/${APPLICATION_RETENTION_STATE_TABLE}` &&
          init?.method === "PATCH",
      )
      .map(([, init]) => JSON.parse(String(init?.body)));

  it("selects expired records across all statuses and deletes photos first", async () => {
    const fetch = retentionFetch((url, init) =>
      init.method === "GET"
        ? json([expired()])
        : url.pathname.startsWith("/storage/")
          ? json([])
          : json([{ id }]),
    );
    await expect(
      runApplicationRetention(bindings, { now, fetch }),
    ).resolves.toMatchObject({ selected: 1, deleted: 1, failed: 0 });
    const query = new URL(String(applicationRead(fetch)[0])).searchParams;
    expect(APPLICATION_RETENTION_DAYS).toBe(30);
    expect(APPLICATION_RETENTION_CRON).toBe("15 * * * *");
    expect(query.get("created_at")).toBe(`lte.${cutoff}`);
    expect(query.get("order")).toBe("created_at.asc,id.asc");
    expect(query.get("limit")).toBe(String(MAX_RETENTION_APPLICATIONS + 1));
    expect(query.get("select")).toBe("id,photos,created_at");
    expect(query.has("status")).toBe(false);
    expect(
      new URL(String(applicationDelete(fetch)[0])).searchParams.get(
        "created_at",
      ),
    ).toBe(`lte.${cutoff}`);
  });

  it("keeps an unchanged cutoff and snapshot when a row changes during deletion", async () => {
    const fetch = retentionFetch((_, init) =>
      init.method === "GET" ? json([expired()]) : json([]),
    );
    await expect(
      runApplicationRetention(bindings, { now, fetch }),
    ).resolves.toMatchObject({ selected: 1, deleted: 0, failed: 0 });
    const deletion = new URL(String(applicationDelete(fetch)[0]));
    expect(deletion.searchParams.get("created_at")).toBe(`lte.${cutoff}`);
    expect(deletion.searchParams.get("photos")).toBe(
      `eq.${JSON.stringify([photo()])}`,
    );
  });

  it("refuses unexpectedly unexpired rows before deleting any photo", async () => {
    const fetch = retentionFetch(() =>
      json([{ ...expired(), created_at: "2026-11-06T03:15:00.001Z" }]),
    );
    await expect(
      runApplicationRetention(bindings, { now, fetch }),
    ).rejects.toMatchObject({ result: { selected: 0, deleted: 0, failed: 1 } });
    expect(applicationDelete(fetch)).toBeUndefined();
  });

  it("continues independent deletions after a partial failure and reports only counts", async () => {
    const fetch = retentionFetch((url, init) => {
      if (init.method === "GET")
        return json([
          expired(),
          { id: secondId, photos: [], created_at: cutoff },
        ]);
      if (url.pathname.startsWith("/storage/")) return json({}, 503);
      return json([{ id: secondId }]);
    });
    const result = runApplicationRetention(bindings, { now, fetch });
    await expect(result).rejects.toBeInstanceOf(ApplicationRetentionError);
    await expect(result).rejects.toMatchObject({
      result: { selected: 2, deleted: 1, failed: 1 },
    });
    await expect(result).rejects.not.toThrow(id);
    expect(stateWrites(fetch)[0].last_result).toMatchObject({
      selected: 2,
      deleted: 1,
      failed: 1,
    });
  });

  it("rejects a service response exceeding the declared batch bound", async () => {
    const fetch = retentionFetch(() =>
      json(Array.from({ length: MAX_RETENTION_APPLICATIONS + 2 }, expired)),
    );
    await expect(
      runApplicationRetention(bindings, { now, fetch }),
    ).rejects.toThrow();
    expect(applicationDelete(fetch)).toBeUndefined();
  });

  it("keeps progressing past failed oldest records and retries them after cursor wrap", async () => {
    const records = Array.from({ length: 31 }, (_, index) => ({
      id: `44444444-4444-4444-8444-${String(index).padStart(12, "0")}`,
      photos: [],
      created_at: cutoff,
    }));
    const removed = new Set<string>();
    const attempts: string[] = [];
    const fetch = retentionFetch((url, init) => {
      if (init.method === "GET") {
        const after = url.searchParams
          .get("or")
          ?.match(/id\.gt\.([a-f0-9-]{36})/)?.[1];
        return json(
          records
            .filter(
              (record) =>
                !removed.has(record.id) && (!after || record.id > after),
            )
            .slice(0, MAX_RETENTION_APPLICATIONS + 1),
        );
      }
      const current = url.searchParams.get("id")!.slice(3);
      attempts.push(current);
      if (records.slice(0, 15).some((record) => record.id === current))
        return json({}, 503);
      removed.add(current);
      return json([{ id: current }]);
    });
    await expect(
      runApplicationRetention(bindings, { now, fetch }),
    ).rejects.toMatchObject({
      result: { selected: 15, failed: 15, applicationBacklog: true },
    });
    expect(stateWrites(fetch)[0].application_after_id).toBe(records[14].id);
    await expect(
      runApplicationRetention(bindings, { now, fetch }),
    ).resolves.toMatchObject({
      selected: 15,
      deleted: 15,
      applicationBacklog: true,
    });
    await expect(
      runApplicationRetention(bindings, { now, fetch }),
    ).resolves.toMatchObject({
      selected: 1,
      deleted: 1,
      applicationBacklog: false,
    });
    expect(stateWrites(fetch)[2].application_after_id).toBeNull();
    await expect(
      runApplicationRetention(bindings, { now, fetch }),
    ).rejects.toBeInstanceOf(ApplicationRetentionError);
    expect(attempts.filter((value) => value === records[0].id)).toHaveLength(2);
    expect(removed.size).toBe(16);
  });

  it("removes expired orphan paths only through the bound Storage API", async () => {
    const path = `${secondId}/${photoId}.jpg`;
    const fetch = retentionFetch(
      (url, init) => (init.method === "GET" ? json([]) : json([])),
      [path],
    );
    const result = await runApplicationRetention(bindings, { now, fetch });
    expect(result).toMatchObject({
      orphanSelected: 1,
      orphanDeleted: 1,
      orphanFailed: 0,
    });
    const rpc = fetch.mock.calls.find(([url]) =>
      String(url).includes(`/rpc/${APPLICATION_RETENTION_ORPHAN_RPC}`),
    )!;
    expect(JSON.parse(String(rpc[1]?.body))).toEqual({
      p_cutoff: cutoff,
      p_limit: MAX_RETENTION_ORPHAN_PHOTOS + 1,
      p_after: null,
    });
    const removal = fetch.mock.calls.find(([url]) =>
      String(url).includes("/storage/v1/object/"),
    )!;
    expect(JSON.parse(String(removal[1]?.body))).toEqual({ prefixes: [path] });
    expect(stateWrites(fetch)[0].last_result.orphanDeleted).toBe(1);
    expect(applicationDelete(fetch)).toBeUndefined();
  });

  it("freezes an epoch cutoff so continuous new expiry cannot postpone failure retries", async () => {
    const records = Array.from({ length: 16 }, (_, index) => ({
      id: `88888888-8888-4888-8888-${String(index).padStart(12, "0")}`,
      photos: [],
      created_at: cutoff,
    }));
    const removed = new Set<string>();
    const attempts: string[] = [];
    const fetch = retentionFetch((url, init) => {
      if (init.method === "GET") {
        const after = url.searchParams
          .get("or")
          ?.match(/id\.gt\.([a-f0-9-]{36})/)?.[1];
        const until = Date.parse(url.searchParams.get("created_at")!.slice(4));
        return json(
          records
            .filter(
              (record) =>
                !removed.has(record.id) &&
                Date.parse(record.created_at) <= until &&
                (!after || record.id > after),
            )
            .slice(0, MAX_RETENTION_APPLICATIONS + 1),
        );
      }
      const current = url.searchParams.get("id")!.slice(3);
      attempts.push(current);
      if (records.slice(0, 15).some((record) => record.id === current))
        return json({}, 503);
      removed.add(current);
      return json([{ id: current }]);
    });
    await expect(
      runApplicationRetention(bindings, { now, fetch }),
    ).rejects.toBeInstanceOf(ApplicationRetentionError);
    expect(stateWrites(fetch)[0].application_epoch_cutoff).toBe(cutoff);
    records.push(
      ...Array.from({ length: 100 }, (_, index) => ({
        id: `99999999-9999-4999-8999-${String(index).padStart(12, "0")}`,
        photos: [],
        created_at: "2026-11-06T03:45:00.000Z",
      })),
    );
    await expect(
      runApplicationRetention(bindings, {
        now: new Date(now.getTime() + 3_600_000),
        fetch,
      }),
    ).resolves.toMatchObject({
      selected: 1,
      deleted: 1,
      applicationBacklog: false,
    });
    const reads = fetch.mock.calls.filter(
      ([url, init]) =>
        new URL(String(url)).pathname === `/rest/v1/${APPLICATIONS_TABLE}` &&
        init?.method === "GET",
    );
    expect(new URL(String(reads[1][0])).searchParams.get("created_at")).toBe(
      `lte.${cutoff}`,
    );
    expect(stateWrites(fetch)[1].application_epoch_cutoff).toBeNull();
    await expect(
      runApplicationRetention(bindings, {
        now: new Date(now.getTime() + 7_200_000),
        fetch,
      }),
    ).rejects.toBeInstanceOf(ApplicationRetentionError);
    expect(attempts.filter((value) => value === records[0].id)).toHaveLength(2);
  });

  it("rejects malformed or repeated orphan names before Storage deletion", async () => {
    for (const paths of [
      [`../${photoId}.png`],
      [photo().privatePath, photo().privatePath],
    ]) {
      const fetch = retentionFetch(() => json([]), paths);
      await expect(
        runApplicationRetention(bindings, { now, fetch }),
      ).rejects.toMatchObject({ result: { orphanFailed: 1 } });
      expect(
        fetch.mock.calls.some(([url]) =>
          String(url).includes("/storage/v1/object/"),
        ),
      ).toBe(false);
    }
  });

  it("advances orphan backlog after uncertain removal and retries failed paths on wrap", async () => {
    const paths = Array.from(
      { length: MAX_RETENTION_ORPHAN_PHOTOS + 1 },
      (_, index) =>
        `55555555-5555-4555-8555-${String(index).padStart(12, "0")}/${photoId}.webp`,
    );
    let fail = true;
    const attempted: string[][] = [];
    const fetch = retentionFetch((url, init) => {
      if (init.method === "GET") return json([]);
      attempted.push(JSON.parse(String(init.body)).prefixes);
      return json([], fail ? 503 : 200);
    }, paths);
    await expect(
      runApplicationRetention(bindings, { now, fetch }),
    ).rejects.toMatchObject({
      result: { orphanFailed: 100, orphanBacklog: true },
    });
    expect(stateWrites(fetch)[0].orphan_after_name).toBe(paths[99]);
    fail = false;
    await expect(
      runApplicationRetention(bindings, {
        now: new Date(now.getTime() + 3_600_000),
        fetch,
      }),
    ).resolves.toMatchObject({ orphanDeleted: 1, orphanBacklog: false });
    const rpcCalls = fetch.mock.calls.filter(([url]) =>
      String(url).includes(`/rpc/${APPLICATION_RETENTION_ORPHAN_RPC}`),
    );
    expect(JSON.parse(String(rpcCalls[1][1]?.body)).p_cutoff).toBe(cutoff);
    expect(stateWrites(fetch)[1].orphan_after_name).toBeNull();
    await runApplicationRetention(bindings, { now, fetch });
    expect(attempted[2]).toContain(paths[0]);
  });

  it("bounds the worst-case run to fewer than forty outbound requests", async () => {
    const records = Array.from(
      { length: MAX_RETENTION_APPLICATIONS },
      (_, index) => {
        const current = `66666666-6666-4666-8666-${String(index).padStart(12, "0")}`;
        return {
          id: current,
          photos: [{ ...photo(), privatePath: `${current}/${photoId}.png` }],
          created_at: cutoff,
        };
      },
    );
    const paths = Array.from(
      { length: MAX_RETENTION_ORPHAN_PHOTOS },
      (_, index) =>
        `77777777-7777-4777-8777-${String(index).padStart(12, "0")}/${photoId}.png`,
    );
    const fetch = retentionFetch(
      (url, init) =>
        init.method === "GET"
          ? json(records)
          : url.pathname.startsWith("/storage/")
            ? json([])
            : json([{ id: url.searchParams.get("id")!.slice(3) }]),
      paths,
    );
    const result = await runApplicationRetention(bindings, { now, fetch });
    expect(result).toMatchObject({
      deleted: 15,
      orphanDeleted: 100,
      requests: 35,
    });
    expect(fetch.mock.calls.length).toBeLessThan(MAX_RETENTION_REQUESTS);
  });

  it("reserves time to persist progress and expose an interrupted run", async () => {
    let time = 0;
    const fetch = retentionFetch((url, init) => {
      if (init.method === "GET")
        return json([
          expired(),
          { id: secondId, photos: [], created_at: cutoff },
        ]);
      if (url.pathname.startsWith("/storage/"))
        time = MAX_RETENTION_WALL_TIME_MS - 9_999;
      return json([]);
    });
    await expect(
      runApplicationRetention(bindings, { now, fetch, clock: () => time }),
    ).rejects.toMatchObject({
      result: {
        selected: 1,
        failed: 1,
        timedOut: true,
        applicationBacklog: true,
        orphanBacklog: true,
      },
    });
    expect(applicationDelete(fetch)).toBeUndefined();
    expect(stateWrites(fetch)[0]).toMatchObject({
      application_after_id: id,
      last_result: { timedOut: true },
    });
  });

  it("does not clean anything if retention state is unavailable", async () => {
    const fetch = mockFetch(() => json({}, 503));
    await expect(
      runApplicationRetention(bindings, { now, fetch }),
    ).rejects.toThrow();
    expect(fetch).toHaveBeenCalledOnce();
    expect(fetch.mock.calls[0][1]?.method).toBe("GET");
  });

  it("reserves an orphan cleanup opportunity during recurring slow application failures", async () => {
    let time = 0;
    const records = [id, secondId].map((current) => ({
      id: current,
      photos: [{ ...photo(), privatePath: `${current}/${photoId}.png` }],
      created_at: cutoff,
    }));
    const path = `aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa/${photoId}.webp`;
    const orphanAttempts: string[][] = [];
    const fetch = retentionFetch(
      (url, init) => {
        if (init.method === "GET") {
          const after = url.searchParams
            .get("or")
            ?.match(/id\.gt\.([a-f0-9-]{36})/)?.[1];
          return json(records.filter((record) => !after || record.id > after));
        }
        const prefixes = JSON.parse(String(init.body)).prefixes;
        if (prefixes?.includes(path)) orphanAttempts.push(prefixes);
        else time += MAX_RETENTION_APPLICATION_TIME_MS + 1;
        return json([]);
      },
      [path],
    );
    for (let attempt = 0; attempt < 2; attempt++) {
      await expect(
        runApplicationRetention(bindings, { now, fetch, clock: () => time }),
      ).rejects.toMatchObject({
        result: {
          failed: 1,
          orphanDeleted: 1,
          orphanBacklog: false,
          timedOut: true,
        },
      });
    }
    expect(orphanAttempts).toHaveLength(2);
    expect(
      stateWrites(fetch).every(
        (state) => state.last_result.orphanDeleted === 1,
      ),
    ).toBe(true);
  });

  it("never forwards a secret outside the dedicated project or runs without it", async () => {
    const fetch = matchingFetch();
    await expect(
      runApplicationRetention(
        {
          ONLYAGENCIJA_SUPABASE_SECRET_KEY: secret,
          ONLYAGENCIJA_SUPABASE_URL: "https://other.supabase.co",
        },
        { now, fetch },
      ),
    ).rejects.toThrow();
    await expect(runApplicationRetention({}, { now, fetch })).rejects.toThrow();
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe("withdrawal production perimeter", () => {
  it("routes only a central POST and returns private response headers", async () => {
    const render = vi.fn(() => json({ ok: true }));
    const response = await serveAgencyRequest(request(), render);
    expect(render).toHaveBeenCalledOnce();
    expect(response.headers.get("referrer-policy")).toBe("no-referrer");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("x-robots-tag")).toContain("noindex");
  });

  it("blocks method, country-host and encoded-alias bypasses before rendering", async () => {
    const render = vi.fn(() => json({ ok: true }));
    expect(
      (
        await serveAgencyRequest(
          request(undefined, {}, undefined, "GET"),
          render,
        )
      ).status,
    ).toBe(405);
    for (const url of [
      "https://onlytopspain.eu/api/application-withdrawal",
      `${origin}/%61pi/application-withdrawal`,
      `${origin}//api/application-withdrawal`,
    ])
      expect(
        (await serveAgencyRequest(request(payload(), {}, url), render)).status,
      ).toBe(404);
    expect(render).not.toHaveBeenCalled();
  });
});
