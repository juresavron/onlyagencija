import { describe, expect, it, vi } from "vitest";
import {
  APPLICATION_PHOTOS_BUCKET,
  APPLICATIONS_TABLE,
  createSupabaseApplicationStore,
  ONLYAGENCIJA_SUPABASE_ORIGIN,
} from "./applications.supabase.server";
import {
  applicationStorageConfiguration,
  createApplicationRecord,
  DEFAULT_APPLICATIONS_PATH,
  handleApplicationRequest,
} from "./applications.server";
import { applicationSchema } from "./applications.schema";
import { photoFixture } from "./application-photo-fixtures";
import { validateApplicationPhotos } from "./application-photo-validation.server";

const input = {
  name: "Private Application",
  email: "private@example.invalid",
  market: "spain",
  consent: true,
};
const newSecret = "sb_secret_unit_test_only";
const legacySecret =
  "eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoic2VydmljZV9yb2xlIn0.c2lnbmF0dXJl";
const record = () => createApplicationRecord(applicationSchema.parse(input));
function fetchMock(
  callback?: (url: string, init?: RequestInit) => Promise<Response>,
) {
  return vi.fn(async (url: RequestInfo | URL, init?: RequestInit) =>
    callback
      ? callback(String(url), init)
      : new Response(null, { status: 201 }),
  );
}
function store(fetch: typeof globalThis.fetch, secretKey = newSecret) {
  return createSupabaseApplicationStore({
    url: ONLYAGENCIJA_SUPABASE_ORIGIN,
    secretKey,
    fetch,
  });
}
function multipart() {
  const form = new FormData();
  form.set("application", JSON.stringify(input));
  form.append("photos", photoFixture("png"));
  return new Request("https://agency.example/api/applications", {
    method: "POST",
    body: form,
  });
}

