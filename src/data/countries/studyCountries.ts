/**
 * Starter study-abroad dataset. General guidance only: no tuition figures, no scholarship amounts,
 * no admission or visa guarantees. Verify everything with official government and institution sources.
 */
import { applicationCountries, DATA_REVIEWED } from "@/data/visa";

export interface StudyCountry {
  slug: string;
  name: string;
  code: string;
  region: string;
  summary: string;
  whyConsider: string[];
  planningPoints: string[];
  officialSource: { label: string; url: string };
  updatedAt: string;
}

export const studyCountries: StudyCountry[] = [
  {
    slug: "canada",
    name: "Canada",
    code: "CA",
    region: "North America",
    summary: "A widely chosen destination with a broad range of colleges and universities.",
    whyConsider: [
      "Wide choice between universities, colleges and vocational institutions",
      "Study permits are tied to an institution on an official designated list",
      "English and French-language learning environments",
    ],
    planningPoints: [
      "Confirm the institution is eligible to host international students before paying any deposit",
      "Check proof-of-funds expectations and how to present them",
      "Understand work-while-studying conditions from the official source, not from agents' promises",
    ],
    officialSource: { label: "IRCC – Study in Canada", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    code: "GB",
    region: "Europe",
    summary: "Known for shorter degree structures and a large number of recognised universities.",
    whyConsider: [
      "Many undergraduate and postgraduate programmes with defined durations",
      "A recognised sponsor (licensed institution) is required for student immigration",
      "Strong choice in research and professional courses",
    ],
    planningPoints: [
      "Check that your institution holds the right sponsor status",
      "Prepare English-language evidence acceptable to both the university and immigration authority",
      "Plan for health-surcharge and accommodation costs listed by the official source",
    ],
    officialSource: { label: "GOV.UK – Student visa", url: "https://www.gov.uk/student-visa" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "australia",
    name: "Australia",
    code: "AU",
    region: "Oceania",
    summary: "A major international-education destination with a regulated provider registry.",
    whyConsider: [
      "Courses must be offered by providers registered for international students",
      "Multiple intakes in a year at many institutions",
      "Wide range of vocational and degree pathways",
    ],
    planningPoints: [
      "Understand the genuine-student requirements and prepare consistent, honest statements",
      "Check overseas health cover requirements for students",
      "Confirm provider and course registration on the official register",
    ],
    officialSource: { label: "Australian Department of Home Affairs – Study", url: "https://immi.homeaffairs.gov.au" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "united-states",
    name: "United States",
    code: "US",
    region: "North America",
    summary: "A very large and varied higher-education system with many programme types.",
    whyConsider: [
      "A very large number of institutions with different admission approaches",
      "Standard procedure begins with a school-issued document before the visa interview",
      "Flexible degree structures and campus-based activities",
    ],
    planningPoints: [
      "Apply only to institutions certified to enrol international students",
      "Prepare for a visa interview and keep your documents consistent",
      "Check testing requirements per programme; policies differ between institutions",
    ],
    officialSource: { label: "U.S. Department of State – Student visas", url: "https://travel.state.gov" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "germany",
    name: "Germany",
    code: "DE",
    region: "Europe",
    summary: "Strong in engineering and applied sciences, with programmes taught in German and English.",
    whyConsider: [
      "A large number of public universities and universities of applied sciences",
      "English-taught programmes exist, particularly at master's level",
      "A national blocked-account style proof-of-funds process often applies",
    ],
    planningPoints: [
      "Check whether your qualification is recognised for your intended programme",
      "Verify language requirements for the programme, German or English",
      "Start early: document legalisation and appointments can take time",
    ],
    officialSource: { label: "DAAD – Study in Germany", url: "https://www.daad.de/en/" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    code: "MY",
    region: "Southeast Asia",
    summary: "A regional education hub with local universities and international branch campuses.",
    whyConsider: [
      "A mix of public universities, private universities and branch campuses",
      "English is widely used as a teaching language in many programmes",
      "A regional location close to Bangladesh and the Middle East",
    ],
    planningPoints: [
      "Check programme accreditation with the national quality agency",
      "Understand the student-pass process, which is typically arranged via the institution",
      "Budget for living costs in the city you choose",
    ],
    officialSource: { label: "EMGS – Education Malaysia Global Services", url: "https://www.emgs.com.my" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    code: "AE",
    region: "Middle East",
    summary: "A growing education market with international branch campuses and free-zone universities.",
    whyConsider: [
      "International branch campuses and local institutions in Dubai and other emirates",
      "A multicultural student environment",
      "Convenient air links to South Asia and Europe",
    ],
    planningPoints: [
      "Check the institution's licensing and programme accreditation with the relevant authority",
      "Understand student residence visa steps with the university's help",
      "Review accommodation and living costs for the specific emirate",
    ],
    officialSource: { label: "UAE Government Portal – Education", url: "https://u.ae/en/information-and-services/education" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "ireland",
    name: "Ireland",
    code: "IE",
    region: "Europe",
    summary: "An English-speaking European option with universities and institutes of technology.",
    whyConsider: [
      "English-language study in the European Union",
      "A published list of recognised programmes for international students",
      "Compact campuses and a defined student immigration framework",
    ],
    planningPoints: [
      "Verify that the programme is on the official recognised list",
      "Prepare funds evidence as specified by the immigration service",
      "Compare accommodation availability early; it can be limited near campuses",
    ],
    officialSource: { label: "Immigration Service Delivery – Study", url: "https://www.irishimmigration.ie" },
    updatedAt: "2026-12-12",
  },
];

/* Destinations from the visa-application dataset that do not have a hand-written entry above. */
const existing = new Set(studyCountries.map((c) => c.slug));
for (const a of applicationCountries) {
  if (existing.has(a.slug)) continue;
  studyCountries.push({
    slug: a.slug,
    name: a.name,
    code: a.code,
    region: a.region,
    summary: a.blurb,
    whyConsider: a.whyStudy,
    planningPoints: a.study.watchOuts.slice(0, 3).map((w) => `Avoid: ${w.charAt(0).toLowerCase()}${w.slice(1)}`),
    officialSource: { label: a.study.links[0].label, url: a.study.links[0].url },
    updatedAt: DATA_REVIEWED,
  });
}

export function getStudyCountry(slug: string): StudyCountry | undefined {
  return studyCountries.find((c) => c.slug === slug);
}
