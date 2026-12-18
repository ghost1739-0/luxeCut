import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = ""; // set once a custom domain is assigned

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", priority: "1.0", changefreq: "weekly" },
          { path: "/services", priority: "0.9", changefreq: "weekly" },
          { path: "/barbers", priority: "0.8", changefreq: "monthly" },
          { path: "/book", priority: "0.9", changefreq: "weekly" },
          { path: "/contact", priority: "0.7", changefreq: "monthly" },
          { path: "/kvkk", priority: "0.3", changefreq: "yearly" },
          { path: "/gizlilik", priority: "0.3", changefreq: "yearly" },
          { path: "/cerez", priority: "0.3", changefreq: "yearly" },
        ];
        const urls = entries.map((e) =>
          `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
        );
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
