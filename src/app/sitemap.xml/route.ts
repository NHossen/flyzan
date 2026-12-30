import { absoluteUrl } from "@/config/site";
import { maxLastmod } from "@/lib/sitemap-data";
import { allSitemapGroups } from "@/lib/static-pages";

export const dynamic = "force-static";

/** Sitemap index: one entry per logical sitemap. Submit only this URL to search engines. */
export function GET() {
  const body = allSitemapGroups()
    .map((g) => `  <sitemap><loc>${absoluteUrl(`/sitemaps/${g.name}.xml`)}</loc><lastmod>${maxLastmod(g.urls)}</lastmod></sitemap>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } });
}