import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";

// Explicit plugin pipeline (no wrapper packages): the Cloudflare plugin is a
// hard dependency of the build — if it fails to load, the build fails loudly
// instead of silently producing a non-worker layout.
export default defineConfig(({ command }) => ({
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    // Build-only: produces dist/server (worker + wrangler.json) + dist/client.
    ...(command === "build"
      ? [cloudflare({ viteEnvironment: { name: "ssr" } })]
      : []),
    tanstackStart({
      // Route SSR through src/server.ts (edge 404 for unknown hosts, branded
      // errors, public-HTML cache headers).
      server: {
        entry: "server",
        // Render route styles in the initial HTML, using Start's hydration-
        // aware implementation so CSS needs no blocking network round trip.
        build: { inlineCss: true },
      },
      // Custom client entry: preloads the tenant's message catalog + content
      // pack before hydrateRoot, since both now load on demand (see
      // src/client.tsx).
      client: { entry: "client" },
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
    }),
    viteReact(),
  ],
  build: {
    // The app has one global stylesheet, inlined by Start above. Extracting it
    // once prevents Vite from inserting it again for deferred route imports.
    cssCodeSplit: false,
  },
  resolve: {
    dedupe: [
      "react",
      "react-dom",
      "@tanstack/react-router",
      "@tanstack/react-start",
    ],
  },
}));
