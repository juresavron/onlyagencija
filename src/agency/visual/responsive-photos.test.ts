import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { COLLAGE_PHOTOS } from "./photo-assets";
import { collagePhotoSources } from "./responsive-photos";

describe("responsive agency photographs", () => {
  it.each(COLLAGE_PHOTOS)(
    "serves existing bounded candidates for $file",
    (photo) => {
      for (const role of ["main", "frame", "thumbnail"] as const) {
        const sources = collagePhotoSources(photo.file, role);
        expect(existsSync(resolve("public", sources.src.slice(1)))).toBe(true);
        if (!sources.srcSet) continue;
        const candidates = sources.srcSet.split(", ").map((candidate) => {
          const [url, descriptor] = candidate.split(" ");
          const width = Number(descriptor.slice(0, -1));
          expect(existsSync(resolve("public", url.slice(1)))).toBe(true);
          expect(width).toBeLessThanOrEqual(photo.width);
          return width;
        });
        expect(new Set(candidates).size).toBe(candidates.length);
      }
    },
  );

  it("uses the native 564px poolside source instead of requesting a missing 640px file", () => {
    const sources = collagePhotoSources("course-poolside.jpg", "main");
    expect(sources.src).toBe(
      "/agency/photos/optimized/course-poolside-564.webp",
    );
    expect(sources.srcSet).not.toContain("640");
    expect(sources.srcSet).not.toContain("960");
  });

  it("rejects an unregistered photograph", () => {
    expect(() => collagePhotoSources("unapproved.jpg", "main")).toThrow(
      "Unregistered agency photograph.",
    );
  });
});
