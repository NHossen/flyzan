import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { SearchContextNotice } from "@/components/shared/SearchContextNotice";
import { ServiceLandingTemplate } from "@/components/templates/ServiceLandingTemplate";
import { getVisaCountry, visaCountries } from "@/data/countries/visaCountries";
import { VISA_NOTICE } from "@/data/services/catalog";
import { buildMetadata } from "@/lib/seo/metadata";
import type { ServicePage } from "@/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return visaCountries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = getVisaCountry(country);
  if (!c) return {};
  return buildMetadata({
    title: `${c.name} Visa Guide`,
    description: `What to check before applying for a ${c.name} visa: categories, documents and the official source. Free consultation with Flyzan Holidays.`,
    path: `/visa/${c.slug}`,
  });
}

export default async function VisaCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = getVisaCountry(country);
  if (!c) notFound();

  const page: ServicePage = {
    path: `/visa/${c.slug}`,
    label: `${c.name} visa`,
    category: "visa",
    metaTitle: `${c.name} Visa Guide`,
    metaDescription: c.summary,
    h1: `${c.name} visa guide`,
    eyebrow: `Visa · ${c.region}`,
    intro: `${c.summary} This guide lists what to check first. Fees, timelines and eligibility depend on your nationality and purpose, so always confirm them on the official source.`,
    highlights: c.checkFirst.map((t, i) => ({ title: `Check ${i + 1}`, text: t })),
    steps: undefined,
    checklist: { title: "Visa categories people commonly look into", items: c.commonCategories },
    faqs: [
      { q: `Do I need a visa for ${c.name}?`, a: `It depends on your passport and purpose of travel. Use the official source below, or ask us to check your case.` },
      { q: "How long will it take?", a: "Only the issuing authority can say. Apply as early as allowed and avoid non-refundable bookings until your visa is issued." },
      { q: "Can Flyzan guarantee approval?", a: "No. We help you prepare a clear, complete application. The decision is made by the authority." },
    ],
    related: ["/visa-requirements", "/visa-processing-time", "/visa-appointment", "/visa/tourist-visa"],
    notice: VISA_NOTICE,
    inquiryService: `${c.name} visa`,
  };

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Visa", href: "/visa" },
    { name: `${c.name} visa`, href: page.path },
  ];

  return (
    <ServiceLandingTemplate
      page={page}
      crumbs={crumbs}
      beforeContent={
        <div className="space-y-5">
          <SearchContextNotice mode="visa" destinationName={c.name} />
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
