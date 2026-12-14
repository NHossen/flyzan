import { blogPosts } from "@/data/content/blogPosts";
import { travelGuides } from "@/data/content/travelGuides";
import { studyCountries } from "@/data/countries/studyCountries";
import { visaCountries } from "@/data/countries/visaCountries";
import { hubPages, servicePages } from "@/data/services/catalog";
import { flattenTopNav } from "@/config/navigation";
import type { SearchItem } from "@/types";

/** Built on the server and passed to the client search modal (keeps article bodies out of the bundle). */
export function buildSearchIndex(): SearchItem[] {
  const items = new Map<string, SearchItem>();
  const put = (i: SearchItem) => {
    if (!items.has(i.href) || i.group === "Popular") items.set(i.href, i);
  };

  const popular = ["/visa", "/flights", "/study-abroad", "/scholarships", "/tours", "/contact", "/visa-requirements", "/corporate-travel"];
  for (const h of hubPages) put({ label: h.label, href: h.path, group: popular.includes(h.path) ? "Popular" : "Hubs", keywords: h.metaDescription });
  for (const s of servicePages) put({ label: s.label, href: s.path, group: popular.includes(s.path) ? "Popular" : "Services", keywords: s.metaDescription });
  for (const c of visaCountries) put({ label: `${c.name} visa`, href: `/visa/${c.slug}`, group: "Visa guides", keywords: c.region });
  for (const c of studyCountries) put({ label: `Study in ${c.name}`, href: `/study-abroad/${c.slug}`, group: "Study abroad", keywords: c.region });
  for (const p of blogPosts) put({ label: p.title, href: `/blog/${p.slug}`, group: "Blog", keywords: p.category });
  for (const p of travelGuides) put({ label: p.title, href: `/travel-guides/${p.slug}`, group: "Travel guides" });
  for (const n of flattenTopNav()) put({ label: n.label, href: n.href, group: n.group });
  for (const extra of [
    { label: "Contact", href: "/contact", group: "Popular" },
    { label: "About Flyzan", href: "/about", group: "Company" },
    { label: "Blog", href: "/blog", group: "Company" },
  ]) put(extra);

  return [...items.values()];
}