describe("private Supabase application store", () => {
  it("maps only application fields to the dedicated authenticated table", async () => {
    const fetch = fetchMock();
    const application = record();
    await store(fetch).save(application);
    expect(fetch).toHaveBeenCalledOnce();
    const [url, options] = fetch.mock.calls[0];
    expect(String(url)).toBe(
      `${ONLYAGENCIJA_SUPABASE_ORIGIN}/rest/v1/${APPLICATIONS_TABLE}`,
    );
    const headers = new Headers(options?.headers);
    expect(headers.get("apikey")).toBe(newSecret);
    expect(headers.get("authorization")).toBeNull();
    expect(headers.get("prefer")).toBe("return=minimal");
    expect(options).toMatchObject({
      method: "POST",
      redirect: "error",
      cache: "no-store",
    });
    expect(JSON.parse(String(options?.body))).toEqual({
      id: application.reference.slice(3),
      reference: application.reference,
      status: "new",
      created_at: application.createdAt,
      name: input.name,
      email: input.email,
      market: input.market,
      profile_url: null,
      message: null,
      consent: true,
      photos: [],
    });
  });

  it.each([newSecret, "opaque-proxy-key-binding"])(
    "keeps new or opaque API keys intact without forcing a JWT Bearer header",
    async (secret) => {
      const fetch = fetchMock();
      await store(fetch, secret).save(record());
      const headers = new Headers(fetch.mock.calls[0][1]?.headers);
      expect(headers.get("apikey")).toBe(secret);
      expect(headers.has("authorization")).toBe(false);
    },
  );

  it("also sends a raw legacy service-role JWT as Bearer, without decoding it", async () => {
    const fetch = fetchMock();
    await store(fetch, legacySecret).save(record());
    const headers = new Headers(fetch.mock.calls[0][1]?.headers);
    expect(headers.get("apikey")).toBe(legacySecret);
    expect(headers.get("authorization")).toBe(`Bearer ${legacySecret}`);
  });

  it.each([
    "https://vywdpokjengptbubldns.supabase.co",
    "https://twdsyvypmqyjsrxjrzih.supabase.co.evil.invalid",
    "http://twdsyvypmqyjsrxjrzih.supabase.co",
    `${ONLYAGENCIJA_SUPABASE_ORIGIN}/other-path`,
    `${ONLYAGENCIJA_SUPABASE_ORIGIN}?leak=true`,
    "https://user:password@twdsyvypmqyjsrxjrzih.supabase.co",
  ])(
    "rejects unexpected project origins or URL components before any request",
    (url) => {
      const fetch = fetchMock();
      expect(() =>
        createSupabaseApplicationStore({ url, secretKey: newSecret, fetch }),
      ).toThrow("configuration is invalid");
      expect(fetch).not.toHaveBeenCalled();
    },
  );

  it("disallows redirect responses rather than forwarding credentials to another host", async () => {
    const fetch = fetchMock(
      async () =>
        new Response(null, {
          status: 302,
          headers: { location: "https://elsewhere.invalid" },
        }),
    );
    await expect(store(fetch).save(record())).rejects.toThrow(
      "could not be saved",
    );
    expect(fetch).toHaveBeenCalledOnce();
    expect(fetch.mock.calls[0][1]?.redirect).toBe("error");
  });

  it("uploads three formats into UUID-only private object paths, then stores metadata", async () => {
    const fetch = fetchMock();
    const application = record();
    const photos = await validateApplicationPhotos([
      photoFixture("jpeg", "../../portrait.jpg"),
      photoFixture("png"),
      photoFixture("webp"),
    ]);
    await store(fetch).saveWithPhotos!(application, photos);
    expect(fetch).toHaveBeenCalledTimes(4);
    const applicationId = application.reference.slice(3);
    for (let index = 0; index < 3; index++) {
      const [url, options] = fetch.mock.calls[index];
      expect(new URL(String(url)).origin).toBe(ONLYAGENCIJA_SUPABASE_ORIGIN);
      expect(new URL(String(url)).pathname).toMatch(
        new RegExp(
          `^/storage/v1/object/${APPLICATION_PHOTOS_BUCKET}/${applicationId}/[0-9a-f-]{36}\\.(jpg|png|webp)$`,
        ),
      );
      expect(String(url)).not.toContain("/public/");
      const headers = new Headers(options?.headers);
      expect(headers.get("apikey")).toBe(newSecret);
      expect(headers.get("content-type")).toBe(photos[index].contentType);
      expect(headers.get("x-upsert")).toBe("false");
      expect(options?.body).toEqual(photos[index].bytes);
      expect(options?.method).toBe("POST");
    }
    const [url, options] = fetch.mock.calls[3];
    expect(String(url)).toBe(
      `${ONLYAGENCIJA_SUPABASE_ORIGIN}/rest/v1/${APPLICATIONS_TABLE}`,
    );
    const row = JSON.parse(String(options?.body));
    expect(row.photos).toHaveLength(3);
    expect(row.photos[0].originalName).toBe("portrait.jpg");
    for (const [index, photo] of row.photos.entries()) {
      expect(photo).toEqual({
        id: expect.any(String),
        originalName: photos[index].originalName,
        contentType: photos[index].contentType,
        size: photos[index].bytes.byteLength,
        privatePath: `${applicationId}/${photo.id}.${photos[index].extension}`,
      });
      expect(photo).not.toHaveProperty("url");
      expect(photo).not.toHaveProperty("base64");
      expect(photo).not.toHaveProperty("bytes");
    }
  });

  it("waits for the database save after upload before issuing an endpoint receipt", async () => {
    let release!: () => void;
    const fetch = fetchMock(async (url) =>
      url.includes("/rest/v1/")
        ? new Promise<Response>((resolve) => {
            release = () => resolve(new Response(null, { status: 201 }));
          })
        : new Response(null, { status: 200 }),
    );
    let settled = false;
    const pending = handleApplicationRequest(multipart(), {
      store: store(fetch),
    }).then((response) => {
      settled = true;
      return response;
    });
    await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
    expect(settled).toBe(false);
    release();
    const response = await pending;
    expect(response.status).toBe(201);
    expect(Object.keys(await response.json())).toEqual(["reference"]);
  });

  it("cleans completed and uncertain upload paths when a later upload fails", async () => {
    let uploads = 0;
    const fetch = fetchMock(
      async (_url, init) =>
        new Response(null, {
          status: init?.method === "DELETE" ? 200 : ++uploads === 2 ? 503 : 200,
        }),
    );
    const application = record();
    const photos = await validateApplicationPhotos([
      photoFixture("png"),
      photoFixture("jpeg"),
      photoFixture("webp"),
    ]);
    await expect(
      store(fetch).saveWithPhotos!(application, photos),
    ).rejects.toThrow("could not be saved");
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(
      fetch.mock.calls.some(([url]) => String(url).includes("/rest/v1/")),
    ).toBe(false);
    const [deleteUrl, deletion] = fetch.mock.calls[2];
    expect(String(deleteUrl)).toBe(
      `${ONLYAGENCIJA_SUPABASE_ORIGIN}/storage/v1/object/${APPLICATION_PHOTOS_BUCKET}`,
    );
    expect(deletion?.method).toBe("DELETE");
    const prefixes = JSON.parse(String(deletion?.body)).prefixes;
    expect(prefixes).toHaveLength(2);
    for (let index = 0; index < 2; index++)
      expect(String(fetch.mock.calls[index][0])).toBe(
        `${String(deleteUrl)}/${prefixes[index]}`,
      );
  });

  it("removes uploaded objects after a rejected database insert and redacts provider errors", async () => {
    const fetch = fetchMock(async (url) =>
      url.includes("/rest/v1/")
        ? new Response(
            JSON.stringify({ error: `provider detail ${newSecret}` }),
            { status: 403 },
          )
        : new Response(null, { status: 200 }),
    );
    const response = await handleApplicationRequest(multipart(), {
      store: store(fetch),
    });
    expect(response.status).toBe(503);
    const body = await response.text();
    expect(body).not.toContain(newSecret);
    expect(body).not.toContain("provider detail");
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(fetch.mock.calls[2][1]?.method).toBe("DELETE");
    expect(new Headers(fetch.mock.calls[2][1]?.headers).get("apikey")).toBe(
      newSecret,
    );
  });

  it.each(["transport", "http5xx"])(
    "confirms a committed insert after an ambiguous %s failure without deleting its photos",
    async (failure) => {
      let committed: { id: string; reference: string; photos: unknown[] };
      const fetch = fetchMock(async (url, init) => {
        if (url.includes("/rest/v1/") && init?.method === "POST") {
          committed = JSON.parse(String(init.body));
          if (failure === "transport") throw new Error("Insert response lost");
          return new Response(null, { status: 503 });
        }
        if (init?.method === "GET") {
          const query = new URL(url).searchParams;
          expect(query.get("id")).toBe(`eq.${committed.id}`);
          expect(query.get("reference")).toBe(`eq.${committed.reference}`);
          expect(new Headers(init.headers).get("apikey")).toBe(newSecret);
          return new Response(JSON.stringify([committed]), { status: 200 });
        }
        return new Response(null, { status: 200 });
      });
      const response = await handleApplicationRequest(multipart(), {
        store: store(fetch),
      });
      expect(response.status).toBe(201);
      expect(Object.keys(await response.json())).toEqual(["reference"]);
      expect(fetch).toHaveBeenCalledTimes(3);
      expect(
        fetch.mock.calls.some(([, init]) => init?.method === "DELETE"),
      ).toBe(false);
    },
  );

  it.each(["unavailable", "empty", "different-photos"])(
    "fails closed but retains private photos when insert verification is %s",
    async (verification) => {
      let attempted: { id: string; reference: string; photos: unknown[] };
      const fetch = fetchMock(async (url, init) => {
        if (url.includes("/rest/v1/") && init?.method === "POST") {
          attempted = JSON.parse(String(init.body));
          throw new Error(`Unknown insert result ${newSecret}`);
        }
        if (init?.method === "GET") {
          if (verification === "unavailable")
            return new Response(null, { status: 503 });
          return new Response(
            JSON.stringify(
              verification === "empty" ? [] : [{ ...attempted, photos: [] }],
            ),
            { status: 200 },
          );
        }
        return new Response(null, { status: 200 });
      });
      const response = await handleApplicationRequest(multipart(), {
        store: store(fetch),
      });
      expect(response.status).toBe(503);
      expect(await response.text()).not.toContain(newSecret);
      expect(fetch).toHaveBeenCalledTimes(3);
      expect(
        fetch.mock.calls.some(([, init]) => init?.method === "DELETE"),
      ).toBe(false);
    },
  );

  it("cleans an uncertain object upload when no database insert has been attempted", async () => {
    const fetch = fetchMock(async (_url, init) => {
      if (init?.method === "POST")
        throw new Error("Upload acknowledgement lost");
      return new Response(null, { status: 200 });
    });
    const response = await handleApplicationRequest(multipart(), {
      store: store(fetch),
    });
    expect(response.status).toBe(503);
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(fetch.mock.calls[1][1]?.method).toBe("DELETE");
    expect(
      JSON.parse(String(fetch.mock.calls[1][1]?.body)).prefixes,
    ).toHaveLength(1);
    expect(
      fetch.mock.calls.some(([url]) => String(url).includes("/rest/v1/")),
    ).toBe(false);
  });

  it("never returns success if cleanup cannot be confirmed", async () => {
    const fetch = fetchMock(async () => new Response(null, { status: 503 }));
    const response = await handleApplicationRequest(multipart(), {
      store: store(fetch),
    });
    expect(response.status).toBe(503);
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(fetch.mock.calls[1][1]?.method).toBe("DELETE");
    expect(await response.text()).not.toContain(newSecret);
  });

  it("rejects unsafe references and metadata without photo bytes before any write", async () => {
    const fetch = fetchMock();
    const unsafe = { ...record(), reference: "OA-../../public" };
    await expect(store(fetch).save(unsafe)).rejects.toThrow(
      "could not be saved",
    );
    const forged = {
      ...record(),
      photos: [
        {
          id: "fake",
          privatePath: "not-uploaded.png",
          originalName: "portrait.png",
          contentType: "image/png" as const,
          size: 12,
        },
      ],
    };
    await expect(store(fetch).save(forged)).rejects.toThrow(
      "could not be saved",
    );
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe("agency application runtime storage selection", () => {
  const bindings = {
    ONLYAGENCIJA_SUPABASE_URL: ONLYAGENCIJA_SUPABASE_ORIGIN,
    ONLYAGENCIJA_SUPABASE_SECRET_KEY: "opaque-proxy-binding",
  };
  it("lets an explicit development QA path override available Supabase credentials", () => {
    expect(
      applicationStorageConfiguration(
        {
          ...bindings,
          ONLYAGENCIJA_APPLICATIONS_PATH: "/tmp/private-qa/applications.jsonl",
        },
        true,
      ),
    ).toEqual({ kind: "local", path: "/tmp/private-qa/applications.jsonl" });
  });
  it("prefers agency Supabase credentials in development and production otherwise", () => {
    for (const development of [true, false])
      expect(applicationStorageConfiguration(bindings, development)).toEqual({
        kind: "supabase",
        url: ONLYAGENCIJA_SUPABASE_ORIGIN,
        secretKey: bindings.ONLYAGENCIJA_SUPABASE_SECRET_KEY,
      });
    expect(
      applicationStorageConfiguration(
        {
          ...bindings,
          ONLYAGENCIJA_APPLICATIONS_PATH: "/tmp/ignored-in-production.jsonl",
        },
        false,
      ).kind,
    ).toBe("supabase");
  });
  it("falls back to local development storage without a key and fails closed in production", () => {
    expect(applicationStorageConfiguration({}, true)).toEqual({
      kind: "local",
      path: DEFAULT_APPLICATIONS_PATH,
    });
    expect(
      applicationStorageConfiguration(
        { ONLYAGENCIJA_APPLICATIONS_PATH: "/tmp/not-production-storage" },
        false,
      ),
    ).toEqual({ kind: "unavailable" });
    expect(
      applicationStorageConfiguration(
        { ONLYAGENCIJA_SUPABASE_URL: ONLYAGENCIJA_SUPABASE_ORIGIN },
        false,
      ),
    ).toEqual({ kind: "unavailable" });
  });
  it("does not reuse template Supabase environment variables", () => {
    const legacy = {
      ONLYAGENCIJA_SUPABASE_URL: undefined,
      SUPABASE_URL: "https://vywdpokjengptbubldns.supabase.co",
      SUPABASE_SERVICE_ROLE_KEY: "legacy-template-key",
    };
    expect(applicationStorageConfiguration(legacy, false)).toEqual({
      kind: "unavailable",
    });
  });
});
