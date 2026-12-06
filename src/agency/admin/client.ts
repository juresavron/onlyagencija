import {
  AGENCY_ADMIN_API,
  adminPhotoUrl,
  type AdminApplicationDetail,
  type AdminApplicationList,
  type AdminApplicationStatus,
  type AdminStatusUpdate,
  type AgencyAdminApiError,
  type AgencyAdminSession,
} from "./contracts";

export class AdminApiError extends Error {
  constructor(
    public status: number,
    public code: AgencyAdminApiError["code"],
    message: string,
  ) {
    super(message);
    this.name = "AdminApiError";
  }
}
export const isAborted = (error: unknown) =>
  error instanceof DOMException && error.name === "AbortError";

async function request<T>(
  path: string,
  init: RequestInit,
  read: (response: Response) => Promise<T>,
): Promise<T> {
  const controller = new AbortController();
  const cancel = () => controller.abort();
  if (init.signal?.aborted) controller.abort();
  else init.signal?.addEventListener("abort", cancel, { once: true });
  const timeout = window.setTimeout(() => controller.abort(), 20_000);
  try {
    const response = await fetch(`${AGENCY_ADMIN_API}${path}`, {
      ...init,
      signal: controller.signal,
      credentials: "same-origin",
      cache: "no-store",
      redirect: "error",
      referrerPolicy: "no-referrer",
      headers: { Accept: "application/json", ...init.headers },
    });
    if (!response.ok) {
      const body = (await response
        .json()
        .catch(() => null)) as Partial<AgencyAdminApiError> | null;
      throw new AdminApiError(
        response.status,
        body?.code ?? "unavailable",
        typeof body?.error === "string"
          ? body.error.slice(0, 300)
          : "The admin service could not complete this request.",
      );
    }
    return await read(response);
  } catch (error) {
    if (init.signal?.aborted)
      throw new DOMException("Request cancelled", "AbortError");
    if (error instanceof AdminApiError) throw error;
    throw new AdminApiError(
      0,
      "unavailable",
      controller.signal.aborted
        ? "The request took too long. Please try again."
        : "Could not reach the admin service. Check your connection and try again.",
    );
  } finally {
    window.clearTimeout(timeout);
    init.signal?.removeEventListener("abort", cancel);
  }
}
async function json<T>(path: string, init: RequestInit = {}): Promise<T> {
  return request(path, init, async (response) => {
    const data = await response.json().catch(() => null);
    if (!data || typeof data !== "object")
      throw new AdminApiError(
        502,
        "unavailable",
        "The admin service returned an unexpected response. Please try again.",
      );
    return data as T;
  });
}
/** Shared transport for agency-only admin modules; credentials stay in cookies. */
export const adminJson = json;
const body = (value: unknown) => ({
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(value),
});
export const getAdminSession = (signal?: AbortSignal) =>
  json<AgencyAdminSession>("/session", { signal });
export const signInAdmin = (
  email: string,
  password: string,
  signal?: AbortSignal,
) =>
  json<AgencyAdminSession>("/login", {
    method: "POST",
    ...body({ email: email.trim(), password }),
    signal,
  });
export const activateAdmin = (
  tokenHash: string,
  password: string,
  signal?: AbortSignal,
) =>
  json<AgencyAdminSession>("/activate", {
    method: "POST",
    ...body({ tokenHash, password }),
    signal,
  });
export async function signOutAdmin() {
  await request(
    "/logout",
    { method: "POST", ...body({}) },
    async () => undefined,
  );
}
export type InboxFilters = {
  page: number;
  status?: AdminApplicationStatus;
  market?: string;
  q?: string;
};
export async function getAdminApplications(
  filters: InboxFilters,
  signal?: AbortSignal,
) {
  const { q = "", ...rest } = filters;
  const text = q.trim();
  const query = new URLSearchParams({ page: String(rest.page) });
  if (rest.status) query.set("status", rest.status);
  if (rest.market) query.set("market", rest.market);
  const data = text
    ? await json<AdminApplicationList>("/applications/search", {
        method: "POST",
        ...body({ ...rest, q: text }),
        signal,
      })
    : await json<AdminApplicationList>(`/applications?${query}`, { signal });
  if (
    !Array.isArray(data.items) ||
    !Number.isInteger(data.total) ||
    data.total < 0 ||
    !Number.isInteger(data.pageSize) ||
    data.pageSize < 1
  )
    throw new AdminApiError(
      502,
      "unavailable",
      "The application list could not be read. Please try again.",
    );
  return data;
}
export const getAdminApplication = (id: string, signal?: AbortSignal) =>
  json<AdminApplicationDetail>(`/applications/${encodeURIComponent(id)}`, {
    signal,
  });
export const updateAdminApplication = (
  id: string,
  update: AdminStatusUpdate,
  signal?: AbortSignal,
) =>
  json<AdminApplicationDetail>(`/applications/${encodeURIComponent(id)}`, {
    method: "PATCH",
    ...body(update),
    signal,
  });
export async function getAdminPhoto(
  applicationId: string,
  photoId: string,
  signal?: AbortSignal,
) {
  const path = adminPhotoUrl(applicationId, photoId).slice(
    AGENCY_ADMIN_API.length,
  );
  return request(
    path,
    { signal, headers: { Accept: "image/jpeg,image/png,image/webp" } },
    async (response) => {
      const contentType = response.headers.get("content-type")?.split(";")[0];
      if (
        !contentType ||
        !["image/jpeg", "image/png", "image/webp"].includes(contentType)
      )
        throw new AdminApiError(
          502,
          "unavailable",
          "This photo could not be displayed.",
        );
      const file = await response.blob();
      if (!file.size || file.size > 5 * 1024 * 1024)
        throw new AdminApiError(
          502,
          "unavailable",
          "This photo could not be displayed.",
        );
      return file;
    },
  );
}
