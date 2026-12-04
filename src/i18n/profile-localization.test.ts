import { beforeAll, describe, expect, it } from "vitest";
import { TENANTS } from "@/tenants";
import { cityDisplay, isUndisclosedCity } from "@/lib/locative";
import { getMessages, loadMessages, msg, tenantParams } from "./index";

beforeAll(async () => {
  await Promise.all(
    Object.values(TENANTS).map((tenant) => loadMessages(tenant.locale.lang)),
  );
});

describe("profile facts remain distinct from directory market", () => {
  it("does not turn an undisclosed city into a nationwide location", () => {
    for (const tenant of Object.values(TENANTS)) {
      const unknown = cityDisplay(tenant, " - ");
      expect(unknown, tenant.key).not.toContain(tenant.seo.country);
      expect(unknown, tenant.key).not.toBe("");
      expect(cityDisplay(tenant, ""), tenant.key).toBe(unknown);
      expect(cityDisplay(tenant, "  Sample city  "), tenant.key).toBe(
        "Sample city",
      );
    }
    expect(cityDisplay(TENANTS.pt, "-")).toBe("Localização não indicada");
    expect(cityDisplay(TENANTS.gb, "-")).toBe("Location not disclosed");
    expect(isUndisclosedCity("—")).toBe(true);
  });

  it("does not infer a profile nationality or location from the site locale", () => {
    const keys = [
      "dir.card.imageAlt",
      "dir.card.imageAlt.noCity",
      "profile.avatarAlt",
      "profile.avatarAlt.noCity",
      "profile.metaTitle.withCity",
      "profile.metaTitle.noCity",
      "profile.metaDesc.withCity",
      "profile.metaDesc.noCity",
      "profile.bio.fallback",
    ] as const;
    for (const tenant of Object.values(TENANTS)) {
      const messages = getMessages(tenant.locale.lang);
      for (const key of keys) {
        const rendered = msg(messages, key, {
          ...tenantParams(tenant),
          country: "UnverifiedCountry",
          demonym: "UnverifiedNationality",
          demonymSingular: "UnverifiedNationality",
          city: "UnverifiedCity",
          name: "SampleCreator",
          site: "DirectoryBrand",
        });
        expect(rendered, `${tenant.key}: ${key}`).toContain("SampleCreator");
        expect(rendered, `${tenant.key}: ${key}`).not.toMatch(
          /Unverified|\{\w+\}/,
        );
      }
    }
  });

  it("keeps the recommendation method independent of a claimed review date", () => {
    for (const tenant of Object.values(TENANTS)) {
      const messages = getMessages(tenant.locale.lang);
      const method = msg(messages, "dir.best.methodology");
      expect(method, tenant.key).not.toBe("dir.best.methodology");
      expect(method, tenant.key).not.toContain("{date}");
      expect(method.length, tenant.key).toBeGreaterThan(20);
    }
  });

  it("uses Portuguese singular wording for a creator invitation", () => {
    const tenant = TENANTS.pt;
    const messages = getMessages(tenant.locale.lang);
    const invitation = msg(messages, "home.cta.text", tenantParams(tenant));
    expect(invitation).toContain("criadora OnlyFans portuguesa");
    expect(invitation).not.toContain("portuguesas");
    expect(msg(messages, "home.meta.title", tenantParams(tenant))).toContain(
      "Portugal",
    );
  });
});
