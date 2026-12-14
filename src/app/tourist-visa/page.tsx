import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { buildMetadata } from "@/lib/seo/metadata";
import { touristCountries } from "@/lib/tourist-visa";

export const metadata = buildMetadata({ title: "Tourist Visa Guides by Country", description: "Tourist visa requirements, documents and application steps by country, from a travel agency in Dubai and Dhaka.", path: "/tourist-visa" });

export default function Page() {
  return (
    <main id="main">
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Tourist visa", href: "/tourist-visa" }]} title="Tourist visa guides by country" intro="Choose a destination to see documents, application steps and official sources." />
      <ul className="container-x grid grid-cols-2 gap-3 py-12 md:grid-cols-3 lg:grid-cols-5">
        {touristCountries.map((c) => (
          <li key={c.slug}><Link href={`/tourist-visa/${c.slug}`} className="block rounded-2xl border border-line bg-card p-4 font-semibold text-fg hover:border-primary"><span className="block text-3xl" aria-hidden="true">{c.flag}</span>{c.name}</Link></li>
        ))}
      </ul>
    </main>
  );
}
