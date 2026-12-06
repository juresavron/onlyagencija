import { z } from "zod";
import { handleAgencyAnalytics } from "../analytics/server";
import { handleAgencyContent } from "../blog/content.server";
import { APPLICATION_MARKETS } from "../application-context";
import { resolveAgencyHost } from "../hosts";
import {
  APPLICATIONS_TABLE,
  APPLICATION_PHOTOS_BUCKET,
  ONLYAGENCIJA_SUPABASE_ORIGIN,
} from "../applications.supabase.server";
import {
  APPLICATION_STATUSES,
  type AdminApplicationDetail,
  type AdminApplicationList,
  type AdminApplicationSummary,
  type AgencyAdminApiError,
  type AgencyAdminUser,
} from "./contracts";

export const AGENCY_ADMIN_COOKIE = "__Host-onlytop_agency_admin";
const PAGE_SIZE = 25;
const MAX_JSON_BYTES = 8_192;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const uuid = z.string().uuid();
const status = z.enum(APPLICATION_STATUSES);
const photo = z.object({
  id: uuid,
  originalName: z.string().min(1).max(255),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  size: z.number().int().positive().max(MAX_PHOTO_BYTES),
  privatePath: z.string().min(1).max(300),
});
const applicationRow = z.object({
  id: uuid,
  reference: z.string().regex(/^OA-[0-9a-f-]{36}$/),
  created_at: z.string().datetime({ offset: true }),
  status,
  name: z.string().max(100),
  email: z.string().max(254),
  market: z.enum(APPLICATION_MARKETS),
  profile_url: z.string().max(2048).nullable(),
  message: z.string().max(2000).nullable(),
  consent: z.boolean(),
  photos: z.array(photo).max(3),
  updated_at: z.string().datetime({ offset: true }).nullable().optional(),
  revision: z.number().int().nonnegative().safe().optional(),
});
type ApplicationRow = z.infer<typeof applicationRow>;
const filters = z
  .object({
    page: z.coerce.number().int().min(1).max(100_000).default(1),
    status: status.optional(),
    market: z.enum(APPLICATION_MARKETS).optional(),
    q: z.string().trim().max(100).default(""),
  })
  .strict();
const updateInput = z
  .object({
    status,
    expectedStatus: status,
    expectedRevision: z.number().int().nonnegative().safe(),
  })
  .strict();

type Configuration = { url: string; secretKey: string };
export type AgencyAdminDependencies = {
  configuration?: Configuration;
  fetch?: typeof globalThis.fetch;
};

class AdminError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: AgencyAdminApiError["code"],
    message: string,
  ) {
    super(message);
  }
}
const unavailable = () =>
  new AdminError(
    503,
    "unavailable",
    "The admin service is unavailable. Try again later.",
  );
const unauthorized = () =>
  new AdminError(401, "unauthorized", "Sign in to continue.");
const invalid = () =>
  new AdminError(400, "invalid_request", "Check the request and try again.");
const missing = () =>
  new AdminError(
    404,
    "not_found",
    "The requested application or photo was not found.",
  );
const conflict = () =>
  new AdminError(
    409,
    "conflict",
    "This application changed. Reload it before updating the status.",
  );

