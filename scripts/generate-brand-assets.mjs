#!/usr/bin/env node
/**
 * Generate per-tenant raster brand assets: favicons + OG share images.
 *
 * For every tenant in src/tenants/*.ts this renders, via headless Chromium:
 *   public/icons/{key}-32.png   32×32 favicon (initials on accent square, r5)
 *   public/icons/{key}-180.png  180×180 apple-touch-icon (square corners —
 *                               iOS applies its own mask — slightly more pad)
 *   public/icons/{key}-192.png  192×192 PWA icon (r30)
 *   public/icons/{key}-512.png  512×512 PWA icon (r80)
 *   public/og/{key}.jpg         1200×630 OG/share card (dark, two-tone
 *                               wordmark + "OnlyFans {seo.country}" tagline)
 *
 * The initials mark mirrors src/routes/icon[.]svg.tsx: wordmark initials
 * (diacritics folded), white on the tenant themeColor square, corner radius
 * ≈ 10/64 of the tile. Fonts are the site's own woff2 subsets from
 * public/fonts (Space Grotesk display, Inter body — incl. the Greek subsets
 * so e.g. "Ελλάδα" renders without tofu).
 *
 * Tenant data is PARSED from src/tenants/*.ts (uniform literal objects), not
 * hardcoded — re-run this script whenever a tenant is added or renamed:
 *
 *   node scripts/generate-brand-assets.mjs
 *
 * Requires `playwright` in node_modules (no browser download needed when a
 * Chromium already lives under $PLAYWRIGHT_BROWSERS_PATH):
 *   PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm i -D --no-save playwright
 */

import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TENANTS_DIR = path.join(ROOT, "src", "tenants");
const FONTS_DIR = path.join(ROOT, "public", "fonts");
const ICONS_DIR = path.join(ROOT, "public", "icons");
const OG_DIR = path.join(ROOT, "public", "og");

// ---------------------------------------------------------------------------
// Tenant extraction — parse the uniform literal SiteConfig objects.
// ---------------------------------------------------------------------------

const FIELD_RES = {
  key: /\bkey:\s*"([^"]+)"/,
  name: /\bname:\s*"([^"]+)"/,
  wordmark: /\bwordmark:\s*\[\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\]/,
  themeColor: /\bthemeColor:\s*"(#[0-9a-fA-F]{3,8})"/,
  country: /\bseo:\s*\{\s*country:\s*"([^"]+)"/,
};

