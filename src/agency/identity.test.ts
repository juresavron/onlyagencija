import { describe, expect, it } from "vitest";
import { isAgencyPath } from "./identity";

describe("agency identity", () => {
  it("keeps unknown URLs and application notices in the agency", () => {
    for (const path of [
      "/",
      "/apply",
      "/privacy",
      "/terms",
      "/no-such-page",
      "/services/unknown",
      "/directory/germany",
    ])
      expect(isAgencyPath(path)).toBe(true);
  });
  it("keeps retained template tools and machine routes separate", () => {
    for (const path of [
      "/admin",
      "/admin/orders",
      "/api/applications",
      "/faq",
      "/creators",
      "/robots.txt",
      "/site.webmanifest",
    ])
      expect(isAgencyPath(path)).toBe(false);
  });
});
