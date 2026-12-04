import { defineConfig } from "vitest/config";
import tsConfigPaths from "vite-tsconfig-paths";
import viteReact from "@vitejs/plugin-react";

// Minimal test harness: resolves the "@/" alias (via tsconfig paths) and
// transforms TSX. Deliberately omits the Cloudflare/TanStack-Start build
// plugins — unit tests exercise plain modules, not the worker/SSR pipeline.
export default defineConfig({
  plugins: [tsConfigPaths({ projects: ["./tsconfig.json"] }), viteReact()],
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
