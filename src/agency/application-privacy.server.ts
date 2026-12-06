import { z } from "zod";
import { resolveAgencyHost } from "./hosts";
import type { ApplicationStorageBindings } from "./applications.server";
import {
  APPLICATION_PHOTOS_BUCKET,
  APPLICATIONS_TABLE,
  ONLYAGENCIJA_SUPABASE_ORIGIN,
} from "./applications.supabase.server";

export const APPLICATION_RETENTION_DAYS = 30;
export const APPLICATION_RETENTION_CRON = "15 * * * *";
export const MAX_RETENTION_APPLICATIONS = 15;
export const MAX_RETENTION_ORPHAN_PHOTOS = 100;
export const MAX_RETENTION_REQUESTS = 40;
export const MAX_RETENTION_WALL_TIME_MS = 90_000;
export const MAX_RETENTION_APPLICATION_TIME_MS = 60_000;
export const APPLICATION_RETENTION_STATE_TABLE =
  "onlyagencija_application_retention_state";
export const APPLICATION_RETENTION_ORPHAN_RPC =
  "onlyagencija_expired_orphan_photos";
export const MAX_WITHDRAWAL_BYTES = 4096;
const MAX_SERVICE_RESPONSE_BYTES = 512 * 1024;
const referencePattern =
  /^OA-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;
const uuid = z.string().uuid();
const orphanPathPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/;
const retentionCursorSchema = z
  .object({
    id: z.literal(true),
    revision: z.number().int().nonnegative().safe(),
    application_after_created_at: z
      .string()
      .datetime({ offset: true })
      .nullable(),
    application_after_id: uuid.nullable(),
    application_epoch_cutoff: z.string().datetime({ offset: true }).nullable(),
    orphan_after_name: z.string().regex(orphanPathPattern).nullable(),
    orphan_epoch_cutoff: z.string().datetime({ offset: true }).nullable(),
  })
  .refine(
    (value) =>
      (value.application_after_created_at === null) ===
      (value.application_after_id === null),
  )
  .refine(
    (value) =>
      (value.application_after_id === null ||
        value.application_epoch_cutoff !== null) &&
      (value.orphan_after_name === null || value.orphan_epoch_cutoff !== null),
  );
type RetentionCursor = z.infer<typeof retentionCursorSchema>;
const applicationCursorSchema = z.object({
  id: uuid,
  created_at: z.string().datetime({ offset: true }),
});
const photoSchema = z
  .object({
    id: uuid,
    originalName: z.string().min(1).max(255),
    contentType: z.enum(["image/jpeg", "image/png", "image/webp"]),
    size: z
      .number()
      .int()
      .positive()
      .max(5 * 1024 * 1024),
    privatePath: z.string().min(1).max(150),
  })
  .strict();
const storedApplicationSchema = z.object({
  id: uuid,
  photos: z.array(photoSchema).max(3),
  email: z.string().max(254).optional(),
  created_at: z.string().datetime({ offset: true }).optional(),
});
type StoredApplication = z.infer<typeof storedApplicationSchema>;
type Configuration = { url: string; secretKey: string };
type Dependencies = {
  configuration?: Configuration;
  fetch?: typeof globalThis.fetch;
};
export type RetentionResult = {
  selected: number;
  deleted: number;
  failed: number;
  orphanSelected: number;
  orphanDeleted: number;
  orphanFailed: number;
  applicationBacklog: boolean;
  orphanBacklog: boolean;
  timedOut: boolean;
  requests: number;
};

class PrivacyError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly fields?: Record<string, string>,
  ) {
    super(message);
  }
}
function unavailable() {
  return new PrivacyError(
    503,
    "unavailable",
    "The request could not be completed. Please try again.",
  );
}
export class ApplicationRetentionError extends Error {
  constructor(public readonly result: RetentionResult) {
    super("Application retention cleanup needs another attempt.");
  }
}

