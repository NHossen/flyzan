import { absoluteUrl, siteConfig } from "@/config/site";
import { blogPosts } from "@/data/content/blogPosts";
import { travelGuides } from "@/data/content/travelGuides";
import { studyCountries } from "@/data/countries/studyCountries";
import { visaCountries } from "@/data/countries/visaCountries";
import { japanGuideSlugs } from "@/data/japanPages";
import { allCatalogPaths } from "@/data/services/catalog";
import { applicationCountries } from "@/data/visa";
import { isPublished, publishedTopics, touristCountries } from "@/lib/tourist-visa";

export interface SitemapUrl {
  loc: string;
  lastmod: string;
}

export interface SitemapGroup {
  name: string;
  description: string;
  urls: SitemapUrl[];
}

const iso = (d: string | Date) => new Date(d).toISOString().slice(0, 10);
const site = iso(siteConfig.contentUpdated);

const url = (path: string, lastmod: string | Date = site): SitemapUrl => ({ loc: absoluteUrl(path), lastmod: iso(lastmod) });

/**
 * Logical sitemaps. Each URL appears exactly once. Only indexable pages are listed
 * (thin tourist-visa topic pages stay out until their content exists, see publishedTopics).
 */
export function sitemapGroups(): SitemapGroup[] {
  const seen = new Set<string>();
  const uniq = (urls: SitemapUrl[]) => urls.filter((u) => (seen.has(u.loc) ? false : (seen.add(u.loc), true)));

  const core = uniq(
    ["/", "/about", "/blog", "/editorial-guidelines", "/contact", "/contact/dubai", "/contact/bangladesh", "/b2b/partner-inquiry", "/site-map", "/privacy-policy", "/terms-and-conditions", "/visa-disclaimer"].map((p) => url(p)),
  );

  const services = uniq(allCatalogPaths.map((p) => url(p)));

  const visaGuides = uniq(visaCountries.map((c) => url(`/visa/${c.slug}`, c.updatedAt)));

  const student = uniq([
    ...applicationCountries.map((c) => url(`/visa/student-visa/${c.slug}`)),
    ...studyCountries.map((c) => url(`/study-abroad/${c.slug}`, c.updatedAt)),
    url("/study-abroad/japan"),
    ...japanGuideSlugs.map((s) => url(`/study-abroad/japan/${s}`)),
  ]);

  const tourist = uniq([
    url("/tourist-visa"),
    ...applicationCountries.filter((c) => !isPublished(c.slug)).map((c) => url(`/visa/tourist-visa/${c.slug}`)),
    ...touristCountries.filter((c) => c.info).flatMap((c) => [url(`/tourist-visa/${c.slug}`), ...publishedTopics.map((t) => url(`/tourist-visa/${c.slug}/${t}`))]),
  ]);

  const content = uniq([
    ...blogPosts.map((p) => url(`/blog/${p.slug}`, p.updatedAt)),
    ...travelGuides.map((p) => url(`/travel-guides/${p.slug}`, p.updatedAt)),
  ]);

  return [
    { name: "core", description: "Company, contact and policy pages", urls: core },
    { name: "services", description: "Service and hub pages", urls: services },
    { name: "visa-guides", description: "Destination visa guides", urls: visaGuides },
    { name: "student-visa", description: "Student visa and study abroad pages", urls: student },
    { name: "tourist-visa", description: "Tourist visa pages", urls: tourist },
    { name: "content", description: "Articles and travel guides", urls: content },
  ];
}

export const maxLastmod = (urls: SitemapUrl[]) => urls.reduce((m, u) => (u.lastmod > m ? u.lastmod : m), "1970-01-01");
