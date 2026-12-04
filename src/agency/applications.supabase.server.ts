import type {
  ApplicationPhotoMetadata,
  ApplicationRecord,
} from "./applications.schema";
import type { ValidatedApplicationPhoto } from "./application-photo-validation.server";
import type { ApplicationStore } from "./applications.server";

export const ONLYAGENCIJA_SUPABASE_ORIGIN =
  "https://twdsyvypmqyjsrxjrzih.supabase.co";
export const APPLICATIONS_TABLE = "onlyagencija_applications";
export const APPLICATION_PHOTOS_BUCKET = "onlyagencija-application-photos";

type SupabaseApplicationConfiguration = {
  url: string;
  secretKey: string;
  fetch?: typeof globalThis.fetch;
};

class PrivateStorageHttpError extends Error {
  constructor(public readonly status: number) {
    super("Private application storage rejected the request.");
  }
}
class UncertainApplicationCommitError extends Error {}

const recordId = (reference: string) => {
  const id =
    /^OA-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/.exec(
      reference,
    )?.[1];
  if (!id) throw new Error("The application reference is invalid.");
  return id;
};
function configuredOrigin(value: string) {
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error("Application storage configuration is invalid.");
  }
  if (
    parsed.origin !== ONLYAGENCIJA_SUPABASE_ORIGIN ||
    parsed.pathname !== "/" ||
    parsed.search ||
    parsed.hash ||
    parsed.username ||
    parsed.password
  )
    throw new Error("Application storage configuration is invalid.");
  return parsed.origin;
}

/** Dedicated server-only REST adapter; it never uses the template Supabase client. */
export function createSupabaseApplicationStore(
  configuration: SupabaseApplicationConfiguration,
): ApplicationStore {
  const origin = configuredOrigin(configuration.url);
  if (!configuration.secretKey || !configuration.secretKey.trim())
    throw new Error("Application storage credentials are not configured.");
  const secretKey = configuration.secretKey;
  const fetchRequest = configuration.fetch ?? globalThis.fetch;
  function headers(contentType: string) {
    const result = new Headers({
      apikey: secretKey,
      "content-type": contentType,
    });
    // New keys and opaque proxy bindings belong in apikey only. Raw legacy
    // JWTs additionally use Bearer. Never decode, validate, or rewrite a key.
    if (/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(secretKey))
      result.set("authorization", `Bearer ${secretKey}`);
    return result;
  }
  async function send(
    path: string,
    method: "POST" | "DELETE" | "GET",
    requestHeaders: Headers,
    body?: BodyInit,
  ) {
    const response = await fetchRequest(`${origin}${path}`, {
      method,
      headers: requestHeaders,
      body,
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new PrivateStorageHttpError(response.status);
    return response;
  }
  async function confirmedRecord(
    application: ApplicationRecord,
    photos: ApplicationPhotoMetadata[],
  ) {
    try {
      const id = recordId(application.reference);
      const query = new URLSearchParams({
        id: `eq.${id}`,
        reference: `eq.${application.reference}`,
        select: "id,reference,photos",
      });
      const response = await send(
        `/rest/v1/${APPLICATIONS_TABLE}?${query}`,
        "GET",
        headers("application/json"),
      );
      const rows: unknown = await response.json();
      if (!Array.isArray(rows) || rows.length !== 1) return false;
      const row = rows[0];
      if (
        !row ||
        row.id !== id ||
        row.reference !== application.reference ||
        !Array.isArray(row.photos) ||
        row.photos.length !== photos.length
      )
        return false;
      return photos.every((photo) =>
        row.photos.some((stored: unknown) => {
          if (!stored || typeof stored !== "object") return false;
          const metadata = stored as Record<string, unknown>;
          return (
            metadata.id === photo.id &&
            metadata.privatePath === photo.privatePath &&
            metadata.originalName === photo.originalName &&
            metadata.contentType === photo.contentType &&
            metadata.size === photo.size
          );
        }),
      );
    } catch {
      return false;
    }
  }
  async function insertConfirmed(
    application: ApplicationRecord,
    photos: ApplicationPhotoMetadata[],
  ) {
    try {
      await insert(application, photos);
    } catch (error) {
      // An explicit client/authorization rejection is a failed insert. A
      // timeout, transport failure, or 5xx can hide a committed transaction.
      if (error instanceof PrivateStorageHttpError && error.status < 500)
        throw error;
      if (await confirmedRecord(application, photos)) return;
      // Even an empty read may race an insert still in flight. Preserve private
      // objects for later reconciliation rather than breaking a committed row.
      throw new UncertainApplicationCommitError(
        "Application persistence could not be confirmed.",
      );
    }
  }
  async function insert(
    application: ApplicationRecord,
    photos: ApplicationPhotoMetadata[],
  ) {
    const requestHeaders = headers("application/json");
    requestHeaders.set("prefer", "return=minimal");
    await send(
      `/rest/v1/${APPLICATIONS_TABLE}`,
      "POST",
      requestHeaders,
      JSON.stringify({
        id: recordId(application.reference),
        reference: application.reference,
        status: application.status,
        created_at: application.createdAt,
        name: application.name,
        email: application.email,
        market: application.market,
        profile_url: application.profileUrl ?? null,
        message: application.message ?? null,
        consent: application.consent,
        photos,
      }),
    );
  }
  async function save(application: ApplicationRecord) {
    try {
      if (application.photos?.length)
        throw new Error("Photo bytes must be stored with their application.");
      await insertConfirmed(application, []);
    } catch {
      throw new Error(
        "Your application could not be saved to private storage.",
      );
    }
  }
  return {
    save,
    async saveWithPhotos(application, photos: ValidatedApplicationPhoto[]) {
      if (!photos.length) return save(application);
      const applicationId = recordId(application.reference);
      const attemptedPaths: string[] = [];
      try {
        const metadata: ApplicationPhotoMetadata[] = [];
        for (const photo of photos) {
          const id = crypto.randomUUID();
          const privatePath = `${applicationId}/${id}.${photo.extension}`;
          attemptedPaths.push(privatePath);
          const requestHeaders = headers(photo.contentType);
          requestHeaders.set("x-upsert", "false");
          await send(
            `/storage/v1/object/${APPLICATION_PHOTOS_BUCKET}/${privatePath}`,
            "POST",
            requestHeaders,
            Uint8Array.from(photo.bytes),
          );
          metadata.push({
            id,
            originalName: photo.originalName,
            contentType: photo.contentType,
            size: photo.bytes.byteLength,
            privatePath,
          });
        }
        await insertConfirmed(application, metadata);
      } catch (error) {
        if (error instanceof UncertainApplicationCommitError)
          throw new Error(
            "Your application could not be confirmed in private storage.",
          );
        // Include the last attempted object: transport can fail after storage
        // committed bytes but before its acknowledgement reached this server.
        if (attemptedPaths.length) {
          try {
            await send(
              `/storage/v1/object/${APPLICATION_PHOTOS_BUCKET}`,
              "DELETE",
              headers("application/json"),
              JSON.stringify({ prefixes: attemptedPaths }),
            );
          } catch {
            throw new Error(
              "Your application could not be saved to private storage; attachment cleanup could not be confirmed.",
            );
          }
        }
        throw new Error(
          "Your application could not be saved to private storage.",
        );
      }
    },
  };
}