function checkedConfiguration(configuration: Configuration): Configuration {
  let url: URL;
  try {
    url = new URL(configuration.url);
  } catch {
    throw unavailable();
  }
  if (
    url.origin !== ONLYAGENCIJA_SUPABASE_ORIGIN ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password ||
    !configuration.secretKey.trim()
  )
    throw unavailable();
  return { url: url.origin, secretKey: configuration.secretKey };
}
function configurationFromBindings(bindings: ApplicationStorageBindings) {
  return checkedConfiguration({
    url: bindings.ONLYAGENCIJA_SUPABASE_URL ?? ONLYAGENCIJA_SUPABASE_ORIGIN,
    secretKey: bindings.ONLYAGENCIJA_SUPABASE_SECRET_KEY ?? "",
  });
}
async function runtimeConfiguration() {
  if (import.meta.env.DEV) return configurationFromBindings(process.env);
  // @ts-expect-error Cloudflare supplies the native runtime binding module.
  const { env } = await import("cloudflare:workers");
  return configurationFromBindings(env);
}

async function readLimitedJson(source: Request | Response, maximum: number) {
  const declared = Number(source.headers.get("content-length"));
  if (declared > maximum)
    throw new PrivacyError(
      413,
      "payload_too_large",
      "The request is too large.",
    );
  const reader = source.body?.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  if (reader) {
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        length += value.byteLength;
        if (length > maximum) {
          await reader.cancel();
          throw new PrivacyError(
            413,
            "payload_too_large",
            "The request is too large.",
          );
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }
  }
  const bytes = new Uint8Array(length);
  let position = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, position);
    position += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}

function deletionPaths(application: StoredApplication) {
  const extensions = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  } as const;
  const paths = application.photos.map((photo) => {
    const expected = `${application.id}/${photo.id}.${extensions[photo.contentType]}`;
    if (photo.privatePath !== expected) throw unavailable();
    return expected;
  });
  if (new Set(paths).size !== paths.length) throw unavailable();
  return paths;
}

