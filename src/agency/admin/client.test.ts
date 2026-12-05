import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  getAdminApplications,
  getAdminPhoto,
  signInAdmin,
  activateAdmin,
  AdminApiError,
} from "./client";

const fetchMock = vi.fn<typeof fetch>();
beforeEach(() => {
  vi.stubGlobal("window", globalThis);
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  fetchMock.mockReset();
});
const result = { items: [], total: 0, page: 1, pageSize: 25 };
describe("private agency admin transport", () => {
  it("keeps applicant searches out of URLs and sends them only in a POST body", async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify(result), { status: 200 }),
    );
    await getAdminApplications({
      page: 2,
      status: "new",
      market: "portugal",
      q: "  applicant@example.test  ",
    });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/agency-admin/applications/search");
    expect(init).toMatchObject({
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
      referrerPolicy: "no-referrer",
      redirect: "error",
    });
    expect(JSON.parse(String(init?.body))).toEqual({
      page: 2,
      status: "new",
      market: "portugal",
      q: "applicant@example.test",
    });
  });
  it("uses GET only for nonpersonal filter parameters", async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify(result), { status: 200 }),
    );
    await getAdminApplications({ page: 1, status: "reviewing", q: " " });
    expect(fetchMock.mock.calls[0][0]).toBe(
      "/api/agency-admin/applications?page=1&status=reviewing",
    );
    expect(fetchMock.mock.calls[0][1]?.body).toBeUndefined();
  });
  it("does not trim passwords and sends invitation credentials in the activation body", async () => {
    fetchMock.mockImplementation(
      async () =>
        new Response(JSON.stringify({ user: { id: "admin", email: null } })),
    );
    await signInAdmin(" owner@example.test ", " exact password ");
    expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body))).toEqual({
      email: "owner@example.test",
      password: " exact password ",
    });
    await activateAdmin("fixture-token-hash-123456", "a long test password");
    expect(fetchMock.mock.calls[1][0]).toBe("/api/agency-admin/activate");
    expect(JSON.parse(String(fetchMock.mock.calls[1][1]?.body))).toEqual({
      tokenHash: "fixture-token-hash-123456",
      password: "a long test password",
    });
  });
  it("retains cancellation throughout private photo body consumption", async () => {
    let bodyStarted: () => void = () => {};
    const started = new Promise<void>((resolve) => {
      bodyStarted = resolve;
    });
    fetchMock.mockImplementation(
      async (_url, init) =>
        ({
          ok: true,
          headers: new Headers({ "content-type": "image/png" }),
          blob: () =>
            new Promise((_resolve, reject) => {
              bodyStarted();
              init?.signal?.addEventListener(
                "abort",
                () => reject(new DOMException("Aborted", "AbortError")),
                { once: true },
              );
            }),
        }) as Response,
    );
    const controller = new AbortController();
    const photo = getAdminPhoto("app", "photo", controller.signal);
    await started;
    controller.abort();
    await expect(photo).rejects.toMatchObject({ name: "AbortError" });
  });
  it("rejects unexpected private image types instead of creating a browser image", async () => {
    fetchMock.mockResolvedValue(
      new Response("<svg/>", { headers: { "content-type": "image/svg+xml" } }),
    );
    await expect(getAdminPhoto("app", "photo")).rejects.toBeInstanceOf(
      AdminApiError,
    );
  });
  it("preserves authentication error status for the workspace clear-and-sign-in flow", async () => {
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({ code: "unauthorized", error: "Session expired." }),
        { status: 401 },
      ),
    );
    await expect(getAdminApplications({ page: 1 })).rejects.toMatchObject({
      status: 401,
      code: "unauthorized",
    });
  });
  it("rejects malformed list results rather than presenting a false empty inbox", async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ items: null, total: 0 })),
    );
    await expect(getAdminApplications({ page: 1 })).rejects.toMatchObject({
      status: 502,
    });
  });
});
