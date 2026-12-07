import { afterEach, describe, expect, it, vi } from "vitest";
import {
  AGENCY_ADMIN_COOKIE,
  handleAgencyAdminRequest,
} from "./admin/admin.server";
import type { AdminApplicationDetail } from "./admin/contracts";
import { photoFixture, photoFixtures } from "./application-photo-fixtures";
import { handleApplicationWithdrawal } from "./application-privacy.server";
import type { ApplicationPhotoMetadata } from "./applications.schema";
import { handleApplicationRequest } from "./applications.server";
import {
  APPLICATION_PHOTOS_BUCKET,
  APPLICATIONS_TABLE,
  createSupabaseApplicationStore,
  ONLYAGENCIJA_SUPABASE_ORIGIN,
} from "./applications.supabase.server";

const origin = "https://onlytopagency.com";
const configuration = {
  url: ONLYAGENCIJA_SUPABASE_ORIGIN,
  secretKey: "test-only-lifecycle-server-key",
};
const applicant = {
  name: "Synthetic Creator",
  email: "creator@example.invalid",
};
type StoredRow = {
  id: string;
  reference: string;
  status: "new";
  created_at: string;
  name: string;
  email: string;
  market: string;
  profile_url: null;
  message: null;
  consent: true;
  photos: ApplicationPhotoMetadata[];
  revision: number;
  updated_at: null;
};

/** One isolated transport shared by the real submission, admin and privacy code. */
function serviceFixture() {
  const state: {
    row: StoredRow | null;
    trustedAdmin: boolean;
    objects: Map<string, Uint8Array>;
    calls: Array<{ path: string; method: string }>;
  } = { row: null, trustedAdmin: true, objects: new Map(), calls: [] };
  const table = `/rest/v1/${APPLICATIONS_TABLE}`;
  const bucket = `/storage/v1/object/${APPLICATION_PHOTOS_BUCKET}`;
  const fetchRequest: typeof fetch = async (input, init = {}) => {
    const url = new URL(String(input));
    const method = init.method ?? "GET";
    expect(url.origin).toBe(ONLYAGENCIJA_SUPABASE_ORIGIN);
    expect(init).toMatchObject({ redirect: "error", cache: "no-store" });
    expect(new Headers(init.headers).get("apikey")).toBe(
      configuration.secretKey,
    );
    state.calls.push({ path: url.pathname, method });
    if (url.pathname === "/auth/v1/user" && method === "GET") {
      expect(new Headers(init.headers).get("authorization")).toBe(
        "Bearer test.fixture.session",
      );
      return Response.json({
        id: "33333333-3333-4333-8333-333333333333",
        email: "operator@example.invalid",
        app_metadata: { onlytop_agency_admin: state.trustedAdmin },
        user_metadata: { onlytop_agency_admin: true },
      });
    }
    if (url.pathname.startsWith(`${bucket}/`) && method === "POST") {
      const path = url.pathname.slice(bucket.length + 1);
      const bytes = new Uint8Array(
        await new Request(input, init).arrayBuffer(),
      );
      expect(state.objects.has(path)).toBe(false);
      expect(new Headers(init.headers).get("x-upsert")).toBe("false");
      state.objects.set(path, bytes);
      return Response.json({ Key: path }, { status: 201 });
    }
    if (url.pathname === table && method === "POST") {
      expect(state.row).toBeNull();
      const row = JSON.parse(String(init.body)) as StoredRow;
      for (const photo of row.photos) {
        expect(state.objects.get(photo.privatePath)).toEqual(photoFixtures.png);
      }
      state.row = { ...row, revision: 0, updated_at: null };
      return new Response(null, { status: 201 });
    }
    if (url.pathname === table && method === "GET") {
      const row = state.row;
      const id = url.searchParams.get("id");
      const reference = url.searchParams.get("reference");
      const found =
        row &&
        (!id || id === `eq.${row.id}`) &&
        (!reference || reference === `eq.${row.reference}`);
      return Response.json(found ? [row] : [], {
        headers: { "content-range": found ? "0-0/1" : "*/0" },
      });
    }
    const privatePrefix = `/storage/v1/object/authenticated/${APPLICATION_PHOTOS_BUCKET}/`;
    if (url.pathname.startsWith(privatePrefix) && method === "GET") {
      const bytes = state.objects.get(url.pathname.slice(privatePrefix.length));
      return bytes
        ? new Response(Uint8Array.from(bytes), {
            headers: { "content-type": "image/png" },
          })
        : new Response(null, { status: 404 });
    }
    if (url.pathname === bucket && method === "DELETE") {
      const { prefixes } = JSON.parse(String(init.body)) as {
        prefixes: string[];
      };
      expect(prefixes).toEqual(
        state.row?.photos.map((photo) => photo.privatePath),
      );
      for (const path of prefixes) state.objects.delete(path);
      return new Response(null, { status: 204 });
    }
    if (url.pathname === table && method === "DELETE") {
      const row = state.row;
      expect(row).not.toBeNull();
      expect(state.objects.size).toBe(0);
      expect(url.searchParams.get("id")).toBe(`eq.${row?.id}`);
      expect(url.searchParams.get("photos")).toBe(
        `eq.${JSON.stringify(row?.photos)}`,
      );
      state.row = null;
      return Response.json([{ id: row?.id }]);
    }
    throw new Error(
      `Unexpected isolated service operation: ${method} ${url.pathname}`,
    );
  };
  return { state, fetch: fetchRequest };
}

