import roadmapHtml from "../content/roadmap.html?raw";

const ROADMAP_PATHS = new Set(["/roadmap", "/roadmap/", "/roadmap.html"]);

/** Standalone landing page (own document, not the React shell). */
export function roadmapPageResponse(request: Request): Response | null {
  const url = new URL(request.url);
  if (!ROADMAP_PATHS.has(url.pathname)) return null;

  // Keep the canonical .html URL working; the named page is /roadmap.
  if (url.pathname !== "/roadmap.html") {
    return Response.redirect(new URL("/roadmap.html" + url.search, url.origin).href, 302);
  }

  return new Response(roadmapHtml, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  });
}
