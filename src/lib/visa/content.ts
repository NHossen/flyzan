import { NO_GUARANTEE, type ApplicationCountry } from "@/data/visa";
import { isPublished } from "@/lib/tourist-visa";
import type { Faq } from "@/types";

export type VisaKind = "student" | "tourist";

/** Canonical URL for a guide. Countries covered by the newer /tourist-visa guides link there directly (no redirect hop). */
export const kindPath = (kind: VisaKind, slug: string) =>
  kind === "tourist" && isPublished(slug) ? `/tourist-visa/${slug}` : `/visa/${kind}-visa/${slug}`;

/** Short, readable visa name without the long qualifier after the first comma or bracket. */
export const shortVisaName = (name: string) => name.split(/,| \(/)[0].trim();

export function studyMeta(c: ApplicationCountry) {
  return {
    title: `${c.name} Student Visa Application`,
    description: `How to apply for a ${c.name} student visa: steps, documents, funds, scholarships and common mistakes. Free consultation with Flyzan Holidays.`,
    path: kindPath("student", c.slug),
    keywords: [
      `${c.name} student visa`,
      `${c.name} student visa application`,
      `${c.name} student visa documents`,
      `${c.name} study visa from Bangladesh`,
      `study in ${c.name}`,
      `${c.name} scholarships for international students`,
      `${c.name} student visa requirements`,
      `${shortVisaName(c.study.visaName)}`,
    ],
  };
}

export function touristMeta(c: ApplicationCountry) {
  return {
    title: `${c.name} Tourist Visa Application`,
    description: `How to apply for a ${c.name} tourist visa: steps, documents, stay rules and common refusal reasons. Free consultation with Flyzan Holidays.`,
    path: kindPath("tourist", c.slug),
    keywords: [
      `${c.name} tourist visa`,
      `${c.name} tourist visa application`,
      `${c.name} visit visa documents`,
      `${c.name} tourist visa from Bangladesh`,
      `${c.name} visa requirements`,
      `${shortVisaName(c.tourist.visaName)}`,
    ],
  };
}

export function studyFaqs(c: ApplicationCountry): Faq[] {
  const s = c.study;
  return [
    { q: `What visa do I need to study in ${c.name}?`, a: `The usual route is the ${s.visaName}. It is handled by ${s.authority}. ${s.intro}` },
    { q: `What documents are required for a ${c.name} student visa?`, a: `Core documents include a valid passport, an offer or admission letter, academic records, English-language evidence, a study plan and proof of funds. For ${c.name} you should also prepare: ${s.documents.slice(0, 3).join("; ")}. The embassy or authority publishes the final list.` },
    { q: `Can I get a scholarship to study in ${c.name}?`, a: `Yes, several routes exist, such as ${c.scholarships.slice(0, 3).map((x) => x.name).join(", ")}. Eligibility, amounts and deadlines change every year, so check each provider's official page.` },
    { q: `When should I apply for a ${c.name} student visa?`, a: `${s.intakes} Apply for the visa as early as the official source allows after you receive your admission.` },
    { q: `How much money do I need to show for a ${c.name} student visa?`, a: s.funds },
    { q: `Can I work while studying in ${c.name}?`, a: s.work },
    { q: `Can Flyzan guarantee my ${c.name} student visa?`, a: NO_GUARANTEE },
  ];
}

export function touristFaqs(c: ApplicationCountry): Faq[] {
  const t = c.tourist;
  return [
    { q: `Do I need a visa to visit ${c.name}?`, a: `It depends on your passport and purpose of travel. If a visa is required, the usual category is the ${t.visaName}, handled by ${t.authority}. Check the official source for your nationality.` },
    { q: `What documents are required for a ${c.name} tourist visa?`, a: `Typical documents include a valid passport, a completed form, photographs, bank statements, an itinerary, accommodation details and proof of ties to your home country. For ${c.name}, also prepare: ${t.documents.slice(0, 3).join("; ")}.` },
    { q: `How long can I stay in ${c.name} on a tourist visa?`, a: t.stay },
    { q: `Why is a ${c.name} tourist visa refused?`, a: `Common reasons include: ${t.watchOuts.slice(0, 3).join("; ")}. A refusal letter, where issued, explains the grounds.` },
    { q: `Can I apply for a ${c.name} visa from Bangladesh or Dubai?`, a: `Where you can apply depends on your residence status and the destination's rules. ${t.applyVia}. Flyzan supports applicants in Bangladesh and the UAE; ask us to check your case.` },
    { q: `Can Flyzan guarantee my ${c.name} tourist visa?`, a: NO_GUARANTEE },
  ];
}