function adminRequest(path: string, authenticated = true) {
  return new Request(`${origin}/api/agency-admin/applications${path}`, {
    headers: authenticated
      ? { cookie: `${AGENCY_ADMIN_COOKIE}=test.fixture.session` }
      : {},
  });
}

afterEach(() => vi.restoreAllMocks());

describe("isolated private application lifecycle", () => {
  it.each(["global", "argentina"] as const)(
    "persists, privately reviews and withdraws a %s application with its photo",
    async (market) => {
      const externalFetch = vi
        .spyOn(globalThis, "fetch")
        .mockRejectedValue(
          new Error("External network is forbidden in this fixture."),
        );
      const service = serviceFixture();
      const dependencies = { configuration, fetch: service.fetch };
      const form = new FormData();
      form.set(
        "application",
        JSON.stringify({
          ...applicant,
          ...(market === "global" ? {} : { market }),
          consent: true,
        }),
      );
      form.append("photos", photoFixture("png", "synthetic-test.png"));
      const submitted = await handleApplicationRequest(
        new Request(`${origin}/api/applications`, {
          method: "POST",
          headers: { origin },
          body: form,
        }),
        {
          store: createSupabaseApplicationStore({
            ...configuration,
            fetch: service.fetch,
          }),
        },
      );
      expect(submitted.status).toBe(201);
      const receipt = (await submitted.json()) as { reference: string };
      expect(Object.keys(receipt)).toEqual(["reference"]);
      const saved = service.state.row;
      if (!saved)
        throw new Error("The application must exist before its receipt.");
      expect(saved).toMatchObject({
        ...applicant,
        market,
        reference: receipt.reference,
      });
      expect(saved.photos).toHaveLength(1);
      const photo = saved.photos[0];
      const detailPath = `/${saved.id}`;
      const photoPath = `${detailPath}/photos/${photo.id}`;
      const callsBefore = service.state.calls.length;
      for (const path of [detailPath, photoPath]) {
        const denied = await handleAgencyAdminRequest(
          adminRequest(path, false),
          dependencies,
        );
        expect(denied.status).toBe(401);
      }
      expect(service.state.calls).toHaveLength(callsBefore);
      service.state.trustedAdmin = false;
      const forgedRole = await handleAgencyAdminRequest(
        adminRequest(detailPath),
        dependencies,
      );
      expect(forgedRole.status).toBe(403);
      expect(service.state.calls.slice(callsBefore)).toEqual([
        { path: "/auth/v1/user", method: "GET" },
      ]);
      service.state.trustedAdmin = true;
      const reviewed = await handleAgencyAdminRequest(
        adminRequest(detailPath),
        dependencies,
      );
      expect(reviewed.status).toBe(200);
      const detail = (await reviewed.json()) as AdminApplicationDetail;
      expect(detail).toMatchObject({
        ...applicant,
        market,
        photoCount: 1,
        revision: 0,
      });
      expect(JSON.stringify(detail)).not.toContain(photo.privatePath);
      expect(JSON.stringify(detail)).not.toContain(configuration.secretKey);
      const viewedPhoto = await handleAgencyAdminRequest(
        adminRequest(photoPath),
        dependencies,
      );
      expect(viewedPhoto.status).toBe(200);
      expect(viewedPhoto.headers.get("cache-control")).toBe(
        "no-store, private",
      );
      expect(viewedPhoto.headers.get("x-robots-tag")).toContain("noindex");
      expect(new Uint8Array(await viewedPhoto.arrayBuffer())).toEqual(
        photoFixtures.png,
      );

      const withdraw = (email: string) =>
        handleApplicationWithdrawal(
          new Request(`${origin}/api/application-withdrawal`, {
            method: "POST",
            headers: { origin, "content-type": "application/json" },
            body: JSON.stringify({
              reference: receipt.reference,
              email,
              confirm: true,
            }),
          }),
          dependencies,
        );
      const incorrectEmail = await withdraw("different@example.invalid");
      expect(incorrectEmail.status).toBe(200);
      expect(await incorrectEmail.json()).toEqual({ ok: true });
      expect(service.state.row).toBe(saved);
      expect(service.state.objects.size).toBe(1);
      const withdrawn = await withdraw(applicant.email);
      expect(withdrawn.status).toBe(200);
      expect(await withdrawn.json()).toEqual({ ok: true });
      expect(service.state.row).toBeNull();
      expect(service.state.objects.size).toBe(0);
      expect(
        service.state.calls.filter((call) => call.method === "DELETE"),
      ).toEqual([
        {
          path: `/storage/v1/object/${APPLICATION_PHOTOS_BUCKET}`,
          method: "DELETE",
        },
        { path: `/rest/v1/${APPLICATIONS_TABLE}`, method: "DELETE" },
      ]);
      for (const path of [detailPath, photoPath]) {
        const absent = await handleAgencyAdminRequest(
          adminRequest(path),
          dependencies,
        );
        expect(absent.status).toBe(404);
      }
      const repeated = await withdraw(applicant.email);
      expect(repeated.status).toBe(200);
      expect(await repeated.json()).toEqual({ ok: true });
      expect(
        service.state.calls.filter((call) => call.method === "DELETE"),
      ).toHaveLength(2);
      expect(externalFetch).not.toHaveBeenCalled();
    },
  );
});
