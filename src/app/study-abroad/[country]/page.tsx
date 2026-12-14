import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { SearchContextNotice } from "@/components/shared/SearchContextNotice";
import { ServiceLandingTemplate } from "@/components/templates/ServiceLandingTemplate";
import { getStudyCountry, studyCountries } from "@/data/countries/studyCountries";
import { buildMetadata } from "@/lib/seo/metadata";
import type { ServicePage } from "@/types";

export const dynamicParams = false;

export function generateStaticParams() {
  // Japan has its own static route (/study-abroad/japan) with a full guide pack.
  return studyCountries.filter((c) => c.slug !== "japan").map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = getStudyCountry(country);
  if (!c) return {};
  return buildMetadata({
    title: `Study in ${c.name}`,
    description: `Planning to study in ${c.name}? See why students consider it, what to plan for and the official source. Free consultation with Flyzan.`,
    path: `/study-abroad/${c.slug}`,
  });
}

export default async function StudyCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = getStudyCountry(country);
  if (!c) notFound();

  const page: ServicePage = {
    path: `/study-abroad/${c.slug}`,
    label: `Study in ${c.name}`,
    category: "study",
    metaTitle: `Study in ${c.name}`,
    metaDescription: c.summary,
    h1: `Study in ${c.name}`,
    eyebrow: `Study abroad · ${c.region}`,
    intro: `${c.summary} Use this guide to start planning, then confirm details with the official source and the institutions you are considering.`,
    highlights: c.whyConsider.map((t, i) => ({ title: `Why consider it ${i + 1}`, text: t })),
    checklist: { title: "Planning points", items: c.planningPoints },
    faqs: [
      { q: `Can Flyzan guarantee admission in ${c.name}?`, a: "No. Admission is decided by institutions and visas by governments. We help you prepare strong, honest applications." },
      { q: "Which intake should I choose?", a: "Intakes differ by institution and programme. Check each university's calendar and plan for tests, funds and visa steps." },
    ],
    steps: undefined,
    related: ["/study-abroad/universities", "/scholarships", "/visa/student-visa", "/study-abroad/countries"],
    notice: "Study and visa rules change. Confirm all details with the official government and institution websites.",
    inquiryService: `Study in ${c.name}`,
  };

  return (
    <ServiceLandingTemplate
      page={page}
      crumbs={[
        { name: "Home", href: "/" },
        { name: "Study Abroad", href: "/study-abroad" },
        { name: "Study Countries", href: "/study-abroad/countries" },
        { name: c.name, href: page.path },
      ]}
      beforeContent={
        <div className="space-y-5">
          <SearchContextNotice mode="study" destinationName={c.name} />
          <div className="flex flex-col gap-3 rounded-2xl bg-card p-6 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-lg font-semibold text-fg">Official source</h2>
              <p className="mt-1 text-sm text-muted">{c.officialSource.label}</p>
            </div>
            <a href={c.officialSource.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-brand-fg transition-colors hover:bg-primary-hover">
              Open official site <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      }
    />
  );
}
