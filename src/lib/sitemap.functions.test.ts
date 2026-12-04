import { describe, expect, it, vi } from "vitest";

const mock = vi.hoisted(() => ({
  build: vi.fn(),
  stamp: vi.fn(async () => ({ error: null })),
  record: vi.fn(async () => ({ error: null })),
}));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => {
    const builder = {
      middleware: () => builder,
      handler: (fn: () => Promise<unknown>) => fn,
    };
    return builder;
  },
}));
vi.mock("@/integrations/supabase/auth-middleware", () => ({
  requireSupabaseAuth: {},
}));
vi.mock("@/lib/sitemap.server", () => ({ buildSitemapXml: mock.build }));
vi.mock("@/lib/indexnow", () => ({
  submitIndexNow: async () => ({ status: 200, ok: true }),
}));
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    from: (table: string) => ({
      select: () =>
        table === "sites"
          ? Promise.resolve({
              data: [{ id: "gr", domain: "greecefans.com", is_live: true }],
            })
          : {
              eq: () => ({
                gte: () => ({ limit: async () => ({ data: [], error: null }) }),
              }),
            },
      insert: mock.record,
      upsert: mock.stamp,
    }),
  },
}));
import { pingSearchEngines } from "./sitemap.functions";

describe("admin sitemap health", () => {
  it("reports degraded data as 503 and never records successful freshness", async () => {
    mock.build.mockResolvedValue({
      xml: '<?xml version="1.0"?><urlset><url><loc>https://greecefans.com/</loc></url></urlset>',
      ok: false,
    });
    mock.stamp.mockClear();
    const result = await pingSearchEngines();
    expect(result.ok).toBe(false);
    expect(result.results[0]).toMatchObject({ ok: false, status: 503 });
    expect(mock.stamp).not.toHaveBeenCalled();
  });
  it("records freshness only after a complete valid build", async () => {
    mock.build.mockResolvedValue({
      xml: '<?xml version="1.0"?><urlset><url><loc>https://greecefans.com/</loc></url></urlset>',
      ok: true,
    });
    mock.stamp.mockClear();
    const result = await pingSearchEngines();
    expect(result.ok).toBe(true);
    expect(mock.stamp).toHaveBeenCalledOnce();
  });
});
