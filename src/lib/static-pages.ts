import { absoluteUrl } from "@/config/site";
import { sitemapGroups } from "@/lib/sitemap-data";

/**
 * Add new static pages here.
 * lastmod = the date the page content last changed (YYYY-MM-DD).
 * priority = 0.0 to 1.0
 */
export const staticPages: { path: string; label: string; lastmod: string; priority: number }[] = [
  { path: "/visa/visa-guide", label: "Visa guide", lastmod: "2026-12-26", priority: 0.95 },
  { path: "/visa/visa-guide/tourist/armenia", label: "Visa guide for Armenian tourists", lastmod: "2026-12-30", priority: 0.95 },
  { path: "/visa/visa-guide/tourist/albania", label: "Visa guide for Albanian tourists", lastmod: "2026-12-30", priority: 0.95 },
  { path: "/visa/visa-guide/tourist/cyprus", label: "Visa guide for cyprus tourists", lastmod: "2026-12-30", priority: 0.95 },
  //Study visa Pages
  { path: "/visa/visa-guide/study/cyprus", label: "Visa guide for cyprus students", lastmod: "2026-12-30", priority: 0.95 },
  // { path: "/visa/next-page", label: "Next page", lastmod: "2027-01-05", priority: 0.95 },
];

type SitemapGroup = ReturnType<typeof sitemapGroups>[number];

export function allSitemapGroups(): SitemapGroup[] {
  const staticGroup: SitemapGroup = {
    name: "static-pages",
    description: "Standalone static pages",
    urls: staticPages.map((p) => ({ loc: absoluteUrl(p.path), lastmod: p.lastmod })),
  };
  return [...sitemapGroups(), staticGroup];
}

/** Returns the priority for a static page URL, or undefined for all other URLs. */
export function priorityFor(loc: string): number | undefined {
  return staticPages.find((p) => absoluteUrl(p.path) === loc)?.priority;
}