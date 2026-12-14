import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VisaApplicationPage } from "@/components/visa/VisaApplicationPage";
import { applicationCountries, getApplicationCountry } from "@/data/visa";
import { studyMeta } from "@/lib/visa/content";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return applicationCountries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = getApplicationCountry(country);
  if (!c) return {};
  return buildMetadata(studyMeta(c));
}

export default async function StudentVisaCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = getApplicationCountry(country);
  if (!c) notFound();
  return <VisaApplicationPage c={c} kind="student" />;
}
