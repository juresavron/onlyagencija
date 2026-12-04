import { describe, it, expect } from "vitest";
import { TENANTS } from "./index";
import { checkAllTenants, checkTenantConfig } from "./launch-readiness";
import type { SiteConfig } from "./types";

describe("tenant launch-readiness (config invariants)", () => {
  it("every registered tenant passes all config invariants", () => {
    const violations = checkAllTenants(TENANTS);
    // Surface every violation in the failure message so a broken new country
    // is obvious in CI output.
    expect(violations, `\n${violations.join("\n")}`).toEqual([]);
  });

  it("catches a broken tenant config (the gate is not a no-op)", () => {
    const broken: SiteConfig = {
      ...TENANTS.gr,
      siteUrl: "https://wrong.example.com", // brand ↔ URL mismatch
      ageGateStorageKey: "typo-age-verified", // convention break
      routeSlugs: {
        ...TENANTS.gr.routeSlugs,
        "/creators": "/δημιουργοί", // non-Latin slug
      },
    };
    const errs = checkTenantConfig(broken, "gr");
    expect(errs.some((e) => e.includes("siteUrl"))).toBe(true);
    expect(errs.some((e) => e.includes("ageGateStorageKey"))).toBe(true);
    expect(errs.some((e) => e.includes("Latin-ASCII"))).toBe(true);
  });

  it("flags a duplicate domain across tenants", () => {
    const errs = checkAllTenants({
      gr: TENANTS.gr,
      clone: { ...TENANTS.gr, key: "clone" }, // same domain as gr
    });
    expect(errs.some((e) => e.includes('domain "greecefans.com" also used'))).toBe(
      true,
    );
  });
});
