import { describe, expect, it, vi } from "vitest";
import { agencyMarkets } from "./agency/markets";
import { localizedPath, TENANTS } from "./tenants";
// Exercise the real router callbacks without importing unrelated route loaders.
vi.mock("./routeTree.gen", () => ({ routeTree: {} }));
import { tenantRewrite } from "./router";

describe("actual router country-host integration", () => {
  it.each(agencyMarkets.filter((market) => market.directoryDomain))(
    "uses the $label agency page on SSR input and the country root on client output",
    (market) => {
      const publicUrl = new URL(
        `https://${market.directoryDomain}/?service=content`,
      );
      const internal = tenantRewrite.input({ url: publicUrl });
      expect(internal?.pathname).toBe(`/markets/${market.id}`);
      expect(tenantRewrite.output({ url: internal! })?.href).toBe(
        publicUrl.href,
      );
    },
  );

  it("keeps central agency paths and unknown hosts out of the country rewrite", () => {
    for (const host of [
      "onlytop-agency.worldfans.workers.dev",
      "unrelated.test",
    ])
      expect(
        tenantRewrite.input({ url: new URL(`https://${host}/`) }),
      ).toBeUndefined();
  });

  it.each(Object.values(TENANTS))(
    "preserves the retained $domain tenant path output",
    (tenant) => {
      const url = new URL(`https://${tenant.domain}/creators`);
      const expectedPath = localizedPath(tenant, "/creators");
      const actual = tenantRewrite.output({ url });
      expect(actual?.pathname ?? url.pathname).toBe(expectedPath);
    },
  );
});
