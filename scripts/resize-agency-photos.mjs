import { mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { COLLAGE_PHOTOS } from "../src/agency/visual/photo-assets.ts";

// Mechanical resizing of existing licensed photographs; no crops or generated
// content. Originals and source/permission records remain unchanged.
const widths = [160, 320, 640, 960];
const directory = resolve("public/agency/photos/optimized");
mkdirSync(directory, { recursive: true });
let written = 0;
for (const { file: name, stem, width: nativeWidth } of COLLAGE_PHOTOS) {
  // Never label an unscaled 800px source as a 960w candidate.
  for (const oversized of widths.filter((width) => width > nativeWidth))
    rmSync(resolve(directory, `${stem}-${oversized}.webp`), { force: true });
  for (const width of [
    ...new Set(widths.map((width) => Math.min(width, nativeWidth))),
  ]) {
    const output = resolve(directory, `${stem}-${width}.webp`);
    const result = spawnSync(
      "magick",
      [
        resolve("public/agency/photos", name),
        "-auto-orient",
        "-resize",
        `${width}x>`,
        "-colorspace",
        "sRGB",
        "-strip",
        "-quality",
        "84",
        output,
      ],
      { encoding: "utf8" },
    );
    if (result.status !== 0)
      throw new Error(`Photo resize failed: ${name} at ${width}px`);
    written += 1;
  }
}
console.log(`Created ${written} faithful responsive WebP derivatives.`);