function privacyStore(
  configuration: Configuration,
  fetchRequest: typeof fetch,
  limits?: {
    applicationDeadline: number;
    workDeadline: number;
    finalDeadline: number;
    clock: () => number;
  },
) {
  const config = checkedConfiguration(configuration);
  let requests = 0;
  async function send(
    path: string,
    method = "GET",
    body?: unknown,
    phase: "application" | "orphan" | "final" = "application",
  ) {
    let timeout = 20_000;
    if (limits) {
      timeout = Math.min(
        10_000,
        (phase === "final"
          ? limits.finalDeadline
          : phase === "orphan"
            ? limits.workDeadline
            : limits.applicationDeadline) - limits.clock(),
      );
      if (timeout <= 0 || requests >= MAX_RETENTION_REQUESTS)
        throw unavailable();
    }
    requests++;
    const headers = new Headers({
      apikey: config.secretKey,
      "content-type": "application/json",
    });
    if (
      /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(config.secretKey)
    )
      headers.set("authorization", `Bearer ${config.secretKey}`);
    if (["DELETE", "PATCH"].includes(method) && path.startsWith("/rest/"))
      headers.set("prefer", "return=representation");
    let response: Response;
    try {
      response = await fetchRequest(`${config.url}${path}`, {
        method,
        headers,
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(timeout),
      });
    } catch {
      throw unavailable();
    }
    if (!response.ok) {
      await response.body?.cancel();
      throw unavailable();
    }
    return response;
  }
  async function rows(query: URLSearchParams) {
    const response = await send(`/rest/v1/${APPLICATIONS_TABLE}?${query}`);
    const result = await serviceJson(response);
    if (!Array.isArray(result)) throw unavailable();
    return result;
  }
  async function serviceJson(response: Response) {
    try {
      return await readLimitedJson(response, MAX_SERVICE_RESPONSE_BYTES);
    } catch {
      throw unavailable();
    }
  }
  async function find(
    reference: string,
  ): Promise<StoredApplication | undefined> {
    const id = reference.slice(3);
    const found = await rows(
      new URLSearchParams({
        id: `eq.${id}`,
        reference: `eq.${reference}`,
        select: "id,email,photos",
        limit: "1",
      }),
    );
    if (found.length > 1) throw unavailable();
    if (!found.length) return undefined;
    const application = storedApplicationSchema.parse(found[0]);
    if (application.id !== id || !application.email) throw unavailable();
    return application;
  }
  async function remove(application: StoredApplication, cutoff?: string) {
    const paths = deletionPaths(application);
    if (paths.length) {
      const response = await send(
        `/storage/v1/object/${APPLICATION_PHOTOS_BUCKET}`,
        "DELETE",
        { prefixes: paths },
      );
      await response.body?.cancel();
    }
    // Keep the row until storage deletion succeeds. Missing objects are safe
    // to retry. Match the metadata snapshot so changed photos are not orphaned.
    const query = new URLSearchParams({
      id: `eq.${application.id}`,
      photos: `eq.${JSON.stringify(application.photos)}`,
      select: "id",
      ...(cutoff ? { created_at: `lte.${cutoff}` } : {}),
    });
    const response = await send(
      `/rest/v1/${APPLICATIONS_TABLE}?${query}`,
      "DELETE",
    );
    const deleted: unknown = await serviceJson(response);
    if (!Array.isArray(deleted) || deleted.length > 1) throw unavailable();
    if (deleted.length && deleted[0]?.id !== application.id)
      throw unavailable();
    return deleted.length === 1;
  }
  async function state() {
    const query = new URLSearchParams({
      id: "eq.true",
      select:
        "id,revision,application_after_created_at,application_after_id,application_epoch_cutoff,orphan_after_name,orphan_epoch_cutoff",
      limit: "1",
    });
    const response = await send(
      `/rest/v1/${APPLICATION_RETENTION_STATE_TABLE}?${query}`,
    );
    const stateRows: unknown = await serviceJson(response);
    if (!Array.isArray(stateRows) || stateRows.length !== 1)
      throw unavailable();
    return retentionCursorSchema.parse(stateRows[0]);
  }
  async function saveState(
    previous: RetentionCursor,
    next: RetentionCursor,
    result: RetentionResult,
    startedAt: number,
  ) {
    const query = new URLSearchParams({
      id: "eq.true",
      revision: `eq.${previous.revision}`,
      select: "id,revision",
    });
    const response = await send(
      `/rest/v1/${APPLICATION_RETENTION_STATE_TABLE}?${query}`,
      "PATCH",
      {
        revision: previous.revision + 1,
        application_after_created_at: next.application_after_created_at,
        application_after_id: next.application_after_id,
        application_epoch_cutoff: next.application_epoch_cutoff,
        orphan_after_name: next.orphan_after_name,
        orphan_epoch_cutoff: next.orphan_epoch_cutoff,
        last_run_at: new Date(startedAt).toISOString(),
        last_result: { ...result, requests: requests + 1 },
      },
      "final",
    );
    const saved: unknown = await serviceJson(response);
    if (
      !Array.isArray(saved) ||
      saved.length !== 1 ||
      saved[0]?.id !== true ||
      saved[0]?.revision !== previous.revision + 1
    )
      throw unavailable();
  }
  async function orphans(cutoff: string, after: string | null) {
    const response = await send(
      `/rest/v1/rpc/${APPLICATION_RETENTION_ORPHAN_RPC}`,
      "POST",
      {
        p_cutoff: cutoff,
        p_limit: MAX_RETENTION_ORPHAN_PHOTOS + 1,
        p_after: after,
      },
      "orphan",
    );
    const result: unknown = await serviceJson(response);
    if (
      !Array.isArray(result) ||
      result.length > MAX_RETENTION_ORPHAN_PHOTOS + 1
    )
      throw unavailable();
    return result.map(
      (value) =>
        z
          .object({ name: z.string().regex(orphanPathPattern) })
          .strict()
          .parse(value).name,
    );
  }
  async function removeOrphans(paths: string[]) {
    if (
      !paths.length ||
      paths.length > MAX_RETENTION_ORPHAN_PHOTOS ||
      paths.some((path) => !orphanPathPattern.test(path)) ||
      new Set(paths).size !== paths.length
    )
      throw unavailable();
    const response = await send(
      `/storage/v1/object/${APPLICATION_PHOTOS_BUCKET}`,
      "DELETE",
      { prefixes: paths },
      "orphan",
    );
    await response.body?.cancel();
  }
  return {
    find,
    remove,
    rows,
    state,
    saveState,
    orphans,
    removeOrphans,
    requests: () => requests,
  };
}

const withdrawalSchema = z
  .object({
    reference: z
      .string()
      .trim()
      .regex(referencePattern, "Enter your application reference."),
    email: z
      .string()
      .trim()
      .max(254)
      .email("Enter your application email address."),
    confirm: z.literal(true, {
      errorMap: () => ({ message: "Confirm the deletion request." }),
    }),
  })
  .strict();

function json(body: unknown, status: number, extra: HeadersInit = {}) {
  const headers = new Headers(extra);
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set("cache-control", "no-store");
  headers.set("x-robots-tag", "noindex, nofollow");
  headers.set("referrer-policy", "no-referrer");
  headers.set("x-content-type-options", "nosniff");
  return new Response(JSON.stringify(body), { status, headers });
}

