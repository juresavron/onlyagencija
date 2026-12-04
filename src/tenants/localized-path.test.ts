import { describe, it, expect } from "vitest";
import { TENANTS, localizedPath, internalPath } from "./index";

/**
 * The worker 301s a request whose path is not already the tenant's localized
 * form (src/server.ts). That redirect can only be safe if its TARGET never
 * matches the same condition — otherwise every non-English domain enters an
 * infinite redirect loop, and there is no way to test that against production
 * before it is production.
 *
 * So the property is asserted here instead, for every tenant × every route:
 *
 *   localizedPath(t, internalPath(t, L)) === L      for L already localized
 *
 * i.e. the redirect is idempotent on its own output. The existing round-trip
 * property (internal → localized → internal) is not enough on its own: it says
 * the mapping is reversible, not that applying it twice is a no-op, and it is
 * the second one the redirect actually depends on.
 */

const tenants = Object.values(TENANTS);
// Routes that take a parameter, exercised with a realistic segment so prefix
// collisions like /creadoras vs /creadora are covered too.
const SAMPLES = ["ana-maria", "praha", "fitness"];

describe("localizedPath idempotence (worker 301 loop safety)", () => {
  it("covers every live and pre-live tenant", () => {
    expect(tenants.length).toBeGreaterThanOrEqual(19);
  });

  for (const t of tenants) {
    it(`${t.key}: redirect target is stable for every route`, () => {
      for (const internal of Object.keys(t.routeSlugs)) {
        const paths = [
          localizedPath(t, internal),
          ...SAMPLES.map((s) =>
            internal === "/" ? "/" : localizedPath(t, `${internal}/${s}`),
          ),
        ];
        for (const localized of paths) {
          const again = localizedPath(t, internalPath(t, localized));
          expect(
            again,
            `${t.key}: ${localized} would redirect to ${again} and loop`,
          ).toBe(localized);
        }
      }
    });
  }

  it("still round-trips internal → localized → internal", () => {
    for (const t of tenants) {
      for (const internal of Object.keys(t.routeSlugs)) {
        expect(internalPath(t, localizedPath(t, internal))).toBe(internal);
      }
    }
  });

  it("leaves an unknown path alone rather than redirecting it somewhere", () => {
    // A path that matches no slug must be returned unchanged, or the worker
    // would 301 a 404 into a different 404.
    for (const t of tenants) {
      expect(localizedPath(t, "/not-a-route")).toBe("/not-a-route");
      expect(internalPath(t, "/not-a-route")).toBe("/not-a-route");
    }
  });
});
