import { getApplicationCountry } from "@/data/visa";

const rows = "armenia:AM albania:AL azerbaijan:AZ georgia:GE turkey:TR thailand:TH malaysia:MY singapore:SG indonesia:ID vietnam:VN cambodia:KH maldives:MV sri-lanka:LK nepal:NP saudi-arabia:SA oman:OM qatar:QA egypt:EG morocco:MA japan:JP south-korea:KR united-kingdom:GB france:FR italy:IT spain:ES hungary:HU canada:CA netherlands:NL united-states:US australia:AU germany:DE ireland:IE finland:FI sweden:SE denmark:DK new-zealand:NZ poland:PL lithuania:LT serbia:RS czech-republic:CZ bulgaria:BG romania:RO latvia:LV malta:MT cyprus:CY";
export const titleCase = (s: string) => s.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

export const touristCountries = rows.split(" ").map((r) => {
  const [slug, code] = r.split(":");
  return { slug, code, name: titleCase(slug), flag: String.fromCodePoint(...[...code].map((c) => 127397 + c.charCodeAt(0))), info: getApplicationCountry(slug)?.tourist };
});
export const getTouristCountry = (slug: string) => touristCountries.find((c) => c.slug === slug);

export const topics = ["requirements", "application-process", "visa-fees", "bank-statement-requirements", "how-to-apply", "required-documents", "processing-time", "eligibility", "photo-requirements", "visa-validity", "online-application", "visa-extension", "visa-refusal-reasons", "faqs", "travel-insurance", "invitation-letter", "visa-from-uae", "visa-for-bangladeshi-citizens"];

/** Topics with country-specific content. Add a topic here only once its content exists. */
export const publishedTopics = ["requirements", "application-process", "visa-refusal-reasons"];
export const isPublished = (country: string, topic?: string) => Boolean(getTouristCountry(country)?.info) && (!topic || publishedTopics.includes(topic));