function privateHeaders() {
  return new Headers({
    "cache-control": "no-store, private",
    "x-robots-tag": "noindex, nofollow",
    "x-content-type-options": "nosniff",
    "referrer-policy": "no-referrer",
    "cross-origin-resource-policy": "same-origin",
    vary: "Cookie",
  });
}
function json(data: unknown, statusCode = 200) {
  return Response.json(data, { status: statusCode, headers: privateHeaders() });
}
function cookie(value: string, maxAge: number) {
  return `${AGENCY_ADMIN_COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}
function sessionCredentials(session: {
  access_token?: unknown;
  expires_in?: unknown;
}) {
  const token = session?.access_token;
  const lifetime = Number(session?.expires_in);
  if (
    typeof token !== "string" ||
    token.length > 3500 ||
    !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token) ||
    !Number.isFinite(lifetime) ||
    lifetime < 1
  )
    throw unavailable();
  return { token, maxAge: Math.min(Math.floor(lifetime), 3600) };
}
function readToken(request: Request) {
  const found = (request.headers.get("cookie") ?? "")
    .split(";")
    .map((part) => part.trim())
    .filter((part) => part.startsWith(`${AGENCY_ADMIN_COOKIE}=`));
  if (found.length !== 1) throw unauthorized();
  const token = found[0].slice(AGENCY_ADMIN_COOKIE.length + 1);
  if (
    token.length > 3500 ||
    !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)
  )
    throw unauthorized();
  return token;
}
function checkOrigin(request: Request, write: boolean) {
  const origin = request.headers.get("origin");
  const site = request.headers.get("sec-fetch-site");
  if (
    (write && !origin) ||
    (origin && origin !== new URL(request.url).origin) ||
    (site && site !== "same-origin" && site !== "none")
  )
    throw new AdminError(
      403,
      "forbidden",
      "Use the admin panel on this website.",
    );
}

async function configuration(override?: Configuration): Promise<Configuration> {
  let result = override;
  if (!result) {
    let bindings: {
      ONLYAGENCIJA_SUPABASE_URL?: string;
      ONLYAGENCIJA_SUPABASE_SECRET_KEY?: string;
    };
    if (import.meta.env.DEV) bindings = process.env;
    else {
      // @ts-expect-error Cloudflare supplies this native runtime module.
      const { env } = await import("cloudflare:workers");
      bindings = env;
    }
    result = {
      url: bindings.ONLYAGENCIJA_SUPABASE_URL ?? ONLYAGENCIJA_SUPABASE_ORIGIN,
      secretKey: bindings.ONLYAGENCIJA_SUPABASE_SECRET_KEY ?? "",
    };
  }
  let url: URL;
  try {
    url = new URL(result.url);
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
    !result.secretKey.trim()
  )
    throw unavailable();
  return { url: url.origin, secretKey: result.secretKey };
}

function backend(config: Configuration, fetchRequest: typeof globalThis.fetch) {
  async function send(path: string, init: RequestInit = {}) {
    const headers = new Headers(init.headers);
    headers.set("apikey", config.secretKey);
    if (
      !headers.has("authorization") &&
      /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(config.secretKey)
    )
      headers.set("authorization", `Bearer ${config.secretKey}`);
    try {
      return await fetchRequest(`${config.url}${path}`, {
        ...init,
        headers,
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(20_000),
      });
    } catch {
      throw unavailable();
    }
  }
  async function verifiedUser(token: string): Promise<AgencyAdminUser> {
    const response = await send("/auth/v1/user", {
      headers: { authorization: `Bearer ${token}` },
    });
    if (response.status === 401 || response.status === 403)
      throw unauthorized();
    if (!response.ok) throw unavailable();
    const user = await response.json().catch(() => {
      throw unavailable();
    });
    if (!uuid.safeParse(user?.id).success) throw unauthorized();
    // Only the Auth server's trusted application metadata can confer access.
    // Client-editable user_metadata, email matches and template roles are ignored.
    if (user?.app_metadata?.onlytop_agency_admin !== true)
      throw new AdminError(
        403,
        "forbidden",
        "This account does not have agency admin access.",
      );
    return {
      id: user.id,
      email: typeof user.email === "string" ? user.email : null,
    };
  }
  async function detail(id: string): Promise<ApplicationRow> {
    const query = new URLSearchParams({
      id: `eq.${id}`,
      select: "*",
      limit: "1",
    });
    const response = await send(`/rest/v1/${APPLICATIONS_TABLE}?${query}`);
    if (!response.ok) throw unavailable();
    const rows = await response.json().catch(() => {
      throw unavailable();
    });
    if (!Array.isArray(rows) || rows.length > 1) throw unavailable();
    if (!rows.length) throw missing();
    const parsed = applicationRow.safeParse(rows[0]);
    if (!parsed.success || parsed.data.id !== id) throw unavailable();
    return parsed.data;
  }
  return { send, verifiedUser, detail };
}

function summary(row: ApplicationRow): AdminApplicationSummary {
  return {
    id: row.id,
    reference: row.reference,
    createdAt: row.created_at,
    status: row.status,
    name: row.name,
    email: row.email,
    market: row.market,
    photoCount: row.photos.length,
  };
}
function publicDetail(row: ApplicationRow): AdminApplicationDetail {
  return {
    ...summary(row),
    profileUrl: row.profile_url,
    message: row.message,
    consent: row.consent,
    photos: row.photos.map(({ id, originalName, contentType, size }) => ({
      id,
      originalName,
      contentType,
      size,
    })),
    updatedAt: row.updated_at ?? null,
    revision: row.revision ?? null,
    canUpdateStatus: row.revision !== undefined,
  };
}

async function readJson(request: Request) {
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  )
    throw invalid();
  const reader = request.body?.getReader();
  if (!reader) throw invalid();
  let size = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_JSON_BYTES) {
      await reader.cancel();
      throw invalid();
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw invalid();
  }
}

async function listApplications(
  store: ReturnType<typeof backend>,
  input: unknown,
): Promise<AdminApplicationList> {
  const result = filters.safeParse(input);
  if (!result.success) throw invalid();
  const { page, q, ...filter } = result.data;
  const query = new URLSearchParams({
    select: "*",
    order: "created_at.desc,id.desc",
    limit: String(PAGE_SIZE),
    offset: String((page - 1) * PAGE_SIZE),
  });
  if (filter.status) query.set("status", `eq.${filter.status}`);
  if (filter.market) query.set("market", `eq.${filter.market}`);
  if (q) {
    const escaped = q
      .replace(/\\/g, "\\\\")
      .replace(/"/g, '\\"')
      .replace(/[%_*]/g, "\\$&");
    const value = `"%${escaped}%"`;
    query.set(
      "or",
      `(name.ilike.${value},email.ilike.${value},reference.ilike.${value})`,
    );
  }
  const response = await store.send(`/rest/v1/${APPLICATIONS_TABLE}?${query}`, {
    headers: { prefer: "count=exact" },
  });
  if (!response.ok) throw unavailable();
  const total = /\/(\d+)$/.exec(
    response.headers.get("content-range") ?? "",
  )?.[1];
  const rows = z
    .array(applicationRow)
    .max(PAGE_SIZE)
    .safeParse(await response.json().catch(() => null));
  if (
    total === undefined ||
    !rows.success ||
    !Number.isSafeInteger(Number(total))
  )
    throw unavailable();
  return {
    items: rows.data.map(summary),
    total: Number(total),
    page,
    pageSize: PAGE_SIZE,
  };
}

async function photoResponse(
  store: ReturnType<typeof backend>,
  applicationId: string,
  photoId: string,
) {
  const row = await store.detail(applicationId);
  const attachment = row.photos.find((item) => item.id === photoId);
  if (
    !attachment ||
    !new RegExp(`^${applicationId}/${photoId}\\.(?:jpg|jpeg|png|webp)$`).test(
      attachment.privatePath,
    )
  )
    throw missing();
  const path = attachment.privatePath
    .split("/")
    .map(encodeURIComponent)
    .join("/");
  const response = await store.send(
    `/storage/v1/object/authenticated/${APPLICATION_PHOTOS_BUCKET}/${path}`,
  );
  if (response.status === 404) throw missing();
  if (
    !response.ok ||
    response.headers.get("content-type")?.split(";")[0] !==
      attachment.contentType
  )
    throw unavailable();
  const length = Number(response.headers.get("content-length"));
  if (length > MAX_PHOTO_BYTES) throw unavailable();
  const reader = response.body?.getReader();
  if (!reader) throw unavailable();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_PHOTO_BYTES) {
      await reader.cancel();
      throw unavailable();
    }
    chunks.push(value);
  }
  if (!size) throw unavailable();
  if (size !== attachment.size) throw unavailable();
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  const headers = privateHeaders();
  headers.set("content-type", attachment.contentType);
  headers.set("content-length", String(size));
  headers.set(
    "content-disposition",
    `inline; filename*=UTF-8''${encodeURIComponent(attachment.originalName).replace(/['()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`)}`,
  );
  return new Response(bytes, { headers });
}

/** Agency-only API. Every private operation rechecks Auth-server metadata. */
export async function handleAgencyAdminRequest(
  request: Request,
  dependencies: AgencyAdminDependencies = {},
): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname.slice("/api/agency-admin".length);
  let originChecked = false;
  try {
    if (resolveAgencyHost(url.hostname)?.kind !== "agency") throw missing();
    if (!url.pathname.startsWith("/api/agency-admin/")) throw missing();
    if (
      url.protocol !== "https:" &&
      !["localhost", "127.0.0.1"].includes(url.hostname)
    )
      throw new AdminError(
        403,
        "forbidden",
        "Use the secure HTTPS admin website.",
      );
    checkOrigin(request, request.method !== "GET");
    originChecked = true;
    if (path === "/logout" && request.method === "POST") {
      const response = json({ signedOut: true });
      response.headers.set("set-cookie", cookie("", 0));
      return response;
    }
    if (path === "/login" && request.method === "POST") {
      const body = z
        .object({
          email: z.string().trim().email().max(254),
          password: z.string().min(1).max(1024),
        })
        .strict()
        .safeParse(await readJson(request));
      if (!body.success) throw invalid();
      const store = backend(
        await configuration(dependencies.configuration),
        dependencies.fetch ?? globalThis.fetch,
      );
      const auth = await store.send("/auth/v1/token?grant_type=password", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body.data),
      });
      if (auth.status === 429)
        throw new AdminError(
          429,
          "rate_limited",
          "Too many sign-in attempts. Try again later.",
        );
      if (auth.status === 400 || auth.status === 401 || auth.status === 403)
        throw new AdminError(
          401,
          "unauthorized",
          "The email or password was not accepted.",
        );
      if (!auth.ok) throw unavailable();
      const session = await auth.json().catch(() => {
        throw unavailable();
      });
      const { token, maxAge } = sessionCredentials(session);
      const user = await store.verifiedUser(token);
      const response = json({ user });
      response.headers.set("set-cookie", cookie(token, maxAge));
      return response;
    }
    if (path === "/activate" && request.method === "POST") {
      // Validate before consuming a one-use invitation. No account or role is
      // created here, and a client-editable profile field cannot grant access.
      const input = z
        .object({
          tokenHash: z.string().regex(/^[A-Za-z0-9_-]{20,256}$/),
          password: z
            .string()
            .min(12)
            .max(128)
            .refine(
              (value) =>
                /\S/.test(value) &&
                ![...value].some((character) => {
                  const code = character.charCodeAt(0);
                  return code < 32 || code === 127;
                }),
            ),
        })
        .strict()
        .safeParse(await readJson(request));
      if (!input.success) throw invalid();
      const store = backend(
        await configuration(dependencies.configuration),
        dependencies.fetch ?? globalThis.fetch,
      );
      const verified = await store.send("/auth/v1/verify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          token_hash: input.data.tokenHash,
          type: "invite",
        }),
      });
      if (verified.status === 429)
        throw new AdminError(
          429,
          "rate_limited",
          "Too many activation attempts. Try again later.",
        );
      if (
        verified.status === 400 ||
        verified.status === 401 ||
        verified.status === 403 ||
        verified.status === 410 ||
        verified.status === 422
      )
        throw new AdminError(
          410,
          "invalid_invite",
          "This activation link is invalid or has expired. Ask the administrator for a replacement.",
        );
      if (!verified.ok) throw unavailable();
      const session = await verified.json().catch(() => {
        throw unavailable();
      });
      const { token, maxAge } = sessionCredentials(session);
      const user = await store.verifiedUser(token);
      // Only a server-verified, explicitly provisioned agency admin may set
      // their password through this private invitation flow.
      const changed = await store.send("/auth/v1/user", {
        method: "PUT",
        headers: {
          authorization: `Bearer ${token}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({ password: input.data.password }),
      });
      if (!changed.ok) throw unavailable();
      const response = json({ user });
      response.headers.set("set-cookie", cookie(token, maxAge));
      return response;
    }
    // No configuration lookup, data request or role inference precedes a token.
    const token = readToken(request);
    const store = backend(
      await configuration(dependencies.configuration),
      dependencies.fetch ?? globalThis.fetch,
    );
    const user = await store.verifiedUser(token);
    if (path === "/session" && request.method === "GET") return json({ user });
    // Module handlers receive a verified admin and the pinned server transport.
    // No browser credential or template database client crosses this boundary.
    const moduleContext = { send: store.send, userId: user.id };
    const moduleResponse =
      (await handleAgencyAnalytics(request, moduleContext)) ??
      (await handleAgencyContent(request, moduleContext));
    if (moduleResponse) return moduleResponse;
    if (path === "/applications" && request.method === "GET") {
      if (
        [...url.searchParams.keys()].some(
          (key) => !["page", "status", "market"].includes(key),
        )
      )
        throw invalid();
      return json(
        await listApplications(store, Object.fromEntries(url.searchParams)),
      );
    }
    if (path === "/applications/search" && request.method === "POST")
      return json(await listApplications(store, await readJson(request)));
    const applicationMatch = /^\/applications\/([^/]+)$/.exec(path);
    const photoMatch = /^\/applications\/([^/]+)\/photos\/([^/]+)$/.exec(path);
    if (photoMatch && request.method === "GET") {
      if (
        !uuid.safeParse(photoMatch[1]).success ||
        !uuid.safeParse(photoMatch[2]).success
      )
        throw missing();
      return await photoResponse(store, photoMatch[1], photoMatch[2]);
    }
    if (applicationMatch && ["GET", "PATCH"].includes(request.method)) {
      const id = applicationMatch[1];
      if (!uuid.safeParse(id).success) throw missing();
      const row = await store.detail(id);
      if (request.method === "GET") return json(publicDetail(row));
      const update = updateInput.safeParse(await readJson(request));
      if (!update.success) throw invalid();
      if (row.revision === undefined)
        throw new AdminError(
          503,
          "unavailable",
          "Status changes are not configured. Applications and photos remain available to read.",
        );
      if (
        row.status !== update.data.expectedStatus ||
        row.revision !== update.data.expectedRevision
      )
        throw conflict();
      if (row.status === update.data.status) return json(publicDetail(row));
      const query = new URLSearchParams({
        id: `eq.${id}`,
        status: `eq.${update.data.expectedStatus}`,
        revision: `eq.${update.data.expectedRevision}`,
        select: "*",
      });
      const response = await store.send(
        `/rest/v1/${APPLICATIONS_TABLE}?${query}`,
        {
          method: "PATCH",
          headers: {
            "content-type": "application/json",
            prefer: "return=representation",
          },
          body: JSON.stringify({
            status: update.data.status,
            status_updated_by: user.id,
          }),
        },
      );
      if (!response.ok) throw unavailable();
      const rows = await response.json().catch(() => {
        throw unavailable();
      });
      if (!Array.isArray(rows) || rows.length > 1) throw unavailable();
      if (!rows.length) throw conflict();
      const saved = applicationRow.safeParse(rows[0]);
      if (
        !saved.success ||
        saved.data.id !== id ||
        saved.data.status !== update.data.status ||
        saved.data.revision !== row.revision + 1 ||
        !saved.data.updated_at
      )
        throw unavailable();
      return json(publicDetail(saved.data));
    }
    throw missing();
  } catch (error) {
    const failure = error instanceof AdminError ? error : unavailable();
    const response = json(
      {
        error: failure.message,
        code: failure.code,
      } satisfies AgencyAdminApiError,
      failure.status,
    );
    if (
      originChecked &&
      (failure.status === 401 ||
        failure.status === 403 ||
        failure.code === "invalid_invite" ||
        path === "/login")
    )
      response.headers.set("set-cookie", cookie("", 0));
    return response;
  }
}
