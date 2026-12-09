import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { services } from "@/data/services";
import { areas } from "@/data/areas";
import { posts } from "@/data/blog";
import { SITE_URL } from "@/data/site";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const staticLastMod = "2026-12-09";

        const entries: { path: string; lastmod: string }[] = [
          { path: "/", lastmod: staticLastMod },
          { path: "/services", lastmod: staticLastMod },
          { path: "/service-areas", lastmod: staticLastMod },
          { path: "/about", lastmod: staticLastMod },
          { path: "/reviews", lastmod: staticLastMod },
          { path: "/contact", lastmod: staticLastMod },
          { path: "/commercial-plumbing-mesa-az", lastmod: staticLastMod },
          { path: "/blog", lastmod: staticLastMod },
          ...posts.map((p) => ({
            path: `/blog/${p.slug}`,
            lastmod: p.updatedDate || p.date || staticLastMod,
          })),
          ...services.map((s) => ({ path: `/${s.slug}`, lastmod: staticLastMod })),
          ...areas.map((a) => ({ path: `/${a.slug}`, lastmod: staticLastMod })),
        ];

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...entries.map((e) =>
            [
              `  <url>`,
              `    <loc>${SITE_URL}${e.path === "/" ? "/" : e.path}</loc>`,
              `    <lastmod>${e.lastmod}</lastmod>`,
              `  </url>`,
            ].join("\n"),
          ),
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