/** A reference is a random server-created capability; email adds a second
 * exact match. Neither a response nor a browser URL reveals whether it exists. */
export async function handleApplicationWithdrawal(
  request: Request,
  dependencies: Dependencies = {},
) {
  try {
    const url = new URL(request.url);
    if (resolveAgencyHost(url.hostname)?.kind !== "agency")
      return json({ error: "Not found.", code: "not_found" }, 404);
    if (request.method !== "POST")
      return json({ error: "Use POST.", code: "method_not_allowed" }, 405, {
        allow: "POST",
      });
    const site = request.headers.get("sec-fetch-site");
    if (
      (url.protocol !== "https:" &&
        !["localhost", "127.0.0.1"].includes(url.hostname)) ||
      request.headers.get("origin") !== url.origin ||
      (site && site !== "same-origin" && site !== "none")
    )
      throw new PrivacyError(
        403,
        "forbidden",
        "Use the withdrawal form on this website.",
      );
    if (
      request.headers
        .get("content-type")
        ?.split(";")[0]
        .trim()
        .toLowerCase() !== "application/json"
    )
      throw new PrivacyError(
        415,
        "unsupported_media_type",
        "Send a JSON request.",
      );
    let payload: unknown;
    try {
      payload = await readLimitedJson(request, MAX_WITHDRAWAL_BYTES);
    } catch (error) {
      if (error instanceof PrivacyError) throw error;
      throw new PrivacyError(
        400,
        "validation_error",
        "Check the withdrawal details.",
      );
    }
    const parsed = withdrawalSchema.safeParse(payload);
    if (!parsed.success) {
      const fields: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "");
        if (["reference", "email", "confirm"].includes(field) && !fields[field])
          fields[field] = issue.message;
      }
      throw new PrivacyError(
        400,
        "validation_error",
        "Check the withdrawal details.",
        fields,
      );
    }
    const reference = `OA-${parsed.data.reference.slice(3).toLowerCase()}`;
    const email = parsed.data.email.toLowerCase();
    const store = privacyStore(
      dependencies.configuration ?? (await runtimeConfiguration()),
      dependencies.fetch ?? globalThis.fetch,
    );
    const application = await store.find(reference);
    if (application?.email?.trim().toLowerCase() === email) {
      const removed = await store.remove(application);
      // Another deletion can win this race. A changed, still-matching record
      // must be retried rather than being reported as successfully removed.
      if (!removed) {
        const remaining = await store.find(reference);
        if (remaining?.email?.trim().toLowerCase() === email)
          throw unavailable();
      }
    }
    return json({ ok: true }, 200);
  } catch (error) {
    const failure = error instanceof PrivacyError ? error : unavailable();
    return json(
      {
        error: failure.message,
        code: failure.code,
        ...(failure.fields ? { fields: failure.fields } : {}),
      },
      failure.status,
    );
  }
}

/** Bounded hourly cleanup. Persisted keyset cursors move past failed records
 * and wrap at the end of each scan, so failures retry without starving backlog.
 * Orphan objects from uncertain inserts are selected by a service-only invoker
 * RPC and removed via Storage. SQL never deletes private object metadata. */
