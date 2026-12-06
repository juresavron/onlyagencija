import * as fileSystem from "node:fs/promises";
import { mkdtemp, readFile, readdir, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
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
import {
  MAX_MULTIPART_BYTES,
  MAX_PHOTO_BYTES,
  validateApplicationPhotos,
} from "./application-photo-validation.server";
import { photoFixture, photoFixtures } from "./application-photo-fixtures";
import { REQUIRED_APPLICATION_PHOTO_MESSAGE } from "./application-photos";

const input = {
  name: "Portfolio Test",
  email: "portfolio@example.invalid",
  market: "spain",
  consent: true,
};
const directories: string[] = [];
afterEach(async () => {
  await Promise.all(
    directories
      .splice(0)
      .map((path) => rm(path, { recursive: true, force: true })),
  );
});
async function isolatedPath() {
  const directory = await mkdtemp(join(tmpdir(), "onlyagencija-photos-"));
  directories.push(directory);
  return join(directory, "private", "applications.jsonl");
}
function multipart(
  files: File[] = [],
  body: unknown = input,
  headers: Record<string, string> = {},
) {
  const form = new FormData();
  form.set("application", JSON.stringify(body));
  for (const file of files) form.append("photos", file);
  return new Request("https://agency.example/api/applications", {
    method: "POST",
    headers,
    body: form,
  });
}
function metadataStore() {
  return {
    save: vi.fn().mockResolvedValue(undefined),
    saveWithPhotos: vi.fn().mockResolvedValue(undefined),
  };
}

describe("multipart application endpoint", () => {
  it("rejects multipart applications without a photo and never attempts a write", async () => {
    const store = metadataStore();
    const response = await handleApplicationRequest(multipart(), { store });
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "Check the uploaded photos.",
      fields: { photos: REQUIRED_APPLICATION_PHOTO_MESSAGE },
    });
    expect(store.save).not.toHaveBeenCalled();
    expect(store.saveWithPhotos).not.toHaveBeenCalled();
  });

  it.each(["jpeg", "png", "webp"] as const)(
    "accepts one genuine %s photo as the minimum required upload",
    async (format) => {
      const store = metadataStore();
      const response = await handleApplicationRequest(
        multipart([photoFixture(format)]),
        { store },
      );
      expect(response.status).toBe(201);
      expect(await response.json()).toEqual({
        reference: expect.stringMatching(/^OA-[0-9a-f-]{36}$/),
      });
      expect(store.save).not.toHaveBeenCalled();
      expect(store.saveWithPhotos).toHaveBeenCalledOnce();
      const photos = store.saveWithPhotos.mock.calls[0][1];
      expect(photos).toHaveLength(1);
      expect(photos[0].bytes).toEqual(photoFixtures[format]);
      expect(photos[0].contentType).toBe(`image/${format}`);
    },
  );

  it("waits for the complete attachment-capable store before issuing a reference", async () => {
    let release!: () => void;
    const store: ApplicationStore = {
      save: vi.fn(),
      saveWithPhotos: vi.fn(
        async () =>
          new Promise<void>((resolve) => {
            release = resolve;
          }),
      ),
    };
    let settled = false;
    const pending = handleApplicationRequest(
      multipart([
        photoFixture("jpeg"),
        photoFixture("png"),
        photoFixture("webp"),
      ]),
      { store },
    ).then((response) => {
      settled = true;
      return response;
    });
    await vi.waitFor(() => expect(store.saveWithPhotos).toHaveBeenCalledOnce());
    expect(settled).toBe(false);
    expect(store.save).not.toHaveBeenCalled();
    const [record, photos] = vi.mocked(store.saveWithPhotos!).mock.calls[0];
    expect(record).toMatchObject({ ...input, status: "new" });
    expect(photos.map((photo) => photo.contentType)).toEqual([
      "image/jpeg",
      "image/png",
      "image/webp",
    ]);
    release();
    const response = await pending;
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ reference: record.reference });
  });

  it("does not silently discard photos when an adapter only supports text", async () => {
    const store = { save: vi.fn().mockResolvedValue(undefined) };
    const response = await handleApplicationRequest(
      multipart([photoFixture("png")]),
      { store },
    );
    expect(response.status).toBe(503);
    expect(store.save).not.toHaveBeenCalled();
  });

  it("keeps the existing origin protection for multipart submissions", async () => {
    const store = metadataStore();
    const response = await handleApplicationRequest(
      multipart([photoFixture("png")], input, {
        origin: "https://other.example",
      }),
      { store },
    );
    expect(response.status).toBe(403);
    expect(store.saveWithPhotos).not.toHaveBeenCalled();
  });

  it.each([
    [
      new File(["<html>not an image</html>"], "portrait.png", {
        type: "image/png",
      }),
    ],
    [new File([], "empty.jpg", { type: "image/jpeg" })],
    [new File([], "", { type: "application/octet-stream" })],
    [
      photoFixture("png"),
      new File(["not a photo"], "invalid.jpg", { type: "image/jpeg" }),
    ],
    [
      new File([Uint8Array.from(photoFixtures.png)], "spoof.jpg", {
        type: "image/jpeg",
      }),
    ],
    [
      photoFixture("png"),
      photoFixture("png"),
      photoFixture("png"),
      photoFixture("png"),
    ],
  ])(
    "returns photos field errors and avoids storage for invalid uploads",
    async (...files) => {
      const store = metadataStore();
      const response = await handleApplicationRequest(multipart(files), {
        store,
      });
      expect(response.status).toBe(400);
      expect(await response.json()).toMatchObject({
        fields: { photos: expect.any(String) },
      });
      expect(store.saveWithPhotos).not.toHaveBeenCalled();
      expect(store.save).not.toHaveBeenCalled();
    },
  );

  it("enforces the individual 5 MiB limit", async () => {
    const store = metadataStore();
    const file = new File([new Uint8Array(MAX_PHOTO_BYTES + 1)], "large.png", {
      type: "image/png",
    });
    const response = await handleApplicationRequest(multipart([file]), {
      store,
    });
    expect(response.status).toBe(413);
    expect(await response.json()).toMatchObject({
      fields: { photos: expect.stringContaining("5 MB") },
    });
    expect(store.saveWithPhotos).not.toHaveBeenCalled();
  });

  it("enforces the 16 MiB request cap by measured stream bytes and cancels the stream", async () => {
    const store = metadataStore();
    const cancel = vi.fn();
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new Uint8Array(MAX_MULTIPART_BYTES + 1));
      },
      cancel,
    });
    const request = new Request("https://agency.example/api/applications", {
      method: "POST",
      headers: { "content-type": "multipart/form-data; boundary=example" },
      body,
      duplex: "half",
    } as RequestInit & { duplex: "half" });
    const response = await handleApplicationRequest(request, { store });
    expect(response.status).toBe(413);
    expect(await response.json()).toMatchObject({
      fields: { photos: expect.stringContaining("16 MB") },
    });
    expect(cancel).toHaveBeenCalledOnce();
    expect(store.saveWithPhotos).not.toHaveBeenCalled();
  });

  it("rejects declared oversized multipart requests before parsing them", async () => {
    const store = metadataStore();
    const response = await handleApplicationRequest(
      multipart([], input, {
        "content-length": String(MAX_MULTIPART_BYTES + 1),
      }),
      { store },
    );
    expect(response.status).toBe(413);
    expect(store.saveWithPhotos).not.toHaveBeenCalled();
  });

  it("preserves the separate 16 KiB limit for written application details", async () => {
    const store = metadataStore();
    const response = await handleApplicationRequest(
      multipart([], { ...input, message: "a".repeat(MAX_APPLICATION_BYTES) }),
      { store },
    );
    expect(response.status).toBe(413);
    expect(store.save).not.toHaveBeenCalled();
  });

  it("rejects a caller attempting to forge stored photo metadata", async () => {
    const store = metadataStore();
    const response = await handleApplicationRequest(
      multipart([photoFixture("png")], {
        ...input,
        photos: [
          { privatePath: "../../public/file.png", contentType: "image/png" },
        ],
      }),
      { store },
    );
    expect(response.status).toBe(400);
    expect(store.saveWithPhotos).not.toHaveBeenCalled();
    expect(applicationSchema.safeParse({ ...input, photos: [] }).success).toBe(
      false,
    );
  });

  it("rejects ambiguous multipart details, unexpected fields, and text posing as a photo", async () => {
    const forms = [
      new FormData(),
      new FormData(),
      new FormData(),
      new FormData(),
    ];
    forms[0].set("application", "{broken");
    forms[1].append("application", JSON.stringify(input));
    forms[1].append("application", JSON.stringify(input));
    forms[2].set("application", JSON.stringify(input));
    forms[2].set("privatePath", "../../file");
    forms[3].set("application", JSON.stringify(input));
    forms[3].set("photos", "not a file");
    for (const form of forms) {
      const store = metadataStore();
      const request = new Request("https://agency.example/api/applications", {
        method: "POST",
        body: form,
      });
      expect((await handleApplicationRequest(request, { store })).status).toBe(
        400,
      );
      expect(store.save).not.toHaveBeenCalled();
      expect(store.saveWithPhotos).not.toHaveBeenCalled();
    }
  });
});

