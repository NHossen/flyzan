import { banners } from "@/config/banners";
import { visaCountries } from "@/data/countries/visaCountries";

export type HomepageSectionId =
  | "hero"
  | "search"
  | "popularDestinations"
  | "travelServices"
  | "visaServices"
  | "flightPromo"
  | "studyAbroad"
  | "tourPackages"
  | "travelActivities"
  | "whyChoose"
  | "consultationCta"
  | "footer";

export interface HomepageSection {
  id: HomepageSectionId;
  enabled: boolean;
  order: number;
}

/** Reorder or toggle sections here. `footer` is rendered by the root layout. */
export const homepageSections: HomepageSection[] = [
  { id: "hero", enabled: true, order: 1 },
  { id: "search", enabled: true, order: 2 },
  { id: "popularDestinations", enabled: true, order: 3 },
  { id: "travelServices", enabled: true, order: 4 },
  { id: "visaServices", enabled: true, order: 5 },
  { id: "flightPromo", enabled: true, order: 6 },
  { id: "studyAbroad", enabled: true, order: 7 },
  { id: "tourPackages", enabled: true, order: 8 },
  { id: "travelActivities", enabled: true, order: 9 },
  { id: "whyChoose", enabled: true, order: 10 },
  { id: "consultationCta", enabled: true, order: 11 },
  { id: "footer", enabled: true, order: 12 },
];

export function isSectionEnabled(id: HomepageSectionId): boolean {
  return homepageSections.find((s) => s.id === id)?.enabled ?? false;
}

export type HeroScene = "sea" | "campus" | "sky" | "dunes" | "city";

export interface HeroSlide {
  id: string;
  scene: HeroScene;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: { label: string; href: string };
  /** Full-bleed brand banner (text is part of the image). The text fields stay for search engines and screen readers. */
  image?: { src: string; alt: string };
}

export const heroSlides: HeroSlide[] = [
  { id: "banner-hero", scene: "sea", eyebrow: "Flyzan Holidays", title: banners.hero.alt, subtitle: "Visa consultancy, international flights, student migration and holiday packages in one place.", cta: { label: "Plan your journey", href: banners.hero.href }, image: { src: banners.hero.src, alt: banners.hero.alt } },
  { id: "greeting", scene: "sea", eyebrow: "Assalamu alaikum, welcome", title: "Welcome to Flyzan Holidays", subtitle: "Visa, flights, study abroad and tours from our Dhaka and Dubai offices.", cta: { label: "Plan my trip", href: "/contact#consultation" } },
  { id: "marhaba", scene: "dunes", eyebrow: "Marhaba from Business Bay", title: "Hello from our Dubai office", subtitle: "Call +971 50 707 8334 or email dubai@flyzan.com.", cta: { label: "Dubai office", href: "/contact/dubai" } },
  { id: "world", scene: "sea", eyebrow: "Visa & travel", title: "The world is waiting for you.", subtitle: "Visa guidance for popular destinations, with real people on WhatsApp.", cta: { label: "Apply now", href: "/visa" } },
  { id: "not-sure", scene: "city", eyebrow: "Free consultation", title: "Not sure which visa you need?", subtitle: "Tell us your plan and we will point you to the right category and checklist.", cta: { label: "Talk to an advisor", href: "/contact#consultation" } },
  { id: "study", scene: "campus", eyebrow: "Study abroad", title: "Your degree, your destination.", subtitle: "Country guides, university shortlists and student visa support in one place.", cta: { label: "Explore study abroad", href: "/study-abroad" } },
  { id: "flights", scene: "sky", eyebrow: "Flight booking", title: "Fly with clear fare rules.", subtitle: "International, domestic and group flights, quoted on request.", cta: { label: "Request a quote", href: "/flights" } },
  { id: "tours", scene: "dunes", eyebrow: "Tours & activities", title: "Trips planned around you.", subtitle: "Family holidays, group tours, Umrah planning and experiences in the UAE.", cta: { label: "See tours", href: "/tours" } },
  { id: "banner-student", scene: "campus", eyebrow: "Student visa", title: "Study abroad, step by step", subtitle: banners.student.alt, cta: { label: "Student visa guides", href: banners.student.href }, image: { src: banners.student.src, alt: banners.student.alt } },
  { id: "banner-tourist", scene: "city", eyebrow: "Tourist visa", title: "Explore the world, hassle-free", subtitle: banners.tourist.alt, cta: { label: "Tourist visa guides", href: banners.tourist.href }, image: { src: banners.tourist.src, alt: banners.tourist.alt } },
  { id: "banner-flights", scene: "sky", eyebrow: "Flight booking", title: "Fly anywhere, your way", subtitle: banners.flights.alt, cta: { label: "Flight booking", href: banners.flights.href }, image: { src: banners.flights.src, alt: banners.flights.alt } },
  { id: "banner-tours", scene: "dunes", eyebrow: "Tour packages", title: "Journeys worth remembering", subtitle: banners.tours.alt, cta: { label: "Tour packages", href: banners.tours.href }, image: { src: banners.tours.src, alt: banners.tours.alt } },
  { id: "banner-hajj", scene: "dunes", eyebrow: "Hajj & Umrah", title: "A sacred journey, well planned", subtitle: banners.hajj.alt, cta: { label: "Hajj and Umrah", href: banners.hajj.href }, image: { src: banners.hajj.src, alt: banners.hajj.alt } },
  { id: "banner-corporate", scene: "city", eyebrow: "Corporate travel", title: "Business travel, simplified", subtitle: banners.corporate.alt, cta: { label: "Corporate travel", href: banners.corporate.href }, image: { src: banners.corporate.src, alt: banners.corporate.alt } },
  { id: "banner-consultancy", scene: "city", eyebrow: "Visa consultancy", title: "Visa guidance, made clear", subtitle: banners.consultancy.alt, cta: { label: "Visa services", href: banners.consultancy.href }, image: { src: banners.consultancy.src, alt: banners.consultancy.alt } },
];

