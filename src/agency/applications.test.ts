import { mkdtemp, readFile, rm, stat } from "node:fs/promises";
import * as fileSystem from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  applicationSchema,
  type ApplicationRecord,
} from "./applications.schema";
import {
  createApplicationRecord,
  createLocalApplicationStore,
  handleApplicationRequest,
  MAX_APPLICATION_BYTES,
  type ApplicationStore,
} from "./applications.server";

import { photoFixture } from "./application-photo-fixtures";
import { REQUIRED_APPLICATION_PHOTO_MESSAGE } from "./application-photos";

const validInput = {
  name: "Test Creator",
  email: "creator@example.invalid",
  market: "spain",
  consent: true,
};

function request(
  value: unknown = validInput,
  headers: Record<string, string> = {},
) {
  return new Request("https://agency.example/api/applications", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(value),
  });
}

function multipartRequest(
  value: unknown = validInput,
  headers: Record<string, string> = {},
) {
  const form = new FormData();
  form.set("application", JSON.stringify(value));
  form.append("photos", photoFixture("png"));
  return new Request("https://agency.example/api/applications", {
    method: "POST",
    headers,
    body: form,
  });
}

const temporaryDirectories: string[] = [];
afterEach(async () => {
  await Promise.all(
    temporaryDirectories
      .splice(0)
      .map((path) => rm(path, { recursive: true, force: true })),
  );
});

describe("application validation", () => {
  it("normalizes fields and accepts optional blank fields", () => {
    expect(
      applicationSchema.parse({
        ...validInput,
        name: "  Test Creator  ",
        email: " CREATOR@EXAMPLE.INVALID ",
        profileUrl: "  ",
        message: "  ",
      }),
    ).toEqual({ ...validInput, profileUrl: undefined, message: undefined });
  });

  it.each([
    "argentina",
    "spain",
    "ukraine",
    "romania",
    "portugal",
    "poland",
    "greece",
    "united-kingdom",
    "global",
  ])("accepts the application origin context %s", (market) => {
    expect(applicationSchema.safeParse({ ...validInput, market }).success).toBe(
      true,
    );
  });

  it.each([undefined, ""])(
    "accepts international applications without a country choice (%s)",
    (market) => {
      expect(applicationSchema.parse({ ...validInput, market }).market).toBe(
        "global",
      );
    },
  );

  it.each([
    { name: "A" },
    { name: "A".repeat(101) },
    { email: "not-an-email" },
    { email: `${"a".repeat(250)}@example.invalid` },
    { market: "germany" },
    { market: "unknown" },
    { consent: false },
    { consent: undefined },
    { message: "a".repeat(2001) },
    { profileUrl: "javascript:alert(1)" },
    { profileUrl: "ftp://example.invalid/profile" },
    { status: "approved" },
  ])("rejects invalid or caller-controlled values: %j", (changes) => {
    expect(
      applicationSchema.safeParse({ ...validInput, ...changes }).success,
    ).toBe(false);
  });

  it("accepts a complete public profile URL and trims the message", () => {
    const result = applicationSchema.parse({
      ...validInput,
      profileUrl: "https://example.invalid/creator",
      message: "  A test application.  ",
    });
    expect(result.profileUrl).toBe("https://example.invalid/creator");
    expect(result.message).toBe("A test application.");
  });
});

