import { allSitemapGroups, priorityFor } from "@/lib/static-pages";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return allSitemapGroups().map((g) => ({ name: `${g.name}.xml` }));
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET(_req: Request, ctx: { params: Promise<{ name: string }> }) {
  const { name } = await ctx.params;
  const group = allSitemapGroups().find((g) => `${g.name}.xml` === name);
  if (!group) return new Response("Not found", { status: 404 });
  const body = group.urls
    .map((u) => {
      const priority = priorityFor(u.loc);
      const priorityTag = priority === undefined ? "" : `<priority>${priority.toFixed(2)}</priority>`;
      return `  <url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod>${priorityTag}</url>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } });
}