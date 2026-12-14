/**
 * Brand banners (public/banners/*.jpg, 1920x700). One banner per topic, picked from the page path.
 * The text baked into each image is also given as `alt`, so search engines and screen readers get it.
 */
export interface Banner {
  id: string;
  src: string;
  alt: string;
  /** Where the hero carousel slide sends visitors. */
  href: string;
}

export const banners: Record<string, Banner> = {
  hero: { id: "hero", src: "/banners/hero.jpg", alt: "Flyzan Holidays: your world, your way. Visa consultancy, international flights, student migration and holiday packages in one place.", href: "/contact#consultation" },
  promo: { id: "promo", src: "/banners/promo.jpg", alt: "Flyzan Holidays: where will you go next? Talk to our team about visas, flights and tour packages.", href: "/contact#consultation" },
  consultancy: { id: "consultancy", src: "/banners/visa-consultancy.jpg", alt: "Flyzan Holidays visa consultancy: expert support with documentation, applications and travel planning.", href: "/visa" },
  student: { id: "student", src: "/banners/student-visa.jpg", alt: "Flyzan Holidays student visa guidance: study abroad step by step, with help on admissions, documents and visa applications.", href: "/visa/student-visa" },
  tourist: { id: "tourist", src: "/banners/tourist-visa.jpg", alt: "Flyzan Holidays tourist visa assistance for popular destinations worldwide.", href: "/tourist-visa" },
  flights: { id: "flights", src: "/banners/flight-booking.jpg", alt: "Flyzan Holidays international flight booking with clear options and friendly support.", href: "/flights" },
  tours: { id: "tours", src: "/banners/tour-packages.jpg", alt: "Flyzan Holidays global tour packages shaped around your time, taste and budget.", href: "/tours" },
  hajj: { id: "hajj", src: "/banners/hajj-umrah.jpg", alt: "Flyzan Holidays Hajj and Umrah packages arranged with care and clarity.", href: "/tours/hajj" },
  corporate: { id: "corporate", src: "/banners/corporate-travel.jpg", alt: "Flyzan Holidays corporate travel: tailored flights, visas and tours for teams and corporate clients.", href: "/corporate-travel" },
};

/** Banner for a page path, or undefined when the page should not carry one. */
export function bannerForPath(path: string): Banner | undefined {
  if (path === "/") return undefined;
  const has = (p: string) => path === p || path.startsWith(`${p}/`);
  if (has("/visa/student-visa") || has("/study-abroad") || has("/scholarships")) return banners.student;
  if (has("/visa/tourist-visa") || has("/tourist-visa")) return banners.tourist;
  if (has("/flights/corporate") || has("/corporate-travel") || has("/b2b")) return banners.corporate;
  if (has("/flights")) return banners.flights;
  if (has("/tours/hajj") || has("/tours/umrah")) return banners.hajj;
  if (has("/tours") || has("/activities")) return banners.tours;
  if (has("/visa") || has("/visa-requirements") || has("/visa-processing-time") || has("/visa-appointment")) return banners.consultancy;
  if (has("/contact") || has("/about")) return banners.promo;
  return undefined;
}
