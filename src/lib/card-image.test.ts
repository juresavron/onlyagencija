import { afterEach, describe, expect, it, vi } from "vitest";
import { cdnImage } from "./cdn-image";
import { PUBLIC_PROFILE_PREFIX } from "./card-image";
import { serveCardImage } from "./card-image.server";

const image = `${PUBLIC_PROFILE_PREFIX}profiles/creator.rv1.webp`;
const request = (suffix = "?w=360", init?: RequestInit) =>
  new Request(
    `https://hrvatskafans.com/_image/profiles/creator.rv1.webp${suffix}`,
    init,
  );

afterEach(() => vi.unstubAllGlobals());

describe("card image delivery", () => {
  it("uses the same-origin cache only for supported public card transformations", () => {
    expect(cdnImage(image, { w: 360 })).toBe(
      "/_image/profiles/creator.rv1.webp?w=360",
    );
    expect(cdnImage(image, { w: 1200 })).toContain(
      "/storage/v1/render/image/public/",
    );
    expect(cdnImage(image, { w: 360, h: 450, resize: "cover" })).toContain(
      "height=450",
    );
    expect(cdnImage("https://example.com/image.webp", { w: 360 })).toBe(
      "https://example.com/image.webp",
    );
    expect(
      cdnImage(image.replace("profiles/", "private/"), { w: 360 }),
    ).not.toContain("/_image/");
  });

  it.each([
    "?w=9999",
    "?w=360&url=https://example.com",
    "?w=360&w=720",
    "",
    "?w=NaN",
  ])("rejects unsupported image transformations: %s", async (suffix) => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    expect(
      (await serveCardImage(request(suffix), null, undefined)).status,
    ).toBe(404);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("does not accept encoded paths or arbitrary origins", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    for (const path of [
      "profiles/a%2fb.webp",
      "https://example.com/x.webp",
      "profiles/a..b.webp",
    ]) {
      expect(
        (
          await serveCardImage(
            new Request(`https://hrvatskafans.com/_image/${path}?w=360`),
            null,
            undefined,
          )
        ).status,
      ).toBe(404);
    }
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("serves cached bytes without an upstream request and supports HEAD", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    const cache = {
      match: vi.fn<Cache["match"]>().mockImplementation(
        async () =>
          new Response("cached", {
            headers: { "content-type": "image/webp" },
          }),
      ),
      put: vi.fn<Cache["put"]>(),
    };
    const response = await serveCardImage(request(), cache, undefined);
    expect(await response.text()).toBe("cached");
    expect(response.headers.get("x-image-cache")).toBe("HIT");
    expect(
      await (
        await serveCardImage(
          request("?w=360", { method: "HEAD" }),
          cache,
          undefined,
        )
      ).text(),
    ).toBe("");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("streams public image bytes and stores them without forwarding credentials", async () => {
    const fetcher = vi.fn().mockResolvedValue(
      new Response("image-bytes", {
        headers: {
          "content-type": "image/webp",
          "set-cookie": "private=1",
          etag: '"cover-v1"',
        },
      }),
    );
    vi.stubGlobal("fetch", fetcher);
    const cache = {
      match: vi.fn<Cache["match"]>().mockResolvedValue(undefined),
      put: vi.fn<Cache["put"]>().mockResolvedValue(undefined),
    };
    const ctx = { waitUntil: vi.fn() };
    const response = await serveCardImage(
      request("?w=360", {
        headers: { Cookie: "session=secret", Authorization: "Bearer secret" },
      }),
      cache,
      ctx,
    );
    expect(await response.text()).toBe("image-bytes");
    expect(fetcher.mock.calls[0][0]).toBe(
      image.replace("/object/", "/render/image/") +
        "?width=360&quality=70&resize=contain",
    );
    expect(fetcher.mock.calls[0][1].headers).toEqual({ Accept: "image/webp" });
    expect(response.headers.get("set-cookie")).toBeNull();
    expect(response.headers.get("cache-control")).toContain("s-maxage=86400");
    expect(cache.put).toHaveBeenCalledOnce();
    expect(ctx.waitUntil).toHaveBeenCalledOnce();
  });

  it("does not cache upstream errors or HTML responses", async () => {
    const cache = {
      match: vi.fn<Cache["match"]>(),
      put: vi.fn<Cache["put"]>(),
    };
    for (const origin of [
      new Response("missing", { status: 404 }),
      new Response("HTML", { headers: { "content-type": "text/html" } }),
    ]) {
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(origin));
      const response = await serveCardImage(request(), cache, undefined);
      expect([404, 502]).toContain(response.status);
      expect(response.headers.get("cache-control")).toBe("no-store");
    }
    expect(cache.put).not.toHaveBeenCalled();
  });

  it("falls back to the fixed public CDN when the edge fetch fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const response = await serveCardImage(request(), null, undefined);
    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toContain(
      "supabase.co/storage/v1/render/image/public/creator-media/profiles/",
    );
    expect(response.headers.get("cache-control")).toBe("no-store");
  });

  it("rejects writes before fetching Storage", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    expect(
      (
        await serveCardImage(
          request("?w=360", { method: "POST" }),
          null,
          undefined,
        )
      ).status,
    ).toBe(405);
    expect(fetcher).not.toHaveBeenCalled();
  });
});
