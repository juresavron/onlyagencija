import {
  applicationSchema,
  conversationSchema,
  type ApplicationInput,
  type ApplicationPhotoMetadata,
  type ApplicationRecord,
} from "./applications.schema";
import {
  ApplicationPhotoValidationError,
  MAX_MULTIPART_BYTES,
  validateApplicationPhotos,
  type ValidatedApplicationPhoto,
} from "./application-photo-validation.server";

import {
  MIN_APPLICATION_PHOTOS,
  REQUIRED_APPLICATION_PHOTO_MESSAGE,
} from "./application-photos";

import {
  createSupabaseApplicationStore,
  ONLYAGENCIJA_SUPABASE_ORIGIN,
} from "./applications.supabase.server";

export const MAX_APPLICATION_BYTES = 16 * 1024;
export const DEFAULT_APPLICATIONS_PATH =
  "/workspace/.data/onlyagencija/applications.jsonl";

export interface ApplicationStore {
  save(application: ApplicationRecord): Promise<void>;
  /** Implement only when the adapter can privately persist all photo bytes. */
  saveWithPhotos?(
    application: ApplicationRecord,
    photos: ValidatedApplicationPhoto[],
  ): Promise<void>;
}

export interface LocalApplicationFileSystem {
  mkdir(
    path: string,
    options: { recursive?: boolean; mode: number },
  ): Promise<unknown>;
  appendFile(
    path: string,
    data: string,
    options: { encoding: "utf8"; flag: "a"; mode: number },
  ): Promise<void>;
  writeFile?(
    path: string,
    data: Uint8Array,
    options: { flag: "wx"; mode: number },
  ): Promise<void>;
  rm?(path: string, options: { recursive: true; force: true }): Promise<void>;
}

/** Append-only storage for this Cloud development machine, never a browser store. */
export function createLocalApplicationStore(
  path: string,
  fileSystem: LocalApplicationFileSystem,
): ApplicationStore {
  const separator = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\"));
  const directory = separator < 0 ? "." : path.slice(0, separator) || "/";
  const appendRecord = async (application: ApplicationRecord) => {
    await fileSystem.mkdir(directory, { recursive: true, mode: 0o700 });
    await fileSystem.appendFile(path, `${JSON.stringify(application)}\n`, {
      encoding: "utf8",
      flag: "a",
      mode: 0o600,
    });
  };
  return {
    save: appendRecord,
    async saveWithPhotos(application, photos) {
      if (!photos.length) return appendRecord(application);
      if (!fileSystem.writeFile || !fileSystem.rm)
        throw new StorageUnavailableError();
      // Only a server-created UUID may select an application directory. Neither
      // the original filename nor metadata supplied by a caller becomes a path.
      const applicationId =
        /^OA-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/.exec(
          application.reference,
        )?.[1];
      if (!applicationId) throw new Error("Invalid application reference.");
      const attachmentRoot = `${directory}/application-attachments`;
      const applicationDirectory = `${attachmentRoot}/${applicationId}`;
      await fileSystem.mkdir(attachmentRoot, { recursive: true, mode: 0o700 });
      // Exclusive directory creation prevents a retry from removing files from
      // a previously saved record if an injected reference were ever reused.
      await fileSystem.mkdir(applicationDirectory, { mode: 0o700 });
      try {
        const metadata: ApplicationPhotoMetadata[] = [];
        for (const photo of photos) {
          const id = crypto.randomUUID();
          const privatePath = `application-attachments/${applicationId}/${id}.${photo.extension}`;
          await fileSystem.writeFile(
            `${directory}/${privatePath}`,
            photo.bytes,
            {
              flag: "wx",
              mode: 0o600,
            },
          );
          metadata.push({
            id,
            originalName: photo.originalName,
            contentType: photo.contentType,
            size: photo.bytes.byteLength,
            privatePath,
          });
        }
        // A receipt is possible only after every attachment and its record are
        // saved. Records never include bytes, base64, or a public upload URL.
        await appendRecord({ ...application, photos: metadata });
      } catch (error) {
        try {
          await fileSystem.rm(applicationDirectory, {
            recursive: true,
            force: true,
          });
        } catch (cleanupError) {
          throw new AggregateError(
            [error, cleanupError],
            "Application storage and attachment cleanup failed.",
          );
        }
        throw error;
      }
    },
  };
}

