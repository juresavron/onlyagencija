// Per-tenant favicon, generated from the resolved SiteConfig. Renders the
// brand initials (wordmark prefix initial + "F", e.g. GreeceFans -> "GF",
// BosnaFans -> "BF") in white on the tenant's accent square — so every site
// shows its OWN mark in browser tabs and Google Search Console, instead of the
// single shared "HF" PNG that every tenant used to ship from public/. Unknown
// production hosts 404 (never serve one tenant's identity on another's domain).
import { createFileRoute } from "@tanstack/react-router";
import { resolveTenant } from "@/tenants";

/**
 * The tenant's country badge — its key, uppercased: "gr" -> "GR",
 * "sct" -> "SCT". Already ASCII and already unique, since the key is the
 * TENANTS map key and checkTenantConfig pins each config's `key` to it.
 *
 * This used to be wordmark initials (first letter of each half: "GreeceFans"
 * -> "GF"), which collided badly. Sixteen of twenty-five tenants shipped a
 * favicon byte-identical to another's, because every tenant also shares one
 * accent colour: ch/fi/rs/sct/se were all "SF", nl/no/nz all "NF", plus de+dk,
 * pl+pt, ie+it and ba+be. A third of the network was one indistinguishable
 * mark in a tab bar and in Google's SERP — the same class of bug as the
 * ItaliaFans/HrvatskaFans mix-up that /favicon.ico was added to fix, and
 * invisible to the deploy's favicon check, which only compares redirect paths.
 */
function brandInitials(key: string): string {
  return key.toUpperCase();
}

function xmlEscape(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const Route = createFileRoute("/icon.svg")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const tenant = resolveTenant(
          new URL(request.url).hostname ?? request.headers.get("host"),
        );
        if (!tenant) return new Response("Not Found", { status: 404 });

        const letters = brandInitials(tenant.key);
        // sct is the one three-character key; at the two-glyph size it would
        // run past the 64px tile.
        const fontSize = letters.length >= 3 ? 24 : 34;
        // Accent square + large white initials, matching the original HF
        // brand mark (big bold letters, slight corner rounding). Vertical
        // centring uses the alphabetic baseline (y = cap-centre) rather than
        // dominant-baseline, which some favicon renderers ignore.
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="${xmlEscape(tenant.name)}"><rect width="64" height="64" rx="10" fill="${tenant.themeColor}"/><text x="32" y="44" text-anchor="middle" font-family="system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif" font-size="${fontSize}" font-weight="700" letter-spacing="-1.5" fill="#ffffff">${letters}</text></svg>`;

        return new Response(svg, {
          status: 200,
          headers: {
            "Content-Type": "image/svg+xml; charset=utf-8",
            // CDN keys on host + path, so per-host caching of this per-tenant
            // icon is safe.
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
          },
        });
      },
    },
  },
});