export async function runApplicationRetention(
  bindings: ApplicationStorageBindings,
  options: {
    now?: Date;
    fetch?: typeof globalThis.fetch;
    clock?: () => number;
  } = {},
): Promise<RetentionResult> {
  const now = options.now ?? new Date();
  if (!Number.isFinite(now.getTime())) throw unavailable();
  const clock = options.clock ?? Date.now;
  const startedAt = clock();
  const applicationDeadline = startedAt + MAX_RETENTION_APPLICATION_TIME_MS;
  const workDeadline = startedAt + MAX_RETENTION_WALL_TIME_MS - 10_000;
  const finalDeadline = startedAt + MAX_RETENTION_WALL_TIME_MS;
  const cutoff = new Date(
    now.getTime() - APPLICATION_RETENTION_DAYS * 86_400_000,
  ).toISOString();
  const store = privacyStore(
    configurationFromBindings(bindings),
    options.fetch ?? globalThis.fetch,
    { applicationDeadline, workDeadline, finalDeadline, clock },
  );
  const previous = await store.state();
  const next = { ...previous };
  // A finite epoch excludes rows/objects that only become old enough during
  // later invocations. Continuous new intake cannot prevent failure retries.
  const epochCutoff = (stored: string | null) =>
    new Date(
      Math.min(Date.parse(stored ?? cutoff), Date.parse(cutoff)),
    ).toISOString();
  const applicationCutoff = epochCutoff(previous.application_epoch_cutoff);
  const orphanCutoff = epochCutoff(previous.orphan_epoch_cutoff);
  next.application_epoch_cutoff = applicationCutoff;
  const result: RetentionResult = {
    selected: 0,
    deleted: 0,
    failed: 0,
    orphanSelected: 0,
    orphanDeleted: 0,
    orphanFailed: 0,
    applicationBacklog: false,
    orphanBacklog: false,
    timedOut: false,
    requests: 0,
  };
  const withinBudget = (deadline: number) => {
    if (clock() < deadline) return true;
    result.timedOut = true;
    return false;
  };
  try {
    const query = new URLSearchParams({
      select: "id,photos,created_at",
      created_at: `lte.${applicationCutoff}`,
      order: "created_at.asc,id.asc",
      limit: String(MAX_RETENTION_APPLICATIONS + 1),
    });
    if (previous.application_after_created_at && previous.application_after_id)
      query.set(
        "or",
        `(created_at.gt.${previous.application_after_created_at},and(created_at.eq.${previous.application_after_created_at},id.gt.${previous.application_after_id}))`,
      );
    const rows = await store.rows(query);
    if (rows.length > MAX_RETENTION_APPLICATIONS + 1) throw unavailable();
    result.applicationBacklog = rows.length > MAX_RETENTION_APPLICATIONS;
    let attempted = 0;
    let afterTime = previous.application_after_created_at;
    let afterId = previous.application_after_id;
    for (const row of rows.slice(0, MAX_RETENTION_APPLICATIONS)) {
      if (!withinBudget(applicationDeadline)) {
        result.applicationBacklog = true;
        break;
      }
      const cursor = applicationCursorSchema.parse(row);
      if (
        Date.parse(cursor.created_at) > Date.parse(applicationCutoff) ||
        (afterTime &&
          (Date.parse(cursor.created_at) < Date.parse(afterTime) ||
            (Date.parse(cursor.created_at) === Date.parse(afterTime) &&
              afterId &&
              cursor.id <= afterId)))
      )
        throw unavailable();
      attempted++;
      result.selected++;
      afterTime = cursor.created_at;
      afterId = cursor.id;
      next.application_after_created_at = afterTime;
      next.application_after_id = afterId;
      try {
        const application = storedApplicationSchema.parse(row);
        if (await store.remove(application, applicationCutoff))
          result.deleted++;
      } catch {
        result.failed++;
        if (clock() >= applicationDeadline) result.timedOut = true;
      }
    }
    if (!result.applicationBacklog && attempted === rows.length) {
      next.application_after_created_at = null;
      next.application_after_id = null;
      next.application_epoch_cutoff = null;
    }
  } catch {
    result.failed++;
    result.applicationBacklog = true;
  }
  if (withinBudget(workDeadline)) {
    try {
      next.orphan_epoch_cutoff = orphanCutoff;
      const paths = await store.orphans(
        orphanCutoff,
        previous.orphan_after_name,
      );
      let prior = previous.orphan_after_name;
      for (const path of paths) {
        if (prior !== null && path <= prior) throw unavailable();
        prior = path;
      }
      const selected = paths.slice(0, MAX_RETENTION_ORPHAN_PHOTOS);
      result.orphanSelected = selected.length;
      result.orphanBacklog = paths.length > MAX_RETENTION_ORPHAN_PHOTOS;
      if (selected.length) {
        next.orphan_after_name = selected.at(-1)!;
        try {
          await store.removeOrphans(selected);
          result.orphanDeleted = selected.length;
        } catch {
          result.orphanFailed = selected.length;
        }
      }
      if (!result.orphanBacklog) {
        next.orphan_after_name = null;
        next.orphan_epoch_cutoff = null;
      }
    } catch {
      result.orphanFailed++;
      result.orphanBacklog = true;
    }
  } else {
    result.orphanBacklog = true;
  }
  result.requests = store.requests() + 1;
  await store.saveState(previous, next, result, startedAt);
  result.requests = store.requests();
  if (result.failed || result.orphanFailed || result.timedOut)
    throw new ApplicationRetentionError(result);
  return result;
}