async function loadTenants() {
  const tenants = [];
  const files = (await readdir(TENANTS_DIR)).filter(
    (f) => f.endsWith(".ts") && !f.endsWith(".test.ts"),
  );
  for (const file of files.sort()) {
    const src = await readFile(path.join(TENANTS_DIR, file), "utf8");
    // Only assigned literal configs, never the type declarations.
    if (!/:\s*SiteConfig\s*=\s*\{/.test(src)) continue;
    const m = Object.fromEntries(
      Object.entries(FIELD_RES).map(([k, re]) => [k, src.match(re)]),
    );
    const found = Object.values(m).filter(Boolean).length;
    if (found === 0) continue; // helper module, not a tenant config
    if (found < Object.keys(FIELD_RES).length) {
      const missing = Object.entries(m)
        .filter(([, v]) => !v)
        .map(([k]) => k);
      throw new Error(
        `src/tenants/${file}: looks like a tenant config but could not parse: ${missing.join(", ")}. ` +
          "Update the field regexes in scripts/generate-brand-assets.mjs.",
      );
    }
    tenants.push({
      file,
      key: m.key[1],
      name: m.name[1],
      wordmark: [m.wordmark[1], m.wordmark[2]],
      themeColor: m.themeColor[1],
      country: m.country[1],
    });
  }
  if (tenants.length === 0)
    throw new Error(`No tenant configs found in ${TENANTS_DIR}`);
  const dupes = tenants
    .map((t) => t.key)
    .filter((k, i, a) => a.indexOf(k) !== i);
  if (dupes.length)
    throw new Error(`Duplicate tenant keys: ${dupes.join(", ")}`);
  return tenants;
}

/**
 * Same mark as src/routes/icon[.]svg.tsx — the tenant key, uppercased.
 *
 * Was wordmark initials, which produced sixteen byte-identical favicons across
 * twenty-five tenants (ch/fi/rs/sct/se all "SF", nl/no/nz all "NF", de+dk,
 * pl+pt, ie+it, ba+be) because the accent colour is shared network-wide. The
 * key is unique by construction, so the marks are too.
 */
function brandInitials(key) {
  return key.toUpperCase();
}

function htmlEscape(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ---------------------------------------------------------------------------
// Fonts — same @font-face subsets/unicode-ranges as src/styles.css, pointed
// at the local woff2 files via file:// URLs.
// ---------------------------------------------------------------------------

const UR = {
  latin:
    "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
  latinExt:
    "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",
  greek:
    "U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF",
  greekExt: "U+1F00-1FFF",
};

function fontUrl(file) {
  return pathToFileURL(path.join(FONTS_DIR, file)).href;
}

function fontFace(family, weights, file, unicodeRange) {
  return `@font-face{font-family:"${family}";font-style:normal;font-weight:${weights};src:url("${fontUrl(file)}") format("woff2");unicode-range:${unicodeRange};}`;
}

const SPACE_GROTESK_FACES =
  fontFace(
    "Space Grotesk",
    "500 700",
    "SpaceGrotesk-var-latin.woff2",
    UR.latin,
  ) +
  fontFace(
    "Space Grotesk",
    "500 700",
    "SpaceGrotesk-var-latin-ext.woff2",
    UR.latinExt,
  );

const INTER_FACES =
  fontFace("Inter", "400 700", "Inter-var-latin.woff2", UR.latin) +
  fontFace("Inter", "400 700", "Inter-var-latin-ext.woff2", UR.latinExt) +
  fontFace("Inter", "400 700", "Inter-var-greek.woff2", UR.greek) +
  fontFace("Inter", "400 700", "Inter-var-greek-ext.woff2", UR.greekExt);

// ---------------------------------------------------------------------------
// Templates
// ---------------------------------------------------------------------------

/**
 * Icon sizes. fontSize tracks the icon[.]svg.tsx proportions (34/64 of the
 * tile ≈ 0.53) with radius ≈ 10/64; the 32px favicon leans bigger/bolder so
 * the letters stay legible in a browser tab, the 180px apple-touch-icon
 * leans smaller (more padding, square corners — iOS rounds it itself).
 */
const ICON_SIZES = [
  { size: 32, radius: 5, fontSize: 18 },
  { size: 180, radius: 0, fontSize: 86 },
  { size: 192, radius: 30, fontSize: 102 },
  { size: 512, radius: 80, fontSize: 272 },
];

function iconHtml(tenant, { size, radius, fontSize }) {
  const letters = htmlEscape(brandInitials(tenant.key));
  // sct is the one three-character key. The tile is flex-centred with
  // overflow:hidden, so a third glyph at the two-glyph size clips its edges
  // rather than shrinking to fit.
  const fs = letters.length >= 3 ? Math.round(fontSize * 0.68) : fontSize;
  return `<!doctype html>
<html><head><meta charset="utf-8"><style>
${SPACE_GROTESK_FACES}
html,body{margin:0;padding:0;background:transparent;}
.tile{width:${size}px;height:${size}px;background:${tenant.themeColor};border-radius:${radius}px;display:flex;align-items:center;justify-content:center;overflow:hidden;}
.tile span{font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:${fs}px;line-height:1;letter-spacing:-0.04em;margin-right:-0.04em;color:#fff;-webkit-font-smoothing:antialiased;}
</style></head><body><div class="tile"><span>${letters}</span></div></body></html>`;
}

function ogHtml(tenant) {
  const [prefix, accent] = tenant.wordmark.map(htmlEscape);
  const letters = htmlEscape(brandInitials(tenant.key));
  const markFs = letters.length >= 3 ? 20 : 30;
  const country = htmlEscape(tenant.country);
  return `<!doctype html>
<html><head><meta charset="utf-8"><style>
${SPACE_GROTESK_FACES}
${INTER_FACES}
html,body{margin:0;padding:0;}
.card{position:relative;width:1200px;height:630px;background:#0c0d10;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;-webkit-font-smoothing:antialiased;}
.wordmark{font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:92px;line-height:1.1;letter-spacing:-0.02em;color:#fff;}
.wordmark b{font-weight:700;color:${tenant.themeColor};}
.tagline{margin-top:26px;font-family:"Inter",sans-serif;font-weight:500;font-size:36px;line-height:1.3;color:#9a9ca3;}
.mark{position:absolute;top:48px;left:48px;width:56px;height:56px;background:${tenant.themeColor};border-radius:9px;display:flex;align-items:center;justify-content:center;}
.mark span{font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:${markFs}px;line-height:1;letter-spacing:-0.04em;margin-right:-0.04em;color:#fff;}
.badge{position:absolute;right:48px;bottom:48px;padding:10px 16px;border:1px solid #333;border-radius:10px;font-family:"Inter",sans-serif;font-weight:500;font-size:22px;line-height:1;color:#9a9ca3;}
</style></head><body><div class="card">
<div class="mark"><span>${letters}</span></div>
<div class="wordmark">${prefix}<b>${accent}</b></div>
<div class="tagline">OnlyFans ${country}</div>
<div class="badge">18+</div>
</div></body></html>`;
}

// ---------------------------------------------------------------------------
// Browser
// ---------------------------------------------------------------------------

const LAUNCH_ARGS = [
  "--no-sandbox",
  "--disable-dev-shm-usage",
  "--force-color-profile=srgb",
  "--disable-lcd-text",
  "--font-render-hinting=none",
  "--hide-scrollbars",
  // The templates are file:// pages loading file:// woff2 subresources.
  "--allow-file-access-from-files",
];

async function importPlaywright() {
  try {
    return await import("playwright");
  } catch {
    throw new Error(
      "playwright is not installed. Run: PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm i -D --no-save playwright",
    );
  }
}

/**
 * Launch the registry-managed Chromium; when the installed playwright version
 * expects a different browser revision than the one under
 * $PLAYWRIGHT_BROWSERS_PATH, fall back to whatever chromium build exists
 * there and launch it via executablePath.
 */
async function launchChromium(chromium) {
  try {
    return await chromium.launch({ args: LAUNCH_ARGS });
  } catch (err) {
    const roots = [
      process.env.PLAYWRIGHT_BROWSERS_PATH,
      "/opt/pw-browsers",
    ].filter(Boolean);
    const candidates = [];
    for (const root of roots) {
      candidates.push(path.join(root, "chromium")); // convenience symlink
      let entries = [];
      try {
        entries = await readdir(root);
      } catch {
        continue;
      }
      for (const e of entries) {
        if (/^chromium-\d+$/.test(e))
          candidates.push(path.join(root, e, "chrome-linux", "chrome"));
      }
    }
    for (const executablePath of candidates) {
      try {
        await stat(executablePath);
      } catch {
        continue;
      }
      try {
        return await chromium.launch({ executablePath, args: LAUNCH_ARGS });
      } catch {
        /* try next candidate */
      }
    }
    throw err;
  }
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

async function renderShot(
  page,
  tmpDir,
  name,
  html,
  { width, height, screenshot },
) {
  const htmlPath = path.join(tmpDir, `${name}.html`);
  await writeFile(htmlPath, html, "utf8");
  await page.setViewportSize({ width, height });
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "load" });
  const fontsOk = await page.evaluate(async () => {
    await document.fonts.ready;
    return {
      spaceGrotesk: document.fonts.check('700 32px "Space Grotesk"'),
      inter: document.fonts.check('500 32px "Inter"'),
    };
  });
  if (!fontsOk.spaceGrotesk) {
    throw new Error(
      `${name}: Space Grotesk did not load — check public/fonts and file:// access`,
    );
  }
  await page.screenshot(screenshot);
  const { size } = await stat(screenshot.path);
  return size;
}

async function main() {
  const { chromium } = await importPlaywright();
  const tenants = await loadTenants();
  console.log(
    `Parsed ${tenants.length} tenants: ${tenants.map((t) => t.key).join(", ")}`,
  );

  await mkdir(ICONS_DIR, { recursive: true });
  await mkdir(OG_DIR, { recursive: true });
  const tmpDir = await mkdtemp(path.join(os.tmpdir(), "brand-assets-"));

  const browser = await launchChromium(chromium);
  const failures = [];
  let generated = 0;
  try {
    const context = await browser.newContext({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    for (const tenant of tenants) {
      const initials = brandInitials(tenant.key);
      const outputs = [];

      for (const spec of ICON_SIZES) {
        const outPath = path.join(ICONS_DIR, `${tenant.key}-${spec.size}.png`);
        const bytes = await renderShot(
          page,
          tmpDir,
          `${tenant.key}-${spec.size}`,
          iconHtml(tenant, spec),
          {
            width: spec.size,
            height: spec.size,
            // Transparent rounded corners for the radiused sizes.
            screenshot: { path: outPath, type: "png", omitBackground: true },
          },
        );
        generated += 1;
        outputs.push(`${spec.size}px ${bytes}B`);
        if (bytes < 300)
          failures.push(`${outPath} suspiciously small (${bytes}B)`);
      }

      const ogPath = path.join(OG_DIR, `${tenant.key}.jpg`);
      const ogBytes = await renderShot(
        page,
        tmpDir,
        `og-${tenant.key}`,
        ogHtml(tenant),
        {
          width: 1200,
          height: 630,
          screenshot: { path: ogPath, type: "jpeg", quality: 85 },
        },
      );
      generated += 1;
      if (ogBytes < 10_000)
        failures.push(`${ogPath} suspiciously small (${ogBytes}B)`);

      console.log(
        `  ${tenant.key.padEnd(4)} ${initials}  icons[${outputs.join(", ")}]  og ${ogBytes}B  ("OnlyFans ${tenant.country}")`,
      );
    }
  } finally {
    await browser.close();
    await rm(tmpDir, { recursive: true, force: true });
  }

  if (failures.length) {
    console.error(`\nFAILED size checks:\n  ${failures.join("\n  ")}`);
    process.exit(1);
  }
  console.log(
    `\nDone: ${generated} files (${tenants.length} tenants × 5 assets).`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