describe("private application attachment storage", () => {
  it("stores three image formats privately before appending server-created metadata", async () => {
    const path = await isolatedPath();
    const originals = [
      photoFixture("jpeg", "../../portrait.jpg"),
      photoFixture("png"),
      photoFixture("webp"),
    ];
    const store = createLocalApplicationStore(path, fileSystem);
    const response = await handleApplicationRequest(multipart(originals), {
      store,
    });
    expect(response.status).toBe(201);
    const receipt = await response.json();
    expect(Object.keys(receipt)).toEqual(["reference"]);
    const record = JSON.parse(
      (await readFile(path, "utf8")).trim(),
    ) as ApplicationRecord;
    expect(record.reference).toBe(receipt.reference);
    expect(record.photos).toHaveLength(3);
    expect(record.photos?.[0].originalName).toBe("portrait.jpg");
    for (const [index, photo] of record.photos!.entries()) {
      expect(photo.privatePath).toMatch(
        /^application-attachments\/[0-9a-f-]{36}\/[0-9a-f-]{36}\.(jpg|png|webp)$/,
      );
      expect(photo.privatePath).not.toContain("..");
      expect(photo).not.toHaveProperty("bytes");
      expect(photo).not.toHaveProperty("base64");
      expect(photo).not.toHaveProperty("url");
      const privateFile = join(dirname(path), photo.privatePath);
      expect(new Uint8Array(await readFile(privateFile))).toEqual(
        new Uint8Array(await originals[index].arrayBuffer()),
      );
      expect((await stat(privateFile)).mode & 0o777).toBe(0o600);
      expect((await stat(dirname(privateFile))).mode & 0o777).toBe(0o700);
      expect(photo.size).toBe(originals[index].size);
    }
    expect((await stat(path)).mode & 0o777).toBe(0o600);
  });

  it("removes every completed or partial photo if any photo write fails", async () => {
    const path = await isolatedPath();
    let writes = 0;
    const fs = {
      ...fileSystem,
      writeFile: vi.fn(
        async (...args: Parameters<typeof fileSystem.writeFile>) => {
          await fileSystem.writeFile(...args);
          if (++writes === 2)
            throw new Error("Second image failed after a partial write");
        },
      ),
      appendFile: vi.fn(fileSystem.appendFile),
    };
    const store = createLocalApplicationStore(path, fs);
    const response = await handleApplicationRequest(
      multipart([
        photoFixture("jpeg"),
        photoFixture("png"),
        photoFixture("webp"),
      ]),
      { store },
    );
    expect(response.status).toBe(503);
    expect(fs.writeFile).toHaveBeenCalledTimes(2);
    expect(fs.appendFile).not.toHaveBeenCalled();
    expect(
      await readdir(join(dirname(path), "application-attachments")),
    ).toEqual([]);
    await expect(readFile(path, "utf8")).rejects.toMatchObject({
      code: "ENOENT",
    });
  });

  it("removes stored photos when the application record cannot be appended", async () => {
    const path = await isolatedPath();
    const fs = {
      ...fileSystem,
      appendFile: vi.fn().mockRejectedValue(new Error("Record write failed")),
    };
    const response = await handleApplicationRequest(
      multipart([photoFixture("png")]),
      { store: createLocalApplicationStore(path, fs) },
    );
    expect(response.status).toBe(503);
    expect(fs.appendFile).toHaveBeenCalledOnce();
    expect(
      await readdir(join(dirname(path), "application-attachments")),
    ).toEqual([]);
    await expect(readFile(path, "utf8")).rejects.toMatchObject({
      code: "ENOENT",
    });
  });

  it("rejects unsafe application references before creating attachment paths", async () => {
    const fs = {
      mkdir: vi.fn(),
      appendFile: vi.fn(),
      writeFile: vi.fn(),
      rm: vi.fn(),
    };
    const store = createLocalApplicationStore(
      "/private/applications.jsonl",
      fs,
    );
    const record = {
      ...createApplicationRecord(applicationSchema.parse(input)),
      reference: "OA-../../public",
    };
    const photos = await validateApplicationPhotos([photoFixture("png")]);
    await expect(store.saveWithPhotos!(record, photos)).rejects.toThrow(
      "Invalid application reference",
    );
    expect(fs.mkdir).not.toHaveBeenCalled();
    expect(fs.writeFile).not.toHaveBeenCalled();
  });

  it("never removes a previous application's photos if a reference is reused", async () => {
    const path = await isolatedPath();
    const store = createLocalApplicationStore(path, fileSystem);
    const record = createApplicationRecord(applicationSchema.parse(input));
    const photos = await validateApplicationPhotos([photoFixture("png")]);
    await store.saveWithPhotos!(record, photos);
    const firstLine = await readFile(path, "utf8");
    const stored = JSON.parse(firstLine.trim()) as ApplicationRecord;
    const firstFile = join(dirname(path), stored.photos![0].privatePath);
    await expect(store.saveWithPhotos!(record, photos)).rejects.toMatchObject({
      code: "EEXIST",
    });
    expect(await readFile(path, "utf8")).toBe(firstLine);
    expect(new Uint8Array(await readFile(firstFile))).toEqual(
      photoFixtures.png,
    );
  });
});