export function createApplicationRecord(
  input: ApplicationInput,
): ApplicationRecord {
  return {
    ...input,
    reference: `OA-${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };
}

class StorageUnavailableError extends Error {}
class ApplicationTooLargeError extends Error {}
class ApplicationPayloadError extends Error {
  constructor(
    message: string,
    public fields?: Record<string, string>,
    public status = 400,
  ) {
    super(message);
  }
}

export type ApplicationStorageBindings = {
  ONLYAGENCIJA_SUPABASE_URL?: string;
  ONLYAGENCIJA_SUPABASE_SECRET_KEY?: string;
  ONLYAGENCIJA_APPLICATIONS_PATH?: string;
};

/** Agency bindings are separate from the template SUPABASE_* variables. */
export function applicationStorageConfiguration(
  bindings: ApplicationStorageBindings,
  development: boolean,
):
  | { kind: "local"; path: string }
  | { kind: "supabase"; url: string; secretKey: string }
  | { kind: "unavailable" } {
  if (
    import.meta.env.DEV &&
    development &&
    bindings.ONLYAGENCIJA_APPLICATIONS_PATH
  )
    return { kind: "local", path: bindings.ONLYAGENCIJA_APPLICATIONS_PATH };
  if (bindings.ONLYAGENCIJA_SUPABASE_SECRET_KEY?.trim())
    return {
      kind: "supabase",
      url: bindings.ONLYAGENCIJA_SUPABASE_URL || ONLYAGENCIJA_SUPABASE_ORIGIN,
      secretKey: bindings.ONLYAGENCIJA_SUPABASE_SECRET_KEY,
    };
  return import.meta.env.DEV && development
    ? { kind: "local", path: DEFAULT_APPLICATIONS_PATH }
    : { kind: "unavailable" };
}

async function runtimeStore(): Promise<ApplicationStore> {
  let bindings: ApplicationStorageBindings;
  if (import.meta.env.DEV) {
    bindings = {
      ONLYAGENCIJA_SUPABASE_URL: process.env.ONLYAGENCIJA_SUPABASE_URL,
      ONLYAGENCIJA_SUPABASE_SECRET_KEY:
        process.env.ONLYAGENCIJA_SUPABASE_SECRET_KEY,
      ONLYAGENCIJA_APPLICATIONS_PATH:
        process.env.ONLYAGENCIJA_APPLICATIONS_PATH,
    };
  } else {
    // Cloudflare supplies this native module, not Node or the browser.
    // @ts-expect-error Cloudflare's runtime module has no generated local binding types.
    const { env } = await import("cloudflare:workers");
    bindings = env as ApplicationStorageBindings;
  }
  const configuration = applicationStorageConfiguration(
    bindings,
    import.meta.env.DEV,
  );
  if (configuration.kind === "supabase")
    return createSupabaseApplicationStore(configuration);
  // Vite removes the Node filesystem import entirely from the Worker build.
  if (import.meta.env.DEV && configuration.kind === "local") {
    const fileSystem = await import("node:fs/promises");
    return createLocalApplicationStore(configuration.path, fileSystem);
  }
  throw new StorageUnavailableError(
    "Durable application storage is not configured.",
  );
}

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}

async function readLimitedBody(
  request: Request,
  maximumBytes: number,
): Promise<ArrayBuffer> {
  const declaredLength = Number(request.headers.get("content-length"));
  if (declaredLength > maximumBytes) throw new ApplicationTooLargeError();
  if (!request.body) return new ArrayBuffer(0);
  const reader = request.body.getReader();
  let bytes = 0;
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maximumBytes) {
        await reader.cancel();
        throw new ApplicationTooLargeError();
      }
      chunks.push(value);
    }
    const body = new Uint8Array(bytes);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return body.buffer;
  } finally {
    reader.releaseLock();
  }
}

async function readMultipartApplication(request: Request) {
  const bytes = await readLimitedBody(request, MAX_MULTIPART_BYTES);
  let form: FormData;
  try {
    form = await new Response(bytes, {
      headers: { "content-type": request.headers.get("content-type")! },
    }).formData();
  } catch {
    throw new ApplicationPayloadError(
      "The uploaded application could not be read.",
      {
        photos: "Choose your images again and try sending the application.",
      },
    );
  }
  for (const key of form.keys()) {
    if (key !== "application" && key !== "photos")
      throw new ApplicationPayloadError(
        "The uploaded application contains unexpected fields.",
      );
  }
  const entries = form.getAll("application");
  if (entries.length !== 1 || typeof entries[0] !== "string")
    throw new ApplicationPayloadError(
      "Include the application details once as JSON.",
    );
  if (new TextEncoder().encode(entries[0]).byteLength > MAX_APPLICATION_BYTES)
    throw new ApplicationPayloadError(
      "The application details are too large (maximum 16 KB).",
      { _form: "Keep the written application under 16 KB." },
      413,
    );
  let body: unknown;
  try {
    body = JSON.parse(entries[0]);
  } catch {
    throw new ApplicationPayloadError(
      "The application details could not be read as JSON.",
    );
  }
  const photoEntries = form.getAll("photos");
  if (photoEntries.some((entry) => typeof entry === "string"))
    throw new ApplicationPayloadError("Choose image files for your photos.", {
      photos: "Choose JPEG, PNG, or WebP image files.",
    });
  return { body, files: photoEntries as File[] };
}

/** Public write-only endpoint. Store injection keeps request tests isolated. */
export async function handleApplicationRequest(
  request: Request,
  options: { store?: ApplicationStore | null } = {},
): Promise<Response> {
  if (request.method !== "POST") {
    const response = jsonResponse({ error: "Method not allowed." }, 405);
    response.headers.set("allow", "POST");
    return response;
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return jsonResponse(
      { error: "Send the application from this website." },
      403,
    );
  }
  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();
  const multipart = contentType === "multipart/form-data";
  if (contentType !== "application/json" && !multipart)
    return jsonResponse(
      { error: "Send the application as JSON or multipart/form-data." },
      415,
    );

  let body: unknown;
  let files: File[] = [];
  try {
    if (multipart) {
      const parsed = await readMultipartApplication(request);
      body = parsed.body;
      files = parsed.files;
    } else {
      const bytes = await readLimitedBody(request, MAX_APPLICATION_BYTES);
      body = JSON.parse(
        new TextDecoder("utf-8", { fatal: true }).decode(bytes),
      );
    }
  } catch (error) {
    if (error instanceof ApplicationPayloadError)
      return jsonResponse(
        {
          error: error.message,
          ...(error.fields ? { fields: error.fields } : {}),
        },
        error.status,
      );
    if (error instanceof ApplicationTooLargeError) {
      return jsonResponse(
        multipart
          ? {
              error:
                "The application is too large (maximum 16 MB including photos).",
              fields: {
                photos:
                  "Upload up to 3 photos, 5 MB each, with a total request under 16 MB.",
              },
            }
          : { error: "The application is too large (maximum 16 KB)." },
        413,
      );
    }
    return jsonResponse(
      { error: "The application could not be read as JSON." },
      400,
    );
  }

  if (
    !multipart &&
    body &&
    typeof body === "object" &&
    "intent" in body &&
    body.intent === "conversation"
  ) {
    if (
      !origin ||
      new URL(request.url).search ||
      (request.headers.get("sec-fetch-site") &&
        request.headers.get("sec-fetch-site") !== "same-origin")
    )
      return jsonResponse(
        { error: "Please use the private contact form." },
        403,
      );
    const parsed = conversationSchema.safeParse(body);
    if (!parsed.success)
      return jsonResponse(
        { error: "Check the contact details and both confirmations." },
        400,
      );
    const { email, market, consent } = parsed.data;
    const record = createApplicationRecord({
      name: "Conversation request",
      email,
      market,
      consent,
      message:
        "Email enquiry only. Adult status self-declared. Permission to reply by email. No application or portfolio submitted.",
    });
    try {
      const store =
        options.store === undefined ? await runtimeStore() : options.store;
      if (!store) throw new StorageUnavailableError();
      await store.save(record);
      return jsonResponse({ reference: record.reference }, 201);
    } catch {
      return jsonResponse({ error: "Could not confirm receipt." }, 503);
    }
  }

  const result = applicationSchema.safeParse(body);
  if (!result.success) {
    const fields: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const field = String(issue.path[0] ?? "_form");
      fields[field] ??= issue.message;
    }
    return jsonResponse(
      { error: "Check the application details.", fields },
      400,
    );
  }

  let photos: ValidatedApplicationPhoto[];
  try {
    photos = await validateApplicationPhotos(files);
  } catch (error) {
    if (error instanceof ApplicationPhotoValidationError)
      return jsonResponse(
        {
          error: "Check the uploaded photos.",
          fields: { photos: error.message },
        },
        error.status,
      );
    return jsonResponse(
      {
        error: "The uploaded photos could not be read.",
        fields: {
          photos: "Choose your images again and try sending the application.",
        },
      },
      400,
    );
  }

  if (photos.length < MIN_APPLICATION_PHOTOS)
    return jsonResponse(
      {
        error: "Check the uploaded photos.",
        fields: { photos: REQUIRED_APPLICATION_PHOTO_MESSAGE },
      },
      400,
    );

  try {
    const store =
      options.store === undefined ? await runtimeStore() : options.store;
    if (!store) throw new StorageUnavailableError();
    const application = createApplicationRecord(result.data);
    if (!store.saveWithPhotos) throw new StorageUnavailableError();
    await store.saveWithPhotos(application, photos);
    return jsonResponse({ reference: application.reference }, 201);
  } catch (error) {
    return jsonResponse(
      {
        error:
          error instanceof StorageUnavailableError
            ? "Applications are temporarily unavailable: durable storage is not configured."
            : "Your application could not be saved. Please try again later.",
      },
      503,
    );
  }
}
