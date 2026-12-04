import { describe, expect, it, vi } from "vitest";
import { shareModuleLoads } from "./module-load";

describe("immutable module imports", () => {
  it("shares concurrent imports only within the same module key", async () => {
    const load = shareModuleLoads<string>();
    const loader = vi.fn(async () => "catalog");
    const a = load("hr", loader);
    const b = load("hr", loader);
    expect(a).toBe(b);
    expect(await Promise.all([a, b, load("nb", loader)])).toEqual([
      "catalog",
      "catalog",
      "catalog",
    ]);
    expect(loader).toHaveBeenCalledTimes(2);
  });
  it("evicts a failed import so a later request can retry", async () => {
    const load = shareModuleLoads<string>();
    await expect(
      load("hr", () => Promise.reject(new Error("offline"))),
    ).rejects.toThrow("offline");
    await expect(load("hr", async () => "recovered")).resolves.toBe(
      "recovered",
    );
  });
});
