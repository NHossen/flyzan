import { notFound } from "next/navigation";
import { PageHero } from "@/components/shared/PageHero";
import { List, Sources, TopicNav } from "@/components/tourist-visa/Parts";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/shared/Faq";
import { getApplicationCountry } from "@/data/visa";
import { touristFaqs } from "@/lib/visa/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, howToSchema, serviceSchema, webPageSchema } from "@/lib/seo/schema";
import { getTouristCountry, touristCountries } from "@/lib/tourist-visa";

type Props = { params: Promise<{ country: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => touristCountries.map((c) => ({ country: c.slug }));

export async function generateMetadata({ params }: Props) {
  const c = getTouristCountry((await params).country);
  if (!c) return {};
  const meta = buildMetadata({ title: `${c.name} Tourist Visa Guide`, description: `${c.name} tourist visa: documents, application steps and official sources. Help from Flyzan Holidays in Dubai and Dhaka.`, path: `/tourist-visa/${c.slug}` });
  return c.info ? meta : { ...meta, robots: { index: false, follow: true } };
}

export default async function Page({ params }: Props) {
  const c = getTouristCountry((await params).country);
  if (!c) notFound();
  const i = c.info;
  const app = getApplicationCountry(c.slug);
  const path = `/tourist-visa/${c.slug}`;
  const faqs = app ? touristFaqs(app) : [];
  const desc = `${c.name} tourist visa: documents, application steps and official sources. Help from Flyzan Holidays in Dubai and Dhaka.`;
  return (
    <main id="main">
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Tourist visa", href: "/tourist-visa" }, { name: c.name, href: `/tourist-visa/${c.slug}` }]} eyebrow={`${c.flag} ${i?.visaName ?? "Tourist visa"}`} title={`${c.name} tourist visa`} intro={i?.intro ?? `Our ${c.name} guide is being checked against official sources. Contact us for current requirements.`} />
      <div className="container-x max-w-4xl space-y-9 py-12">
        {i && (
          <>
            <p className="text-muted"><strong className="text-fg">Authority:</strong> {i.authority}. <strong className="text-fg">Apply through:</strong> {i.applyVia}. <strong className="text-fg">Stay:</strong> {i.stay}</p>
            <List title="Required documents" items={i.documents} />
            <List title="How to apply" items={i.steps.map((s) => `${s.title}: ${s.text}`)} />
            <TopicNav country={c.slug} name={c.name} />
          </>
        )}
        {i && faqs.length > 0 && <Faq items={faqs} />}
        <Sources info={i} />
        {i && (
          <nav aria-label="Related guides" className="space-y-3">
            <h2 className="font-heading text-xl font-semibold text-fg">Related guides</h2>
            <ul className="flex flex-wrap gap-2 text-sm">
              {app && <li><Link href={`/visa/student-visa/${c.slug}`} className="inline-block rounded-full border border-line px-3.5 py-1.5 text-link hover:border-primary">{c.name} student visa</Link></li>}
              <li><Link href={`/study-abroad/${c.slug}`} className="inline-block rounded-full border border-line px-3.5 py-1.5 text-link hover:border-primary">Study in {c.name}</Link></li>
              <li><Link href="/visa-requirements" className="inline-block rounded-full border border-line px-3.5 py-1.5 text-link hover:border-primary">Visa requirements checker</Link></li>
              <li><Link href="/tourist-visa" className="inline-block rounded-full border border-line px-3.5 py-1.5 text-link hover:border-primary">All tourist visa guides</Link></li>
              <li><Link href="/contact/dubai" className="inline-block rounded-full border border-line px-3.5 py-1.5 text-link hover:border-primary">Dubai office</Link></li>
            </ul>
          </nav>
        )}
      </div>
      {i && app && (
        <JsonLd data={[
          webPageSchema({ name: `${c.name} tourist visa guide`, description: desc, path }),
          serviceSchema({ name: `${c.name} tourist visa application support`, description: desc, path, areaServed: "Worldwide" }),
          howToSchema({ name: `How to apply for a ${c.name} tourist visa`, description: desc, path, steps: i.steps }),
          faqSchema(faqs),
        ]} />
      )}
    </main>
  );
}
