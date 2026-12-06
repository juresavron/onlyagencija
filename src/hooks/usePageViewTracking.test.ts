import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";
import { PAGE_TYPES, isDirectoryTraffic } from "./usePageViewTracking";

/**
 * PAGE_TYPES is keyed by TanStack route ID, and a key that does not match a
 * real route fails silently: the page still records, just bucketed as "other".
 * Nothing about the running app looks wrong, and the admin breakdown quietly
 * loses a page. Route IDs also change shape when a route file is renamed
 * (/creator/$slug/{-$src} is not a name anyone retypes correctly), so pin both
 * directions against the generated tree.
 */

const gen = readFileSync(resolve(__dirname, "../routeTree.gen.ts"), "utf8");

/** Resolve full route IDs, including nested market routes. */
const idsInterface =
  gen
    .split("export interface FileRoutesById {")[1]
    ?.split("export interface")[0] ?? "";
const routeIds = new Set(
  [...idsInterface.matchAll(/^ {2}(["'])([^"']+)\1:/gm)]
    .map((match) => match[2])
    .filter((id) => id !== "__root__"),
);

/**
 * Routes that are not pages: the admin panel (authenticated, noindexed, and
 * explicitly skipped by the hook) and machine endpoints that serve XML/text
 * and never mount React at all.
 */
const ADMIN_LEAF_IDS = new Set([
  "/login",
  "/messages",
  "/removals",
  "/sitemap",
  "/taxonomies",
  "/analytics",
  "/managed",
  "/import",
  "/orders",
  "/overview",
]);

const isTrackablePage = (id: string) =>
  isDirectoryTraffic(id) &&
  // The generator also emits admin children under their bare leaf id.
  !id.startsWith("/analytics") &&
  !ADMIN_LEAF_IDS.has(id) &&
  !/\.(xml|txt|svg|ico|webmanifest)$/.test(id);

describe("page-view route mapping", () => {
  it.each([
    ["/", false],
    ["/creators", true],
    ["/design-language", false],
    ["/admin", false],
    ["/admin/login", false],
    ["", false],
  ])("%s has the correct directory traffic policy", (id, expected) => {
    expect(isDirectoryTraffic(id as string)).toBe(expected);
  });
  it("parsed the generated route tree (the suite is not vacuous)", () => {
    expect(routeIds.size).toBeGreaterThan(15);
    expect(routeIds.has("/")).toBe(true);
  });

  it.each(Object.keys(PAGE_TYPES))("%s is a real route id", (id) => {
    expect(
      routeIds.has(id),
      `PAGE_TYPES key "${id}" matches no route in routeTree.gen.ts — page ` +
        `views for it would silently bucket as "other"`,
    ).toBe(true);
  });

  it("keeps the agency homepage outside directory analytics", () => {
    expect(PAGE_TYPES).not.toHaveProperty("/");
    expect(isDirectoryTraffic("/")).toBe(false);
  });

  it("covers every trackable public route", () => {
    const missing = [...routeIds]
      .filter(isTrackablePage)
      .filter((id) => !(id in PAGE_TYPES))
      .sort();
    expect(
      missing,
      `public routes with no PAGE_TYPES entry — they record as "other":\n${missing.join("\n")}`,
    ).toEqual([]);
  });

  it("never maps an admin route", () => {
    expect(
      Object.keys(PAGE_TYPES).filter((id) => id.startsWith("/admin")),
    ).toEqual([]);
  });
});
