import { notFound } from "next/navigation";
import { PageHero } from "@/components/shared/PageHero";
import { List, Sources, TopicNav } from "@/components/tourist-visa/Parts";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo/metadata";
import { webPageSchema } from "@/lib/seo/schema";
import { getTouristCountry, isPublished, titleCase, topics, touristCountries } from "@/lib/tourist-visa";

type Props = { params: Promise<{ country: string; topic: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => touristCountries.flatMap((c) => topics.map((topic) => ({ country: c.slug, topic })));

export async function generateMetadata({ params }: Props) {
  const { country, topic } = await params;
  const c = getTouristCountry(country);
  if (!c) return {};
  const name = `${c.name} Tourist Visa ${titleCase(topic)}`;
  const short = name.length > 42 ? `${c.name} Visa ${titleCase(topic)}` : name;
  const meta = buildMetadata({ title: short, description: ({ requirements: `Documents and conditions for a ${c.name} tourist visa, with official sources.`, "application-process": `Step by step ${c.name} tourist visa application: where to apply and what comes first.`, "visa-refusal-reasons": `Common mistakes to avoid on a ${c.name} tourist visa application before you submit.` } as Record<string, string>)[topic] ?? `${name} guidance from Flyzan Holidays.`, path: `/tourist-visa/${country}/${topic}` });
  return isPublished(country, topic) ? meta : { ...meta, robots: { index: false, follow: true } };
}

export default async function Page({ params }: Props) {
  const { country, topic } = await params;
  const c = getTouristCountry(country);
  if (!c || !topics.includes(topic)) notFound();
  const i = isPublished(country, topic) ? c.info : undefined;
  return (
    <main id="main">
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Tourist visa", href: "/tourist-visa" }, { name: c.name, href: `/tourist-visa/${c.slug}` }, { name: titleCase(topic), href: `/tourist-visa/${c.slug}/${topic}` }]} title={`${c.name} tourist visa: ${titleCase(topic).toLowerCase()}`} intro={i ? `${i.visaName}, handled by ${i.authority}.` : "This guide is not published yet. We are verifying it against official sources."} />
      <div className="container-x max-w-4xl space-y-9 py-12">
        {i && topic === "requirements" && <><p className="text-muted">{i.intro} {i.stay}</p><List title={`What you need for ${c.name}`} items={i.documents} /></>}
        {i && topic === "application-process" && <><p className="text-muted">Apply through: {i.applyVia}.</p><List title="Steps in order" items={i.steps.map((s) => `${s.title}: ${s.text}`)} /></>}
        {i && topic === "visa-refusal-reasons" && <List title="Mistakes that can lead to problems" items={i.watchOuts} />}
        <TopicNav country={c.slug} name={c.name} />
        <Sources info={c.info} />
        <p className="text-sm text-muted">
          Back to the full <Link href={`/tourist-visa/${c.slug}`} className="text-link underline">{c.name} tourist visa guide</Link>, or see all <Link href="/tourist-visa" className="text-link underline">tourist visa guides</Link> and <Link href="/visa/student-visa" className="text-link underline">student visa guides</Link>.
        </p>
      </div>
      {i && <JsonLd data={webPageSchema({ name: `${c.name} tourist visa: ${titleCase(topic).toLowerCase()}`, description: `${c.name} tourist visa ${titleCase(topic).toLowerCase()} from Flyzan Holidays.`, path: `/tourist-visa/${c.slug}/${topic}` })} />}
    </main>
  );
}
