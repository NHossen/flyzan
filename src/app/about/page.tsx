import { ServiceLandingTemplate } from "@/components/templates/ServiceLandingTemplate";
import { brandConfig } from "@/config/brand";
import { buildMetadata } from "@/lib/seo/metadata";
import type { ServicePage } from "@/types";

const page: ServicePage = {
  path: "/about",
  label: "About",
  category: "info",
  metaTitle: "Travel Agency in Dubai & Bangladesh",
  metaDescription: "About Flyzan Holidays, a travel agency in Business Bay, Dubai and Dhaka, Bangladesh for visas, flights, student visas, Umrah and tours.",
  h1: "About Flyzan Holidays: travel agency in Dubai and Bangladesh",
  eyebrow: "Company",
  intro: `${brandConfig.name} is a travel agency with offices in Business Bay, Dubai and Sign Board, Dhaka. We help travellers, students, families and companies with visas, flights and holidays.`,
  highlights: [
    { title: "Travel agency in Dubai", text: "Our Business Bay office helps UAE residents and visitors with flight booking, visa guidance, tour packages, desert safari and airport transfers." },
    { title: "Travel agency in Dhaka, Bangladesh", text: "Our Sign Board office supports Bangladeshi travellers with tourist, business and student visas, air tickets and Umrah planning." },
    { title: "How we work", text: "We explain options in plain language, point to official sources and never promise outcomes that only authorities can decide." },
    { title: "Visa consultancy", text: "Tourist, student, work and business visa guidance with a document checklist matched to your passport and destination." },
    { title: "Flights and holidays", text: "Air tickets, family and group tours and Umrah planning, arranged with our team by phone or WhatsApp." },
    { title: "Study abroad", text: "Country guides, scholarship search and student visa preparation for students from Bangladesh and the UAE." },
  ],
  steps: [
    { title: "Tell us your plan", text: "Share your destination, travel dates and passport country by phone, WhatsApp or the consultation form." },
    { title: "Get your options", text: "We outline the visa category, document checklist, flight choices and tour ideas that fit your trip." },
    { title: "Book with support", text: "We help you prepare your application and arrange your booking." },
  ],
  checklist: { title: "Our travel services", items: ["Visa consultancy for popular destinations", "International and domestic flight booking", "Study abroad and student visa guidance", "Umrah and Hajj planning", "Family, group and international tour packages", "Corporate travel and B2B partner support"] },
  faqs: [
    { q: "Who does Flyzan Holidays help?", a: "UAE residents, Bangladeshi travellers, students, pilgrims, families, travel agencies and corporate clients." },
    { q: "What should I prepare before a consultation?", a: "Your passport country, destination, travel dates and purpose of travel are enough to start." },
    { q: "Where is Flyzan Holidays located?", a: "We are in Business Bay, Dubai, United Arab Emirates, and Sign Board, Dhaka, Bangladesh." },
    { q: "How can I reach you?", a: `Call ${brandConfig.contact.phoneDisplay}, email ${brandConfig.contact.email} or message us on WhatsApp ${brandConfig.contact.whatsappDisplay}.` },
    { q: "Can you guarantee a visa?", a: "No. Visa decisions are made by the embassy or immigration authority." },
  ],
  related: ["/contact", "/visa", "/corporate-travel", "/b2b", "/editorial-guidelines", "/visa/from-dubai", "/visa/from-bangladesh"],
};

export const metadata = buildMetadata({ title: page.metaTitle, description: page.metaDescription, path: page.path });

export default function Page() {
  return <ServiceLandingTemplate page={page} schemaType="AboutPage" />;
}
