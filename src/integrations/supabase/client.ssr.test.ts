import { describe, it, expect } from "vitest";

/**
 * The browser Supabase client must be IMPORTABLE on the server.
 *
 * It is constructed at module scope, so anything it touches at module scope
 * runs the moment a file imports it — including during SSR, where there is no
 * DOM. When `storage: localStorage` was unguarded, `/contact` imported this
 * module through lib/contact.ts, the import threw, the route module never
 * loaded, and every one of the 19 domains served Google a ~6 KB shell with no
 * h1, no form and no footer on a URL that is in all 19 sitemaps. Nothing
 * failed loudly: the page 200s and hydrates fine in a browser.
 *
 * vitest runs in the node environment, so this file has no DOM either — which
 * is exactly the condition that reproduces the bug.
 */

describe("supabase browser client", () => {
  it("has no DOM available in this environment", () => {
    // Guards the guard: if the test env ever gains a window, the import below
    // stops proving anything and this fails first, loudly.
    expect(typeof window).toBe("undefined");
  });

  it("imports without a DOM", async () => {
    const mod = await import("./client");
    expect(mod.supabase).toBeDefined();
  });

  it("lets a module that uses it be imported on the server", async () => {
    // The actual regression: this is the import chain /contact walks.
    const mod = await import("@/lib/contact");
    expect(typeof mod.submitContactMessage).toBe("function");
  });
});