describe("server-side application endpoint", () => {
  it("saves an international application with its private photo without assigning a country", async () => {
    const store = {
      save: vi.fn(),
      saveWithPhotos: vi.fn().mockResolvedValue(undefined),
    };
    const input = { ...validInput, market: undefined };
    const response = await handleApplicationRequest(multipartRequest(input), {
      store,
    });
    expect(response.status).toBe(201);
    expect(store.save).not.toHaveBeenCalled();
    expect(store.saveWithPhotos).toHaveBeenCalledOnce();
    expect(store.saveWithPhotos.mock.calls[0][0]).toMatchObject({
      name: input.name,
      email: input.email,
      consent: true,
      market: "global",
    });
    expect(store.saveWithPhotos.mock.calls[0][1]).toHaveLength(1);
  });

  it("returns a reference only after the application has been saved", async () => {
    let release!: () => void;
    const saved: ApplicationRecord[] = [];
    const store: ApplicationStore = {
      save: vi.fn(),
      saveWithPhotos: vi.fn(async (record) => {
        await new Promise<void>((resolve) => {
          release = resolve;
        });
        saved.push(record);
      }),
    };
    let settled = false;
    const pending = handleApplicationRequest(multipartRequest(), {
      store,
    }).then((response) => {
      settled = true;
      return response;
    });
    await vi.waitFor(() => expect(store.saveWithPhotos).toHaveBeenCalledOnce());
    expect(store.save).not.toHaveBeenCalled();
    expect(settled).toBe(false);
    release();
    const response = await pending;
    const body = await response.json();
    expect(response.status).toBe(201);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(body).toEqual({ reference: saved[0].reference });
    expect(saved[0]).toMatchObject({ ...validInput, status: "new" });
    expect(saved[0].reference).toMatch(/^OA-[0-9a-f-]{36}$/);
    expect(Number.isNaN(Date.parse(saved[0].createdAt))).toBe(false);
  });

  it("returns field errors without attempting storage", async () => {
    const store = { save: vi.fn() };
    const response = await handleApplicationRequest(
      request({ ...validInput, email: "bad", consent: false }),
      { store },
    );
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({
      fields: { email: expect.any(String), consent: expect.any(String) },
    });
    expect(store.save).not.toHaveBeenCalled();
  });

  it("rejects cross-origin browser submissions", async () => {
    const store = { save: vi.fn() };
    const response = await handleApplicationRequest(
      request(validInput, { origin: "https://other.example" }),
      { store },
    );
    expect(response.status).toBe(403);
    expect(store.save).not.toHaveBeenCalled();
  });

  it("rejects a valid same-origin JSON application without photo bytes before storage", async () => {
    const store = {
      save: vi.fn(),
      saveWithPhotos: vi.fn(),
    };
    const response = await handleApplicationRequest(
      request(validInput, {
        origin: "https://agency.example",
        "content-type": "application/json; charset=utf-8",
      }),
      { store },
    );
    expect(response.status).toBe(400);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toEqual({
      error: "Check the uploaded photos.",
      fields: { photos: REQUIRED_APPLICATION_PHOTO_MESSAGE },
    });
    expect(store.save).not.toHaveBeenCalled();
    expect(store.saveWithPhotos).not.toHaveBeenCalled();
  });

  it("reports missing photos before checking durable storage availability", async () => {
    const response = await handleApplicationRequest(request(), { store: null });
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({
      fields: { photos: REQUIRED_APPLICATION_PHOTO_MESSAGE },
    });
  });

  it("accepts a same-origin multipart application with a validated photo", async () => {
    const store = {
      save: vi.fn(),
      saveWithPhotos: vi.fn().mockResolvedValue(undefined),
    };
    const response = await handleApplicationRequest(
      multipartRequest(validInput, { origin: "https://agency.example" }),
      { store },
    );
    expect(response.status).toBe(201);
    expect(store.save).not.toHaveBeenCalled();
    expect(store.saveWithPhotos).toHaveBeenCalledOnce();
    expect(store.saveWithPhotos.mock.calls[0][1]).toEqual([
      {
        bytes: new Uint8Array(await photoFixture("png").arrayBuffer()),
        originalName: "photo.png",
        contentType: "image/png",
        extension: "png",
      },
    ]);
  });

  it("rejects oversized payloads by measured bytes even without Content-Length", async () => {
    const store = { save: vi.fn() };
    const response = await handleApplicationRequest(
      request({ ...validInput, message: "a".repeat(MAX_APPLICATION_BYTES) }),
      { store },
    );
    expect(response.status).toBe(413);
    expect(store.save).not.toHaveBeenCalled();
  });

  it("rejects oversized declared payloads before reading", async () => {
    const store = { save: vi.fn() };
    const response = await handleApplicationRequest(
      request(validInput, {
        "content-length": String(MAX_APPLICATION_BYTES + 1),
      }),
      { store },
    );
    expect(response.status).toBe(413);
    expect(store.save).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON and other content types", async () => {
    const store = { save: vi.fn() };
    const malformed = new Request("https://agency.example/api/applications", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{broken",
    });
    expect((await handleApplicationRequest(malformed, { store })).status).toBe(
      400,
    );
    expect(
      (
        await handleApplicationRequest(
          request(validInput, { "content-type": "text/plain" }),
          { store },
        )
      ).status,
    ).toBe(415);
    expect(store.save).not.toHaveBeenCalled();
  });

  it("does not report success when storage fails", async () => {
    const store = {
      save: vi.fn(),
      saveWithPhotos: vi.fn().mockRejectedValue(new Error("Disk unavailable")),
    };
    const response = await handleApplicationRequest(multipartRequest(), {
      store,
    });
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      error: "Your application could not be saved. Please try again later.",
    });
  });

  it("fails closed when no durable storage adapter is configured", async () => {
    const response = await handleApplicationRequest(multipartRequest(), {
      store: null,
    });
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      error:
        "Applications are temporarily unavailable: durable storage is not configured.",
    });
    expect(response.headers.get("cache-control")).toBe("no-store");
  });

  it("has no public read operation", async () => {
    const store = { save: vi.fn() };
    const response = await handleApplicationRequest(
      new Request("https://agency.example/api/applications"),
      { store },
    );
    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("POST");
    expect(store.save).not.toHaveBeenCalled();
  });
});

describe("local persisted application storage", () => {
  it("appends complete records and preserves earlier applications across store recreation", async () => {
    const directory = await mkdtemp(
      join(tmpdir(), "onlyagencija-applications-"),
    );
    temporaryDirectories.push(directory);
    const path = join(directory, "private", "applications.jsonl");
    const input = applicationSchema.parse(validInput);
    const first = createApplicationRecord(input);
    await createLocalApplicationStore(path, fileSystem).save(first);
    const second = createApplicationRecord({ ...input, market: "greece" });
    await createLocalApplicationStore(path, fileSystem).save(second);
    const records = (await readFile(path, "utf8"))
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line));
    expect(records).toEqual([first, second]);
    expect(first.reference).not.toBe(second.reference);
    expect((await stat(path)).mode & 0o777).toBe(0o600);
  });
});
