import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { compile } from "@tailwindcss/node";
import { Scanner } from "@tailwindcss/oxide";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const sourceRoot = fileURLToPath(new URL("../", import.meta.url));

function localImport(specifier: string, importer: string) {
  const base = specifier.startsWith("@/")
    ? join(sourceRoot, specifier.slice(2))
    : specifier.startsWith(".")
      ? resolve(dirname(importer), specifier)
      : undefined;
  if (!base) return;
  return [
    base,
    ...[".ts", ".tsx", ".js", ".jsx", "/index.ts", "/index.tsx"].map(
      (suffix) => base + suffix,
    ),
  ].find((file) => existsSync(file) && statSync(file).isFile());
}

describe("agency Tailwind source coverage", () => {
  it("retains utilities from real shared public, demo and private-admin dependencies", async () => {
    const stylesheet = await compile(
      readFileSync(join(sourceRoot, "styles.css"), "utf8"),
      { base: sourceRoot, onDependency() {} },
    );
    const scanner = new Scanner({ sources: stylesheet.sources });
    scanner.scan();
    const scanned = new Set(scanner.files);
    const agencyRoot = join(sourceRoot, "agency");
    const pending = readdirSync(agencyRoot, {
      recursive: true,
      encoding: "utf8",
    })
      .filter((file) => /\.[jt]sx?$/.test(file) && !file.includes(".test."))
      .map((file) => join(agencyRoot, file));
    const visited = new Set<string>();
    const missing: string[] = [];

    // Follow actual imports rather than mirroring the CSS allowlist: adding a
    // new shared component must not silently remove its utility classes.
    while (pending.length) {
      const file = pending.pop()!;
      if (visited.has(file) || !/\.[jt]sx?$/.test(file)) continue;
      visited.add(file);
      const content = readFileSync(file, "utf8");
      if (/\bclassName\b|\bcva\s*\(/.test(content) && !scanned.has(file)) {
        missing.push(relative(sourceRoot, file));
      }
      for (const imported of ts.preProcessFile(content, true, true)
        .importedFiles) {
        const dependency = localImport(imported.fileName, file);
        if (dependency) pending.push(dependency);
      }
    }

    expect(missing.sort()).toEqual([]);
    // Root errors and the progressive-hydration recovery notice have markup
    // outside the agency import graph and also need styled first rendering.
    expect(scanned.has(join(sourceRoot, "routes/__root.tsx"))).toBe(true);
    expect(scanned.has(join(sourceRoot, "client.tsx"))).toBe(true);
  });
});
