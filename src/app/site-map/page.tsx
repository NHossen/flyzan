import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { blogPosts } from "@/data/content/blogPosts";
import { travelGuides } from "@/data/content/travelGuides";
import { japanGuideSlugs } from "@/data/japanPages";
import { hubPages, servicePages } from "@/data/services/catalog";
import { applicationCountries } from "@/data/visa";
import { buildMetadata } from "@/lib/seo/metadata";
import { itemListSchema } from "@/lib/seo/schema";
import { staticPages } from "@/lib/static-pages";
import { publishedTopics, titleCase, touristCountries } from "@/lib/tourist-visa";
import { kindPath } from "@/lib/visa/content";

export const metadata = buildMetadata({
  title: "Site Map",
  description: "Every Flyzan Holidays page in one place: student and tourist visa guides, study abroad, scholarships, flights, tours, articles and office contacts.",
  path: "/site-map",
});

const pretty = (slug: string) => slug.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());

export default function SiteMapPage() {
  const groups: { title: string; links: { label: string; href: string }[] }[] = [
    { title: "Main sections", links: hubPages.map((h) => ({ label: h.label, href: h.path })) },
    { title: "Services", links: servicePages.map((s) => ({ label: s.label, href: s.path })) },
    { title: "Visa guides and resources", links: staticPages.map((p) => ({ label: p.label, href: p.path })) },
    { title: "Student visa application guides", links: applicationCountries.map((c) => ({ label: `${c.name} student visa`, href: kindPath("student", c.slug) })) },
    { title: "Tourist visa application guides", links: [{ label: "All tourist visa guides", href: "/tourist-visa" }, ...applicationCountries.map((c) => ({ label: `${c.name} tourist visa`, href: kindPath("tourist", c.slug) }))] },
    {
      title: "Tourist visa topics",
      links: touristCountries.filter((c) => c.info).flatMap((c) => publishedTopics.map((t) => ({ label: `${c.name}: ${titleCase(t)}`, href: `/tourist-visa/${c.slug}/${t}` }))),
    },
    { title: "Study in Japan", links: [{ label: "Study in Japan hub", href: "/study-abroad/japan" }, ...japanGuideSlugs.map((s) => ({ label: pretty(s), href: `/study-abroad/japan/${s}` }))] },
    { title: "Articles and travel guides", links: [...blogPosts.map((a) => ({ label: a.metaTitle, href: `/blog/${a.slug}` })), ...travelGuides.map((a) => ({ label: a.metaTitle, href: `/travel-guides/${a.slug}` }))] },
    { title: "Company", links: [
      { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }, { label: "Dhaka office", href: "/contact/bangladesh" },
      { label: "Dubai office", href: "/contact/dubai" }, { label: "Blog", href: "/blog" }, { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms and conditions", href: "/terms-and-conditions" }, { label: "Visa disclaimer", href: "/visa-disclaimer" },
    ] },
  ];
  return (
    <main id="main">
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Site map", href: "/site-map" }]} title="Site map" intro="Every page on Flyzan Holidays, grouped by topic." />
      <div className="bg-alt">
        <div className="container-x space-y-12 py-14">
          {groups.map((g) => (
            <section key={g.title}>
              <h2 className="font-heading text-xl font-semibold text-fg">{g.title}</h2>
              <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {g.links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="text-link underline-offset-4 hover:underline">{l.label}</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <JsonLd data={itemListSchema({ name: "Flyzan Holidays site map", path: "/site-map", items: groups.flatMap((g) => g.links.map((l) => ({ name: l.label, href: l.href }))) })} />
    </main>
  );
}