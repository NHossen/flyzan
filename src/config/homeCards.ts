import type { HeroScene } from "@/config/homepage";

/**
 * Home page "Popular right now" carousel. Edit this file only: text, prices, links and order.
 * Prices are indicative starting points (AED) and are shown as "From ..." with "Indicative" in the UI.
 * To use a photo instead of the illustration, drop a file into /public/cards/ and set `image`.
 */
export type CardCategory = "student" | "tourist" | "scholarship" | "tour" | "flight";

export interface HomeCard {
  id: string;
  category: CardCategory;
  title: string;
  place: string;
  description: string;
  price: string;
  href: string;
  scene: HeroScene;
  /** Optional photo, e.g. "/cards/canada.jpg" (use 800x1000 or similar, under 120 KB). */
  image?: string;
}

/** Hover colours come from the Flyzan palette: Sky #1882ff, Yellow #FFD54A, Orange #FF8A00, Navy #1B283C, Amber #FFB300. */
export const categoryStyle: Record<CardCategory, { label: string; filter: string; chip: string; overlay: string; button: string; viewAll: string }> = {
  student: {
    label: "Student Visa", filter: "Student Visa", viewAll: "/visa/student-visa",
    chip: "bg-[#1882ff] text-white",
    overlay: "bg-[#1882ff]/95 text-white",
    button: "bg-white text-[#1b283c] hover:bg-[#ffd54a]",
  },
  tourist: {
    label: "Tourist Visa", filter: "Tourist Visa", viewAll: "/tourist-visa",
    chip: "bg-[#ff8a00] text-[#1b283c]",
    overlay: "bg-[#ff8a00]/95 text-[#1b283c]",
    button: "bg-[#1b283c] text-white hover:bg-white hover:text-[#1b283c]",
  },
  scholarship: {
    label: "Scholarship", filter: "Scholarships", viewAll: "/scholarships",
    chip: "bg-[#ffd54a] text-[#1b283c]",
    overlay: "bg-[#ffd54a]/95 text-[#1b283c]",
    button: "bg-[#1b283c] text-white hover:bg-[#1882ff]",
  },
  tour: {
    label: "Tour Package", filter: "Tour Packages", viewAll: "/tours",
    chip: "bg-[#1b283c] text-[#ffd54a] ring-1 ring-[#ffd54a]/60",
    overlay: "bg-[#1b283c]/95 text-white",
    button: "bg-[#ffd54a] text-[#1b283c] hover:bg-[#ffb300]",
  },
  flight: {
    label: "Flights", filter: "Flights", viewAll: "/flights",
    chip: "bg-[#ffb300] text-[#1b283c]",
    overlay: "bg-[#ffb300]/95 text-[#1b283c]",
    button: "bg-[#1b283c] text-white hover:bg-white hover:text-[#1b283c]",
  },
};

export const filterOrder: CardCategory[] = ["student", "tourist", "scholarship", "tour", "flight"];

export const homeCards: HomeCard[] = [
  { id: "armenia-student", category: "student", title: "Armenia Student Visa", place: "Armenia", scene: "campus", price: "From AED 1,800", href: "/visa/student-visa", description: "Admission support, document checklist and residence permit guidance for Yerevan universities." },
  { id: "canada-tourist", category: "tourist", title: "Canada Tourist Visa", place: "Canada", scene: "sea", price: "From AED 950", href: "/tourist-visa/canada", description: "Visitor visa checklist, bank statement guidance and a clear cover letter, step by step." },
  { id: "canada-tour", category: "tour", title: "Canada Tour Package", place: "Canada", scene: "sky", price: "From AED 7,900", href: "/tours/international", description: "7 nights across Toronto, Niagara and Vancouver with hotels, transfers and sightseeing." },
  { id: "scholarship-masters", category: "scholarship", title: "Masters Scholarships", place: "Worldwide", scene: "campus", price: "Free guidance", href: "/scholarships/masters", description: "Funding routes, deadlines and eligibility for postgraduate study abroad." },
  { id: "thailand-tour", category: "tour", title: "Thailand Tour Package", place: "Thailand", scene: "sea", price: "From AED 2,450", href: "/tours/international", description: "5 nights in Bangkok and Phuket with beach time, city tours and airport transfers." },
  { id: "uk-student", category: "student", title: "UK Student Visa", place: "United Kingdom", scene: "campus", price: "From AED 2,200", href: "/visa/student-visa/united-kingdom", description: "CAS, funds and interview preparation for the UK Student route." },
  { id: "malaysia-tour", category: "tour", title: "Malaysia Tour Package", place: "Malaysia", scene: "city", price: "From AED 2,100", href: "/tours/international", description: "4 nights in Kuala Lumpur and Langkawi with city sights, islands and transfers." },
  { id: "scholarship-ug", category: "scholarship", title: "Undergraduate Scholarships", place: "Worldwide", scene: "city", price: "Free guidance", href: "/scholarships/undergraduate", description: "Understand merit awards and partial funding before you apply." },
  { id: "malaysia-tourist", category: "tourist", title: "Malaysia Tourist Visa", place: "Malaysia", scene: "city", price: "From AED 450", href: "/tourist-visa/malaysia", description: "Entry rules, eVisa guidance and documents for short holidays and family visits." },
  { id: "australia-student", category: "student", title: "Australia Student Visa", place: "Australia", scene: "sea", price: "From AED 2,400", href: "/visa/student-visa/australia", description: "Offer letter, GTE statement and financial evidence support for subclass 500." },
  { id: "flight-bangkok", category: "flight", title: "Dubai to Bangkok", place: "Thailand", scene: "sky", price: "From AED 1,150", href: "/flights/international", description: "Round trip, economy. Current fares and fare rules sent on request." },
  { id: "thailand-visa", category: "tourist", title: "Thailand Visa Guide", place: "Thailand", scene: "dunes", price: "From AED 400", href: "/visa/thailand", description: "Visa-on-arrival and eVisa rules explained with a simple document list." },
  { id: "scholarship-phd", category: "scholarship", title: "PhD Scholarships", place: "Worldwide", scene: "sky", price: "Free guidance", href: "/scholarships/phd", description: "Fully funded doctoral options, stipends and how to approach supervisors." },
  { id: "flight-kl", category: "flight", title: "Dubai to Kuala Lumpur", place: "Malaysia", scene: "city", price: "From AED 1,300", href: "/flights/international", description: "Round trip, economy. Group and family seats can be held with a quote." },
  { id: "japan-student", category: "student", title: "Japan Student Visa", place: "Japan", scene: "campus", price: "From AED 2,000", href: "/visa/student-visa/japan", description: "Language school and university routes with COE and financial document guidance." },
  { id: "canada-student", category: "student", title: "Canada Student Visa", place: "Canada", scene: "dunes", price: "From AED 2,300", href: "/visa/student-visa/canada", description: "Study permit checklist, proof of funds and statement of purpose support." },
];
