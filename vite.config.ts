// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const ROADMAP_HTML_PATH = resolve("src/content/roadmap.html");

function roadmapDevPage(path: string | undefined) {
  if (path === "/roadmap" || path === "/roadmap/") return "redirect" as const;
  if (path === "/roadmap.html") return "html" as const;
  return null;
}

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split("?")[0];
        if (path === "/favicon.ico") {
          res.statusCode = 302;
          res.setHeader("Location", "/CloudVaathiLogo.png");
          res.end();
          return;
        }
        const roadmap = roadmapDevPage(path);
        if (roadmap === "redirect") {
          const search = req.url?.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
          res.statusCode = 302;
          res.setHeader("Location", `/roadmap.html${search}`);
          res.end();
          return;
        }
        if (roadmap === "html") {
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(readFileSync(ROADMAP_HTML_PATH, "utf8"));
          return;
        }
        next();
      });
    },
  },
});
