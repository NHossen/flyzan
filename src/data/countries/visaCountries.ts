/**
 * Starter visa destination dataset.
 * Content is deliberately general guidance: NO fees, NO processing times, NO guaranteed rules.
 * Always send visitors to the official source and to a Flyzan consultation.
 */
export interface VisaCountry {
  slug: string;
  name: string;
  code: string;
  region: string;
  /** Short, factual positioning line. */
  summary: string;
  /** Visa categories travellers commonly look into (general, not a legal list). */
  commonCategories: string[];
  /** Destination-specific points to check — phrased as things to verify, never as fixed rules. */
  checkFirst: string[];
  officialSource: { label: string; url: string };
  updatedAt: string;
}

export const visaCountries: VisaCountry[] = [
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    code: "AE",
    region: "Middle East",
    summary: "A major business, transit and leisure hub with cities such as Dubai and Abu Dhabi.",
    commonCategories: ["Tourist / visit", "Transit", "Business visit", "Employment", "Student"],
    checkFirst: [
      "Whether your nationality needs a visa in advance, can apply online, or has another entry arrangement",
      "Whether your airline or sponsor files the application, and what documents they need from you",
      "Passport validity and blank pages required on arrival",
      "Hotel booking or host details that match your travel dates",
    ],
    officialSource: { label: "UAE Federal Authority for Identity, Citizenship, Customs & Port Security (ICP)", url: "https://icp.gov.ae" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "canada",
    name: "Canada",
    code: "CA",
    region: "North America",
    summary: "Popular for study, work and family visits, with separate processes for each purpose.",
    commonCategories: ["Visitor visa", "Study permit", "Work permit", "Electronic travel authorisation (where eligible)"],
    checkFirst: [
      "Whether you need a visitor visa or an electronic travel authorisation for your passport",
      "Proof of funds, ties to your home country and a clear purpose of travel",
      "Biometrics requirements and where to give them",
      "Whether your documents need certified translation",
    ],
    officialSource: { label: "Immigration, Refugees and Citizenship Canada (IRCC)", url: "https://www.canada.ca/en/immigration-refugees-citizenship.html" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    code: "GB",
    region: "Europe",
    summary: "Separate routes exist for visiting, studying, working and joining family.",
    commonCategories: ["Standard Visitor", "Student", "Skilled Worker", "Family"],
    checkFirst: [
      "The exact route that matches your purpose, as rules differ between routes",
      "Financial evidence format and how long funds must be held, if required",
      "Where to attend the biometric / identity appointment",
      "Whether a sponsor, university or employer must issue a reference number first",
    ],
    officialSource: { label: "GOV.UK – Visas and immigration", url: "https://www.gov.uk/browse/visas-immigration" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "schengen",
    name: "Schengen Area",
    code: "EU",
    region: "Europe",
    summary: "A group of European countries that share common short-stay visa rules, applied through one member state.",
    commonCategories: ["Short-stay (Type C) visa", "Airport transit", "Long-stay national visa (country specific)"],
    checkFirst: [
      "Which Schengen country is your main destination or first point of entry — that decides where you apply",
      "Travel medical insurance requirements for your nationality",
      "Appointment availability at the relevant embassy, consulate or visa application centre",
      "Itinerary, accommodation and financial evidence that agree with each other",
    ],
    officialSource: { label: "European Commission – Schengen visa information", url: "https://home-affairs.ec.europa.eu/policies/schengen_en" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    code: "MY",
    region: "Southeast Asia",
    summary: "A popular regional destination for tourism, education and business visits.",
    commonCategories: ["Tourist / social visit", "Business visit", "Student pass", "Employment pass"],
    checkFirst: [
      "Whether your nationality can use a visa-free, e-visa or embassy route",
      "Any pre-arrival registration or digital arrival form required before travel",
      "Passport validity and onward-travel evidence",
      "Accommodation and funds for the length of stay",
    ],
    officialSource: { label: "Immigration Department of Malaysia", url: "https://www.imi.gov.my" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "thailand",
    name: "Thailand",
    code: "TH",
    region: "Southeast Asia",
    summary: "One of Asia's most visited destinations, with different arrangements depending on nationality.",
    commonCategories: ["Tourist visa", "Visa exemption (eligible nationalities)", "Business", "Education"],
    checkFirst: [
      "Whether your passport is covered by a visa exemption or must apply for a visa in advance",
      "Permitted length of stay and whether an extension is possible",
      "Entry documents officers may ask for on arrival, such as accommodation and return ticket",
      "Whether the e-visa system or an embassy submission applies to you",
    ],
    officialSource: { label: "Thai e-Visa (Ministry of Foreign Affairs)", url: "https://www.thaievisa.go.th" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "singapore",
    name: "Singapore",
    code: "SG",
    region: "Southeast Asia",
    summary: "A compact, high-traffic business and transit hub with strict, well-documented entry rules.",
    commonCategories: ["Short-term visit", "Transit", "Student's Pass", "Work passes"],
    checkFirst: [
      "Whether your nationality requires a visa and who may submit it (visa applications are often made through an authorised local contact)",
      "The electronic arrival card requirement before landing",
      "Proof of onward travel and sufficient funds",
      "Strict rules on what can be brought into the country",
    ],
    officialSource: { label: "Immigration & Checkpoints Authority (ICA)", url: "https://www.ica.gov.sg" },
    updatedAt: "2026-12-12",
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    code: "SA",
    region: "Middle East",
    summary: "Open to tourism, business and pilgrimage travel, each with its own entry arrangements.",
    commonCategories: ["Tourist visa", "Business visit", "Umrah visa", "Hajj (quota-based, via authorised channels)", "Work"],
    checkFirst: [
      "Which visa category matches your purpose — tourism and pilgrimage are handled differently",
      "Whether an online route is available for your nationality",
      "Health, vaccination and insurance requirements for your travel dates",
      "For Hajj and Umrah, only use channels authorised by the relevant government authorities",
    ],
    officialSource: { label: "Saudi Visa Portal", url: "https://visa.visitsaudi.com" },
    updatedAt: "2026-12-12",
  },
];

export function getVisaCountry(slug: string): VisaCountry | undefined {
  return visaCountries.find((c) => c.slug === slug);
}
