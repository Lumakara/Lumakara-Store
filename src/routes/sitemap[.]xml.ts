import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { articles } from "@/lib/content-data";

const BASE_URL = "";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const staticPaths: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/products", changefreq: "daily", priority: "0.9" },
          { path: "/services", changefreq: "weekly", priority: "0.8" },
          { path: "/blog", changefreq: "daily", priority: "0.9" },
          { path: "/about", changefreq: "monthly", priority: "0.6" },
          { path: "/contact", changefreq: "monthly", priority: "0.5" },
          { path: "/faq", changefreq: "monthly", priority: "0.6" },
          { path: "/careers", changefreq: "monthly", priority: "0.4" },
          { path: "/press", changefreq: "monthly", priority: "0.4" },
          { path: "/partnership", changefreq: "monthly", priority: "0.4" },
          { path: "/affiliate", changefreq: "monthly", priority: "0.4" },
          { path: "/community", changefreq: "monthly", priority: "0.4" },
          { path: "/newsletter", changefreq: "monthly", priority: "0.4" },
          { path: "/promotions", changefreq: "weekly", priority: "0.7" },
          { path: "/announcements", changefreq: "weekly", priority: "0.5" },
          { path: "/releases", changefreq: "weekly", priority: "0.5" },
          { path: "/status", changefreq: "daily", priority: "0.3" },
        ];

        const articleEntries: SitemapEntry[] = articles.map((a) => ({
          path: `/blog/${a.slug}`,
          lastmod: a.updated ?? a.date,
          changefreq: "monthly",
          priority: "0.7",
        }));

        const entries = [...staticPaths, ...articleEntries];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
