import type { ComponentType } from "react";
import { HomeCarousel } from "@/components/sections/HomeCarousel";
import { LazyIntro } from "@/components/intro/LazyIntro";
import { applicationCountries } from "@/data/visa";
import { Faq } from "@/components/shared/Faq";
import { homeFaqs } from "@/config/homeFaqs";
import { faqSchema } from "@/lib/seo/schema";
import { HeroCarousel } from "@/components/hero/HeroCarousel";
import { SearchPanel } from "@/components/search/SearchPanel";
import { OverlapPanel } from "@/components/search/OverlapPanel";
import {
  ConsultationCta, FlightPromo, PopularDestinations, StudyAbroadSection, TourPackages, TravelActivities, TravelServices, VisaServices, WhyChoose,
} from "@/components/sections/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { heroSlides, homepageSections, type HomepageSectionId } from "@/config/homepage";
import { passportCountries } from "@/data/countries/passportCountries";
import { studyCountries } from "@/data/countries/studyCountries";
import { visaCountries } from "@/data/countries/visaCountries";
import { buildMetadata } from "@/lib/seo/metadata";
import { webPageSchema } from "@/lib/seo/schema";
import { seoConfig } from "@/config/seo";

export const metadata = buildMetadata({
  title: seoConfig.titleDefault,
  description: "Global online travel agency for visa applications, study abroad, scholarships, flights and tours. Visa guides for 20+ countries. Offices in Dubai and Dhaka.",
  path: "/",
  absoluteTitle: true,
});

const registry: Partial<Record<HomepageSectionId, ComponentType>> = {
  popularDestinations: PopularDestinations,
  travelServices: TravelServices,
  visaServices: VisaServices,
  flightPromo: FlightPromo,
  studyAbroad: StudyAbroadSection,
  tourPackages: TourPackages,
  travelActivities: TravelActivities,
  whyChoose: WhyChoose,
  consultationCta: ConsultationCta,
};

export default function HomePage() {
  const ordered = [...homepageSections].filter((s) => s.enabled).sort((a, b) => a.order - b.order);
  const showSearch = ordered.some((s) => s.id === "search");

  return (
    <main id="main">
      <LazyIntro />
      {ordered.map((s) => {
        if (s.id === "hero") return <div key="hero" className="md:-mt-[var(--header-h)]"><HeroCarousel slides={heroSlides} /></div>;
        if (s.id === "search")
          return (
            <div key="search" className="relative z-20 flow-root min-h-[55svh] bg-white dark:bg-[#1f2937]">
              <div className="container-x">
                <OverlapPanel className="search-menu relative z-30 mx-auto max-w-6xl">
                <SearchPanel
                  passports={passportCountries}
                  visaDestinations={visaCountries.map(({ slug, name, code }) => ({ slug, name, code }))}
                  studyDestinations={applicationCountries.map(({ slug, name, code }) => ({ slug, name, code }))}
                />
                </OverlapPanel>
              </div>
              <div className="container-x relative z-0 mt-6">
                <div className="mx-auto max-w-6xl">
                  <HomeCarousel />
                </div>
              </div>
            </div>
          );
        const C = registry[s.id];
        return C ? <C key={s.id} /> : null;
      })}
      <div className="container-x py-12">
        <Faq items={homeFaqs} />
      </div>
      <JsonLd data={faqSchema(homeFaqs)} />
      {!showSearch && null}
      <JsonLd data={webPageSchema({ name: "Flyzan Holidays", description: seoConfig.description, path: "/" })} />
    </main>
  );
}