export const popularDestinationSlugs: string[] = visaCountries.map((c) => c.slug);

export interface ServiceTile {
  title: string;
  text: string;
  href: string;
  icon: string;
}

export const travelServices: ServiceTile[] = [
  { title: "Visa services", text: "Tourist, student, business and work visa support.", href: "/visa", icon: "globe" },
  { title: "Flight booking", text: "International, domestic and group flights on request.", href: "/flights", icon: "plane" },
  { title: "Study abroad", text: "Country guides, applications and student visas.", href: "/study-abroad", icon: "graduation" },
  { title: "Scholarships", text: "Understand funding for every study level.", href: "/scholarships", icon: "award" },
  { title: "Tour packages", text: "International, family, group, Hajj and Umrah.", href: "/tours", icon: "map" },
  { title: "Corporate travel", text: "One channel for company flights, visas and transfers.", href: "/corporate-travel", icon: "briefcase" },
];

export const visaServiceTiles: ServiceTile[] = [
  { title: "Tourist visa", text: "For holidays and family visits.", href: "/visa/tourist-visa", icon: "palmtree" },
  { title: "Student visa", text: "For approved study programmes.", href: "/visa/student-visa", icon: "graduation" },
  { title: "Business visa", text: "For meetings, trade fairs and delegations.", href: "/visa/business-visa", icon: "briefcase" },
  { title: "Work visa", text: "Understand employment routes.", href: "/visa/work-visa", icon: "hardhat" },
];

export const whyChoose: { title: string; text: string; icon: string }[] = [
  { title: "Honest advice", text: "We never promise approvals or timelines we do not control.", icon: "shield" },
  { title: "One team, many services", text: "Visa, flights, study, tours and transfers handled together.", icon: "layers" },
  { title: "WhatsApp-first support", text: "Message us directly and get answers from a real person.", icon: "message" },
  { title: "Official sources", text: "Every guide links to the authority that sets the rules.", icon: "link" },
];

export const flightPromo = {
  title: "Flights, quoted for your plan",
  text: "Airline prices change by the minute, so we do not publish stale fares. Send us your route and dates and we reply with current options and clear fare rules.",
  points: ["International and domestic routes", "Group and corporate bookings", "Visa-aware date planning"],
};
