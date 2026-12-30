import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, ChevronRight, Clock, Globe2, MessageCircle, TriangleAlert, Wallet } from "lucide-react";

/* app/visa/visa-guide/tourist/armenia/page.tsx */

const SITE = "https://www.flyzan.com";
const URL_ = `${SITE}/visa/visa-guide/tourist/armenia`;
const PUBLISHED = "2026-12-30";
const UPDATED = "2026-12-31";
const OG = { url: `${SITE}/brand-kit/icons/og-default.jpg`, width: 1200, height: 630, alt: "Flyzan Holidays Armenia visa guide" };
const WA = "https://wa.me/8801631312524?text=" + encodeURIComponent("Hello Flyzan Holidays, I need help with an Armenia tourist visa.");
const TITLE = "Armenia Tourist Visa from Dubai & Bangladesh | Flyzan";
const DESC = "Armenia tourist visa guide for Dubai, UAE and Bangladesh: check eligibility, e-visa steps, government fees, documents and processing time.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["Armenia tourist visa", "Armenia visa from Dubai", "Armenia visa from Bangladesh", "Armenia visa requirements", "Armenia eVisa application", "Armenia visa fees", "Armenia visa for UAE residents"],
  alternates: { canonical: URL_ },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "article", url: URL_, title: TITLE, description: DESC, siteName: "Flyzan Holidays", locale: "en_US", publishedTime: PUBLISHED, modifiedTime: UPDATED, images: [OG] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [OG.url] },
};

type Block = { id: string; title: string; intro?: string; items: [string, string][] };

const BLOCKS: Block[] = [
  { id: "who", title: "Who needs an Armenia visa?", intro: "Your passport decides the rule. Residence in another country can change it, so check both.", items: [
    ["Visa-free nationals", "Citizens of EU states, the UK, USA, Australia, Japan, New Zealand, South Korea, Switzerland, Norway, the GCC states, Russia, Georgia and others, usually up to 180 days a year. China and Iran have a 90-in-180-day limit."],
    ["Bangladeshi passport holders", "A visa is required. See the Bangladesh section for the current route."],
    ["UAE and GCC residents", "Listed nationalities are visa-free until 1 July 2027 with a qualifying residence permit. Bangladesh is not listed."],
    ["Canadians and Azerbaijanis", "Canadians need a visa but can get one on arrival. Azerbaijani citizens need a special entry permit."],
  ] },
  { id: "armenia-visa-from-bangladesh", title: "Armenia visa from Bangladesh", intro: "Bangladeshi passport holders need a visa. The route has changed recently, so check it before paying.", items: [
    ["Current position", "The official MFA invitation-only page, dated February 2024, still lists Bangladesh. Legal reports say that list was repealed from 16 June 2026, opening the e-visa, and that it may be reintroduced."],
    ["Before you apply", "Run the eligibility checker on evisa.mfa.am. If it does not accept Bangladesh, use an Armenian mission with an approved invitation."],
    ["Documents to prepare", "Passport, photo, bank statements, employer letter or trade licence, tax records, itinerary and accommodation."],
  ] },
  { id: "armenia-visa-from-dubai", title: "Armenia visa from Dubai and the UAE", intro: "UAE nationals enter visa-free. For residents, the passport decides.", items: [
    ["Residence exemption", "Nationals of 111 listed countries, including India, Egypt, Ghana, Pakistan and the Philippines, need no visa until 1 July 2027 with a UAE residence permit valid six months from entry."],
    ["Bangladeshis in Dubai", "Bangladesh is not on the official 30 June 2026 exemption list. UAE residence alone does not remove the visa requirement."],
    ["What border officers accept", "A physical card or passport sticker showing your name, nationality, birth date and validity in Latin script. Phone copies and scans are not accepted."],
    ["UAE visit visa", "A visit or tourist visa is not a residence permit and does not qualify."],
  ] },
  { id: "armenia-visa-for-indians", title: "Armenia visa for Indian citizens", intro: "Indians can apply for an e-visa.", items: [
    ["With UAE, GCC, US or EU residence", "India is on the temporary exemption list, so a qualifying residence permit allows visa-free entry."],
    ["Visa on arrival", "Possible with a qualifying residence permit or valid visa from the US, EU or Schengen, the UK, Canada, Australia, New Zealand, South Korea, Russia or Japan, or Gulf residence."],
    ["Applying from India", "Apply online with your itinerary and hotel details. Extra conditions, including compulsory insurance, were reported lifted in October 2026."],
  ] },
  { id: "armenia-visa-for-egyptians", title: "Armenia visa for Egyptian citizens", intro: "Egyptians can apply for an e-visa.", items: [
    ["With qualifying residence", "Egypt is on the temporary exemption list for holders of US, EU, Schengen or GCC residence permits."],
    ["Without residence", "Apply online. Insurance was reported no longer compulsory from October 2026. Visa on arrival needs a qualifying visa or residence permit."],
  ] },
  { id: "armenia-visa-for-ghanaians", title: "Armenia visa for Ghanaian citizens", intro: "Ghana's answer depends on where you live.", items: [
    ["Ghanaians in Dubai or the GCC", "Ghana is on the exemption list, so a qualifying residence permit allows visa-free entry until 1 July 2027."],
    ["Applying from Ghana", "The official invitation-only page still lists Ghana, while legal reports say the list was repealed in June 2026. Check the e-visa portal first."],
  ] },
  { id: "armenia-visa-for-africans", title: "Armenia visa for other African nationals", intro: "Rules differ between African countries.", items: [
    ["Residence exemption", "Kenya, Ethiopia, Uganda, Tanzania, Zimbabwe, Zambia, Senegal, Morocco, Algeria, Tunisia and South Africa are on the list. Nigeria and Sudan are not."],
    ["South Africa", "South African citizens can also get a visa on arrival."],
    ["Invitation route", "Many sub-Saharan countries, including Nigeria, Kenya and Ethiopia, appear on the older invitation-only page. Confirm the current rule before booking."],
  ] },
  { id: "eligibility-examples", title: "Armenia visa eligibility: practical examples", intro: "Ask two questions: what passport do you hold, and do you have a qualifying residence permit?", items: [
    ["Indian passport, UAE residence", "India is on the exemption list. With a physical residence document valid six months from entry, no visa is needed for travel until 1 July 2027."],
    ["Bangladeshi passport, UAE residence", "Bangladesh is not on the list, so a visa is needed despite UAE residence."],
    ["Indian passport, UAE visit visa only", "A visit visa is not residence. Check the e-visa or visa on arrival conditions instead."],
    ["Residence permit expiring in four months", "It fails the six-month condition. Renew it first or check the e-visa."],
  ] },
  { id: "visa-vs-residence", title: "Tourist visa vs residence permit", intro: "", items: [
    ["Tourist visitor visa", "For short visits. It does not allow employment."],
    ["Armenian residence permit", "For living, working or studying longer. It has its own eligibility and application."],
    ["Your UAE or other foreign residence", "It may unlock the temporary Armenia exemption, but it is not an Armenian permit."],
  ] },
  { id: "categories", title: "Four visa categories and visa types", intro: "Find your category first. Most travellers receive a visitor visa for tourism, business meetings, family visits or medical treatment.", items: [
    ["1. Visa-exempt", "No visa needed, usually up to 180 days within a year."],
    ["2. e-Visa or visa on arrival", "Apply online, or at the border if your nationality qualifies."],
    ["3. Border visa with conditions", "Indians, Egyptians, Moroccans and others may qualify with certain residence permits or visas."],
    ["4. Invitation only", "Embassy sticker visa backed by an invitation, where this rule applies."],
    ["Visa on arrival", "About twenty nationalities qualify without extra conditions, including Canada, T\u00fcrkiye, Mexico, Israel, Thailand and South Africa. Fees at Zvartnots airport are paid in dram. Get an e-visa in advance for land borders."],
    ["Official and diplomatic visas", "Reserved for government travel."],
    ["UN and EU Laissez-Passer", "Holders are visa-free for up to 180 days within a year."],
  ] },
  { id: "types", title: "Armenia e-visa types and government fees", intro: "The e-visa covers tourism and short visits. It does not give permission to work.", items: [
    ["Up to 21 days", "Government fee AMD 3,000. Suits a city break in Yerevan with day trips."],
    ["Up to 120 days", "Government fee AMD 15,000. Suits a longer stay."],
    ["Service fee", "Any agency assistance fee is separate from the government fee. Ask for it in writing before you pay."],
    ["Processing time", "The rule is about three working days, but it can take longer. Apply at least two to three weeks ahead."],
  ] },
  { id: "documents", title: "Armenia tourist visa documents", items: [
    ["Passport", "For an e-visa: valid at least 3 months after departure, issued within the last 10 years, with 2 blank pages."],
    ["Digital photo and passport scan", "Clear, recent and uncropped, in the format the portal asks for."],
    ["Travel plan", "Dates, return or onward ticket and places you intend to visit."],
    ["Accommodation", "Hotel booking or your host's name and address."],
    ["Funds", "Recent bank statements and salary evidence are sensible to keep ready."],
    ["Work or study proof", "Salary certificate, NOC, trade licence or enrolment letter."],
    ["UAE residents", "Physical Emirates ID and residence evidence with enough validity for your return."],
    ["Children", "Birth certificate and, if travelling without both parents, written consent."],
    ["Insurance", "Travel medical insurance is strongly advisable."],
  ] },
  { id: "applicant-profiles", title: "Documents by applicant type", intro: "Useful supporting evidence to keep ready. It is not all mandatory for every e-visa.", items: [
    ["Salaried employees", "Salary certificate, leave approval and salary account statement."],
    ["Business owners", "Trade licence, company and personal bank statements."],
    ["Freelancers", "Contracts, invoices and matching payment records."],
    ["Students", "Enrolment letter and sponsor's proof of funds."],
    ["Families", "Marriage and birth certificates that match passport names."],
  ] },
  { id: "photo-and-scan", title: "Passport scan and photo tips for the e-visa", intro: "Follow the portal's current format and size limits.", items: [
    ["Passport scan", "Show the whole photo page, including the two code lines, without glare or cut corners."],
    ["Photo", "Use a recent, sharp face photo with a plain light background and no filters."],
    ["Extra files", "Attach tickets, a hotel booking or insurance when they help explain your trip. Label files clearly."],
  ] },
  { id: "apply", title: "How to apply online, step by step", items: [
    ["1. Check eligibility", "Use the checker on evisa.mfa.am with your nationality."],
    ["2. Choose the stay", "Select 21 or 120 days according to your real itinerary."],
    ["3. Complete the form", "Enter names and passport numbers exactly as printed."],
    ["4. Upload and pay", "Add your files and pay the government fee by card on the official portal."],
    ["5. Track and print", "Save your reference. Once approved, check every detail and print the e-visa."],
    ["6. Prepare for the border", "Carry your ticket, booking, funds and insurance. The border officer makes the entry decision."],
  ] },
  { id: "processing-timeline", title: "When to apply: a simple timeline", intro: "Example for a trip in early April.", items: [
    ["Four to six weeks before", "Check eligibility and passport validity, and gather documents."],
    ["Two to three weeks before", "Submit on the official portal and watch your email."],
    ["After approval", "Check every detail, then confirm non-refundable bookings."],
    ["Urgent travel", "Do not rely on three working days. Weekends, holidays or extra document requests can add time."],
  ] },
  { id: "total-cost", title: "What your Armenia trip application may cost", intro: "Government fees and agency charges are separate payments.", items: [
    ["Government fee", "AMD 3,000 or 15,000 for a single-entry visitor visa. Your bank may add conversion charges."],
    ["Flyzan service fee", "Optional assistance, quoted separately. Ask what it covers and whether it is refundable before paying."],
    ["Other costs", "Insurance, translations, flights and accommodation, depending on your case."],
  ] },
  { id: "travel-insurance", title: "Armenia travel insurance", intro: "Insurance is sensible even when it is not a filing requirement.", items: [
    ["Is it mandatory?", "A rule requiring extra items from Indian, Egyptian and Iraqi applicants was reported lifted in October 2026. The authority can still ask for evidence."],
    ["What to look for", "Emergency medical treatment, evacuation, your full travel dates and any skiing or hiking you plan."],
  ] },
  { id: "mistakes", title: "Refusal risks and how to avoid them", items: [
    ["Mismatched details", "Check spelling, dates and passport number before submitting."],
    ["Unclear purpose", "Give a realistic itinerary that matches your leave and budget."],
    ["Weak or unexplained funds", "Use genuine statements and explain large deposits. Never alter documents."],
    ["Fake booking or look-alike website", "Use real reservations and pay government fees only on the official portal."],
    ["After a refusal", "Fix the cause before reapplying. Government fees are generally not refunded."],
  ] },
  { id: "travel", title: "Plan your Armenia trip", items: [
    ["Yerevan", "Republic Square, the Cascade, Vernissage market and the city's café streets."],
    ["Garni and Geghard", "A classic day trip with a first-century temple and a rock-cut monastery."],
    ["Lake Sevan and Dilijan", "Lake views, Sevanavank monastery and forest walks."],
    ["When to go", "Late spring and early autumn are comfortable. Winters are cold and summers in Yerevan are hot."],
    ["Money and time", "The currency is the Armenian dram (AMD). Armenia is on UTC+4, the same as Dubai."],
    ["Safety", "Read your government's current travel advice, especially for border areas."],
  ] },
  { id: "embassy", title: "Embassy visa and invitation letter", intro: "Needed only where the e-visa is not available to you.", items: [
    ["Invitation", "Your host files it on e-request.am. Individuals use the Migration and Citizenship Service; organisations use the MFA. Approval takes up to 15 days."],
    ["Submission", "Apply in person up to four months ahead with the form, originals, copies, a 3.5 x 4.5 cm photo and fee."],
    ["Biometrics", "Visitor rules do not require fingerprints. The e-visa asks only for a digital photo."],
    ["Tracking", "Track an e-visa with your application ID. For embassy cases, email visa@mfa.am with your passport number."],
  ] },
  { id: "invitation-documents", title: "Invitation letter: who can send it and what is needed", intro: "Use this only where the invitation route applies.", items: [
    ["Who can invite", "Companies and organisations registered in Armenia, state and local government bodies, accredited embassies and international organisations, and private individuals."],
    ["Required papers", "Invitation on the organisation's letterhead, signed and sealed, the guest's passport copy, the visa application and the fee receipt."],
    ["Consular fee", "AMD 5,000, payable at a bank or through the official e-payments system."],
    ["Templates", "The MFA visa page provides a sample and an editable template for invitations."],
  ] },
  { id: "work-residency", title: "Business travel, work permits and residency", intro: "Living or working in Armenia needs more than a tourist visa.", items: [
    ["Business visit", "Prepare an invitation, company letter and your company registration documents."],
    ["Work and residence documents", "Commonly an employment contract with an Armenian employer, medical certificate, police clearance and notarised passport translation."],
    ["Residence applications", "Submitted online only since 1 November 2026, through the Migration and Citizenship Service."],
  ] },
  { id: "stay", title: "Extensions, long stay and transit", intro: "", items: [
    ["Extension", "A stay may be extended by up to 60 days at the Migration and Citizenship Service before expiry, reported at AMD 500 per day."],
    ["Multiple entry", "Options are six months (60 days in total) or one year (120 days in total). Single-entry holders cannot leave for Georgia and return on the same visa."],
    ["Residence permits", "Temporary (1 year), permanent (5 years) and special (10 years) permits are separate from a tourist visa."],
    ["Transit", "Up to 3 days, with a ticket or visa for the next country, except when crossing by land."],
  ] },
  { id: "rules", title: "Fines, customs and refusals", intro: "", items: [
    ["Overstay", "Fines of AMD 50,000 to 100,000 are reported. Unpaid fines can block a visa and entry for a year."],
    ["Cash", "Declare cash above the equivalent of USD 10,000 on entry or exit."],
    ["Reading your visa", "Valid From is the earliest entry date, Valid Until is the last exit date and Duration of Stay is your maximum days."],
    ["Refusal", "The e-visa has no general appeal or refund. Correct the problem and reapply."],
  ] },
  { id: "border-rules", title: "Official entry and departure rules", intro: "", items: [
    ["Entry", "You need a valid passport and a visa or residence document, unless a law or agreement says otherwise."],
    ["Children", "Minors may enter with a parent or legal representative, or to join a parent, representative or receiving organisation."],
    ["Refused entry", "Travellers without a valid passport or visa are returned, unless they are seeking asylum or refugee status."],
    ["Departure", "Leave with a valid passport and a document showing your lawful stay."],
  ] },
  { id: "checklist", title: "Quick checklist before you apply", intro: "", items: [
    ["Passport", "Does it cover your stay, and three months after departure for an e-visa?"],
    ["Exemption", "Do you hold a qualifying residence permit valid six months from entry?"],
    ["Files", "Are your passport scan and digital photo ready? Add residence permits or visas from the last three years if you have them."],
    ["Timing", "Are you applying at least three business days before travel, preferably much earlier?"],
    ["Payment", "Is your card or PayPal ready for AMD 3,000 or 15,000?"],
    ["Consistency", "Do flights, hotel and application dates match?"],
  ] },
  { id: "why-visit", title: "Why visit Armenia", intro: "", items: [
    ["World Heritage sites", "Geghard monastery and the upper Azat valley, the monasteries of Haghpat and Sanahin, and Echmiadzin."],
    ["Mount Ararat", "Seen from Yerevan and the Ararat plain on clear days."],
    ["Nature", "Lake Sevan, Dilijan National Park and the Debed canyon."],
    ["Value and location", "A compact Caucasus destination that combines well with Georgia."],
  ] },
  { id: "entry", title: "Arriving in Armenia", intro: "An approved e-visa lets you travel, but the border officer makes the final decision.", items: [
    ["Entry points", "Most visitors arrive at Zvartnots International Airport (EVN) in Yerevan. Confirm that your chosen land crossing is open and accepts your visa."],
    ["Carry with you", "Passport, printed e-visa, return ticket, accommodation details, funds and residence card if you have one."],
    ["Questions at the border", "Be ready to explain your purpose, length of stay, hotel or host and onward plan."],
    ["Length of stay", "Count your days from entry. Overstaying can bring penalties and affect later applications."],
  ] },
  { id: "getting-there", title: "Flights and overland routes", items: [
    ["From the UAE", "Direct flights link the UAE and Yerevan, taking about three hours. Schedules change by season."],
    ["From Bangladesh", "Plan a connecting journey, often through a Gulf hub. Check the visa and baggage rules at each transit point."],
    ["From Georgia", "Travel by road or rail between Tbilisi and Yerevan is popular. You need permission to enter both countries, and to re-enter Georgia."],
    ["Other borders", "Do not plan overland travel through Turkey or Azerbaijan without confirming that a crossing is open to you."],
  ] },
  { id: "itinerary", title: "Sample Armenia itineraries", intro: "Ideas to build a clear travel plan. Adjust them to your dates and the season.", items: [
    ["4 days", "Day 1 Yerevan centre. Day 2 Garni and Geghard. Day 3 Lake Sevan and Dilijan. Day 4 markets and departure."],
    ["7 days", "Add Khor Virap, Areni and Noravank, Echmiadzin, and a day in the Aragats or Tsaghkadzor area."],
    ["10 days", "Continue south to Goris and Tatev monastery, allowing for long mountain drives."],
    ["Winter trip", "Tsaghkadzor is the best-known ski resort. Check road conditions before mountain travel."],
  ] },
  { id: "first-time-visitors", title: "First-time visitor tips", intro: "", items: [
    ["Arrive prepared", "Save your hotel address offline and arrange your airport transfer in advance."],
    ["Getting around", "Use metered or app-based taxis in Yerevan. Shared minibuses serve many towns."],
    ["Pace your days", "Mountain roads are slow, so plan one main day trip at a time."],
  ] },
  { id: "practical", title: "Practical travel tips", items: [
    ["Payments", "Cards are widely accepted in Yerevan. Carry some dram for markets, taxis and villages."],
    ["Language", "Armenian is official. Russian is widely understood, and English is common in tourist areas."],
    ["Power", "230 V with round two-pin sockets. UAE travellers usually need an adapter."],
    ["Connectivity", "Local SIM cards and eSIM plans are available. Bring your passport to buy a SIM."],
    ["Emergencies", "Dial 112. Keep a copy of your passport and insurance policy."],
    ["Customs and respect", "Dress modestly at monasteries, ask before photographing people and declare restricted goods."],
  ] },
  { id: "verification", title: "How this guide was verified", intro: "Last checked: 31 December 2026. Prepared and maintained by Flyzan Holidays.", items: [
    ["Checked on MFA pages", "Visa fees, the temporary exemption list and its residence conditions."],
    ["Unconfirmed", "The MFA invitation page (dated February 2024) still lists countries such as Bangladesh. Legal sources report that list was repealed from 16 June 2026. Confirm on the portal or with the MFA before paying."],
    ["Secondary sources", "Extension charges, fines, payment methods and the October 2026 change need confirmation from the authority."],
    ["Spotted a change?", "Email info@flyzan.com so the guide can be reviewed."],
  ] },
];

const FAQS: [string, string][] = [
  ["Can Bangladeshi citizens get an Armenia tourist visa?", "Yes. Check whether the e-visa currently accepts Bangladesh; otherwise an invitation and embassy application are needed."],
  ["Can a Bangladeshi living in Dubai enter Armenia visa-free?", "No. Bangladesh is not on the official residence-based exemption list dated 30 June 2026."],
  ["How much is the Armenia e-visa fee?", "The government fee is AMD 3,000 for up to 21 days and AMD 15,000 for up to 120 days."],
  ["How long does processing take?", "About three working days under the rules, sometimes longer."],
  ["Do I need an invitation letter?", "Not if the e-visa accepts your nationality. The older invitation-only list was reported repealed in June 2026, but confirm the current rule."],
  ["Is there a visa on arrival?", "Only certain travellers qualify. Do not travel relying on it unless you have confirmed your eligibility."],
  ["Can I work on a tourist e-visa?", "No. Employment needs the proper work and residence authorisation."],
  ["Can I extend my stay?", "An extension may be possible. Apply to the Armenian authority before your permitted stay ends."],
  ["Is approval guaranteed?", "No. Only the Armenian authorities decide. Flyzan Holidays helps you prepare a complete application."],
  ["Is travel insurance compulsory?", "Check the current official rule. We recommend it for every trip."],
  ["Can I submit a booking instead of a paid ticket?", "A travel plan or reservation is often enough for preparation. Check what the current form and airline require before buying."],
  ["Can a friend or family member in Armenia host me?", "Yes. Keep the host's name, address, contact and legal status details ready."],
  ["Does a UAE visit visa count as residence?", "No. The residence-based exemption requires a qualifying residence document, not a visit visa."],
  ["When does my e-visa start?", "Read the validity dates on the approval and travel within them."],
  ["Can I enter from Georgia with an e-visa?", "Check that the crossing you plan to use accepts it. Also confirm your right to leave and re-enter Georgia."],
  ["What if my e-visa has a spelling mistake?", "Contact the issuing authority before you travel. Do not fly with incorrect passport details."],
  ["How early should I apply?", "Two to three weeks before travel leaves room for questions or delays."],
  ["Can children travel on a parent's visa?", "Plan for each child to have their own passport and, where required, their own visa."],
  ["How can I get an Armenia visa from Bangladesh?", "Check eligibility on evisa.mfa.am and apply online if accepted. If not, ask a host to file an invitation and apply at an Armenian mission."],
  ["How can I get an Armenia visa from Dubai?", "First check the residence exemption for your passport. If it does not apply, check the e-visa."],
  ["Do Indians in Dubai need an Armenia visa?", "Not until 1 July 2027 if they hold a UAE residence permit valid for at least six months from entry."],
  ["Can Egyptians apply for an Armenia e-visa?", "Yes. Insurance was reported no longer compulsory from October 2026, but it remains sensible."],
  ["Can Ghanaians in the UAE visit Armenia without a visa?", "Yes, with a qualifying UAE residence permit until 1 July 2027."],
  ["Can Nigerians in Dubai use the residence exemption?", "No. Nigeria is not on the official list."],
  ["Who does not pay the Armenia visa fee?", "Children under 18 and close relatives of Armenian citizens are reported as exempt."],
  ["Can I pay the e-visa fee by PayPal?", "The portal is reported to accept major cards and PayPal."],
  ["How long must my residence permit be valid?", "At least six months from your date of entry for the exemption."],
  ["Can Bangladeshi citizens get an Armenia eVisa?", "Legal sources report yes since 16 June 2026, while an older MFA page still shows the invitation-only list. Confirm on the portal before paying."],
  ["How long does an Armenia visa take for Bangladeshi applicants?", "The e-visa rule is about three working days, with no guarantee. Allow two to three weeks."],
  ["Is the government fee refundable if refused?", "No. MFA lists visitor visa fees as non-refundable."],
  ["Is an Armenia tourist visa the same as residence?", "No. A visa covers a short visit; residence needs a separate permit."],
  ["Can I use a digital copy of my UAE residence?", "Not for the exemption. Carry a physical card or passport sticker."],
  ["Do I need to pay an agency to apply?", "No. You can apply yourself on the official portal."],
];

const ORG = { "@id": `${SITE}/#organization` };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${URL_}#webpage`, url: URL_, name: TITLE, description: DESC, inLanguage: "en", datePublished: PUBLISHED, dateModified: UPDATED, isPartOf: { "@id": `${SITE}/#website` }, breadcrumb: { "@id": `${URL_}#breadcrumb` } },
    { "@type": "BreadcrumbList", "@id": `${URL_}#breadcrumb`, itemListElement: [["Home", SITE], ["Visa", `${SITE}/visa`], ["Visa Guide", `${SITE}/visa/visa-guide`], ["Armenia Tourist Visa", URL_]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    { "@type": "Article", "@id": `${URL_}#article`, headline: "Armenia Tourist Visa from Dubai and Bangladesh", description: DESC, inLanguage: "en", image: [OG.url], datePublished: PUBLISHED, dateModified: UPDATED, mainEntityOfPage: { "@id": `${URL_}#webpage` }, author: ORG, publisher: ORG },
    { "@type": "FAQPage", "@id": `${URL_}#faqpage`, mainEntity: FAQS.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ],
};

// Contextual references shown under the matching section
const NOTES: Record<string, [string, string][]> = {
  "armenia-visa-from-bangladesh": [["https://www.mfa.am/en/invitation_only", "MFA invitation-only page"], ["/visa/from-bangladesh", "Flyzan visa help from Bangladesh"]],
  "armenia-visa-from-dubai": [["https://www.mfa.am/en/visa/", "MFA temporary exemption rules"], ["/visa/from-dubai", "Flyzan visa help from Dubai"]],
  types: [["https://www.mfa.am/en/fees/", "Official MFA visa fees"]],
  apply: [["https://evisa.mfa.am/", "Apply on the official e-visa portal"], ["/visa/visa-guide", "General visa application guide"]],
  "total-cost": [["/contact", "Ask Flyzan for a written service quote"]],
  "getting-there": [["/flights/international", "International flight options"]],
  itinerary: [["/tours/international", "International tour packages"]],
};

const btn = "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all duration-200 focus-visible:outline-offset-4 active:scale-[0.98]";
const btnPrimary = `${btn} bg-brand text-brand-fg shadow-[0_10px_28px_-12px_rgb(24_130_255/0.8)] hover:-translate-y-px hover:bg-primary-hover`;
const btnOutline = `${btn} border border-fg/25 text-fg hover:border-primary hover:bg-brand/10 hover:text-link`;
const btnWhatsapp = `${btn} bg-[#128c4a] text-white hover:bg-[#0f7a40]`;
const card = "rounded-2xl border border-line bg-card p-5 shadow-soft";
const link = "text-link underline underline-offset-4";
const h2 = "scroll-mt-24 font-heading text-2xl font-semibold text-fg sm:text-3xl";

const ROUTES = [
  ["Visa-free by nationality", "Eligible passports", "Usually up to 180 days a year", "No visa fee"],
  ["Residence-based exemption", "Listed nationalities with qualifying residence, until 1 July 2027", "Up to 180 days a year", "No visa fee"],
  ["e-Visa, short", "Eligible applicants", "Up to 21 days", "AMD 3,000"],
  ["e-Visa, long", "Eligible applicants", "Up to 120 days", "AMD 15,000"],
  ["Multiple entry, 6 months", "Frequent visitors", "60 days in total", "AMD 20,000"],
  ["Multiple entry, 1 year", "Frequent visitors", "120 days in total", "AMD 40,000"],
  ["Transit, single", "Travellers to a third country", "Up to 3 days", "AMD 10,000"],
  ["Transit, multiple (1 year)", "Frequent transit", "3 days per transit", "AMD 18,000"],
];

const EXEMPT = "Algeria, Angola, Antigua and Barbuda, Bahamas, Belize, Benin, Bhutan, Bolivia, Bosnia and Herzegovina, Botswana, Brunei, Burkina Faso, Burundi, Cabo Verde, Cambodia, Cameroon, Canada, Central African Republic, Chad, Chile, Colombia, Comoros, Congo, Costa Rica, Côte d’Ivoire, Cuba, North Korea, DR Congo, Djibouti, Dominica, Dominican Republic, Egypt, El Salvador, Equatorial Guinea, Eritrea, Eswatini, Ethiopia, Fiji, Gabon, Gambia, Ghana, Grenada, Guatemala, Guinea, Guinea-Bissau, Guyana, Haiti, Honduras, India, Indonesia, Iraq, Israel, Jamaica, Jordan, Kenya, Kiribati, Laos, Lebanon, Liberia, Libya, Madagascar, Malawi, Malaysia, Maldives, Mali, Mauritania, Mauritius, Mexico, Micronesia, Mongolia, Morocco, Mozambique, Namibia, Nauru, Nepal, Nicaragua, Niger, North Macedonia, Pakistan, Palau, Paraguay, Peru, Philippines, Rwanda, Saint Kitts and Nevis, Saint Lucia, Saint Vincent and the Grenadines, Senegal, Seychelles, Sierra Leone, Solomon Islands, Somalia, South Africa, Sri Lanka, Palestine, Suriname, Syria, Thailand, Timor-Leste, Togo, Trinidad and Tobago, Tunisia, Turkmenistan, Tuvalu, Uganda, Tanzania, Vanuatu, Venezuela, Vietnam, Zambia, Zimbabwe";

const INVITE = "Afghanistan, Angola, Bangladesh, Benin, Botswana, Burkina Faso, Burundi, Cameroon, Cape Verde, Central African Republic, Chad, Comoros, Congo, DR Congo, Côte d’Ivoire, Djibouti, Equatorial Guinea, Eritrea, Eswatini, Ethiopia, Gabon, Gambia, Ghana, Guinea, Guinea-Bissau, Kenya, Lesotho, Liberia, Libya, Madagascar, Malawi, Mali, Mauritania, Mauritius, Mozambique, Namibia, Nepal, Niger, Nigeria, Pakistan, Palestine, Rwanda, Sao Tome and Principe, Senegal, Seychelles, Sierra Leone, Somalia, South Sudan, Sri Lanka, Sudan, Syria, Tanzania, Togo, Uganda, Yemen, Zambia, Zimbabwe";

const SOURCES = [
  ["e-Visa portal", "https://evisa.mfa.am/"],
  ["MFA visa rules", "https://www.mfa.am/en/visa/"],
  ["Visa-free list", "https://www.mfa.am/en/visafreelist"],
  ["Invitation-only list", "https://www.mfa.am/en/invitation_only"],
  ["Temporary exemption list (PDF)", "https://www.mfa.am/filemanager/consular/visa/2025/2026-06-30-LIST-OF-COUNTRIES-TEMPORARY-VISA-EXEMPTION.pdf"],
  ["Consular fees", "https://www.mfa.am/en/fees/"],
  ["Embassies and consulates", "https://www.mfa.am/en/consulates/"],
  ["Visa application form (PDF)", "https://www.mfa.am/filemanager/consular/visa/VISA-APPLICATION-2024.pdf"],
  ["Invitation portal", "https://e-request.am/en"],
  ["e-Visa terms (PDF)", "https://evisa.mfa.am/assets/resource/TermsAndConditions.pdf"],
  ["Visa extension", "https://migration.mia.gov.am/en/applying-for-the-extension-of-ra-entry-visa"],
  ["Residency", "https://www.mfa.am/en/residency/"],
  ["Online residence application", "https://migration.e-gov.am/en/service/residency_application/info"],
  ["Zvartnots airport FAQ", "https://www.zvartnots.aero/EN/FAQ"],
];

const TOC = [["routes", "Entry options compared"], ...BLOCKS.map((b) => [b.id, b.title]), ["country-lists", "Country lists"], ["sources", "Official sources"], ["faq", "FAQs"]];

const RELATED = [["/visa", "All visa services"], ["/visa/visa-guide", "Visa guide"], ["/visa-requirements", "Visa requirements"], ["/visa/tourist-visa", "Tourist visa"], ["/visa/from-dubai", "Visa help from Dubai"], ["/visa/from-bangladesh", "Visa help from Bangladesh"], ["/flights/international", "International flights"], ["/tours/international", "International tour packages"], ["/contact", "Contact Flyzan Holidays"]];

export default function ArmeniaTouristVisaPage() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-[#e6f4fe] to-page pb-12 pt-10 text-fg dark:from-[#12263f] dark:to-page sm:pt-12" aria-labelledby="page-title">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-primary/20 blur-3xl dark:bg-primary/15" />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="text-sm">
            <ol className="flex flex-wrap items-center gap-1.5">
              {[["/", "Home"], ["/visa", "Visa"], ["/visa/visa-guide", "Visa Guide"]].map(([href, label]) => (
                <li key={href} className="flex items-center gap-1.5">
                  <Link prefetch={false} href={href} className="text-muted underline-offset-4 transition-colors hover:text-link hover:underline">{label}</Link>
                  <ChevronRight className="size-3.5 text-muted/70" aria-hidden="true" />
                </li>
              ))}
              <li><span aria-current="page" className="text-fg/90">Armenia Tourist Visa</span></li>
            </ol>
          </nav>
          <p className="mt-6 text-sm font-semibold text-link">Visa guide</p>
          <h1 id="page-title" className="mt-2 max-w-3xl text-balance font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Armenia Tourist Visa from Dubai and Bangladesh</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">Entry options, fees, documents, application steps and trip planning for Bangladeshi passport holders, UAE residents and other travellers.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#apply" className={btnPrimary}>See the steps <ArrowRight className="size-4" aria-hidden="true" /></a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className={btnWhatsapp}><MessageCircle className="size-5" aria-hidden="true" /> WhatsApp us</a>
          </div>
          <p className="mt-6 text-sm text-muted">By Flyzan Holidays · Updated and checked <time dateTime={UPDATED}>31 December 2026</time> · 19 min read</p>
        </div>
      </section>

      <div className="bg-alt">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_280px]">
          <article className="min-w-0 space-y-14">
            <ul className="grid gap-3 sm:grid-cols-3" aria-label="Key points">
              {[
                { icon: Wallet, title: "From AMD 3,000", text: "Government fee for up to 21 days." },
                { icon: Clock, title: "About 3 working days", text: "Allow extra time for delays." },
                { icon: Globe2, title: "Online application", text: "Apply on the official e-visa portal." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className={card}>
                  <Icon className="size-6 text-link" aria-hidden="true" />
                  <p className="mt-3 font-semibold text-fg">{title}</p>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </li>
              ))}
            </ul>

            <section aria-labelledby="routes">
              <h2 id="routes" className={h2}>Armenia entry options compared</h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card shadow-soft">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <caption className="sr-only">Armenia entry options, eligibility, stay and government fee</caption>
                  <thead><tr className="bg-brand/10 text-fg">{["Option", "Who", "Stay", "Government fee"].map((c) => <th key={c} scope="col" className="p-3 font-semibold">{c}</th>)}</tr></thead>
                  <tbody>
                    {ROUTES.map(([name, ...cells]) => (
                      <tr key={name} className="border-t border-line align-top">
                        <th scope="row" className="p-3 font-semibold text-fg">{name}</th>
                        {cells.map((c, i) => <td key={i} className="p-3 text-muted">{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {BLOCKS.map((b) => (
              <section key={b.id} aria-labelledby={b.id}>
                <h2 id={b.id} className={h2}>{b.title}</h2>
                {b.intro ? <p className="mt-4 leading-relaxed text-fg/90">{b.intro}</p> : null}
                {b.id === "apply" ? (
                  <ol className="mt-6 space-y-3">
                    {b.items.map(([t, d], i) => (
                      <li key={t} className={`${card} flex gap-4`}>
                        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-brand font-semibold text-brand-fg">{i + 1}</span>
                        <div><h3 className="font-semibold text-fg">{t.replace(/^\d+\. /, "")}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{d}</p></div>
                      </li>
                    ))}
                  </ol>
                ) : b.id === "documents" || b.id === "mistakes" ? (
                  <ul className="mt-4 space-y-2.5">
                    {b.items.map(([t, d]) => (
                      <li key={t} className="flex gap-3 text-sm leading-relaxed text-fg/90 sm:text-base">
                        {b.id === "mistakes" ? <TriangleAlert className="mt-1 size-4 shrink-0 text-[#c76a00] dark:text-[#ffb300]" aria-hidden="true" /> : <Check className="mt-1 size-4 shrink-0 text-link" aria-hidden="true" />}
                        <span><strong>{t}:</strong> {d}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {b.items.map(([t, d]) => (
                      <li key={t} className={card}><h3 className="font-semibold text-fg">{t}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{d}</p></li>
                    ))}
                  </ul>
                )}
                {NOTES[b.id] ? (
                  <p className="mt-4 flex flex-wrap gap-4 text-sm">
                    {NOTES[b.id].map(([href, label]) => href.startsWith("/") ? <Link key={href} prefetch={false} href={href} className={link}>{label}</Link> : <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={link}>{label}</a>)}
                  </p>
                ) : null}
              </section>
            ))}

            <section aria-labelledby="country-lists">
              <h2 id="country-lists" className={h2}>Armenia visa country lists</h2>
              <h3 className="mt-5 font-semibold text-fg">111 nationalities: visa-free with qualifying residence (until 1 July 2027)</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{EXEMPT}.</p>
              <h3 className="mt-5 font-semibold text-fg">Invitation-only list as shown on the MFA page (dated February 2024)</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Reported repealed from 16 June 2026, so confirm the current position: {INVITE}.</p>
            </section>

            <section aria-labelledby="sources">
              <h2 id="sources" className={h2}>Official sources</h2>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                {SOURCES.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className={link}>{label}</a></li>)}
              </ul>
            </section>

            <section aria-labelledby="faq">
              <h2 id="faq" className={h2}>Frequently asked questions</h2>
              <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-card">
                {FAQS.map(([q, a]) => (
                  <details key={q} className="group px-5 py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-fg [&::-webkit-details-marker]:hidden">{q}<ChevronDown className="size-5 shrink-0 text-link transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{a}</p>
                  </details>
                ))}
              </div>
            </section>

            <p className="rounded-2xl bg-card p-5 text-sm leading-relaxed text-muted ring-1 ring-line">
              General information, not legal or immigration advice. Confirm rules on the <a href="https://evisa.mfa.am" target="_blank" rel="noopener noreferrer" className={link}>official e-visa portal</a> and with the <a href="https://www.mfa.am/en/visa/" target="_blank" rel="noopener noreferrer" className={link}>Armenian MFA</a>. Flyzan Holidays does not issue visas or guarantee approval. Read our <Link prefetch={false} href="/visa-disclaimer" className={link}>visa disclaimer</Link> and <Link prefetch={false} href="/editorial-guidelines" className={link}>editorial guidelines</Link>.
            </p>
          </article>

          <aside className="lg:sticky lg:top-20 lg:self-start" aria-label="On this page">
            <nav className={card} aria-labelledby="toc-title">
              <p id="toc-title" className="font-heading text-sm font-semibold text-fg">On this page</p>
              <ol className="mt-3 space-y-2 text-sm">
                {TOC.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-muted transition-colors hover:text-link">{label}</a></li>)}
              </ol>
            </nav>
          </aside>
        </div>

        <div className="container-x space-y-12 pb-14">
          <section aria-labelledby="cta-title" className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-[#e6f4fe] to-card p-8 shadow-soft dark:from-[#143252] dark:to-card sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-primary/20 blur-3xl" />
            <h2 id="cta-title" className="relative font-heading text-2xl font-semibold text-fg sm:text-3xl">Need help with your Armenia visa?</h2>
            <p className="relative mt-3 max-w-xl text-muted">Tell us your passport, country of residence and travel dates.</p>
            <div className="relative mt-6 flex flex-wrap gap-3">
              <Link prefetch={false} href="/contact#consultation" className={btnPrimary}>Free consultation</Link>
              <a href={WA} target="_blank" rel="noopener noreferrer" className={btnWhatsapp}><MessageCircle className="size-5" aria-hidden="true" /> WhatsApp +880 1631 312524</a>
              <a href="mailto:info@flyzan.com" className={btnOutline}>info@flyzan.com</a>
            </div>
          </section>

          <section aria-labelledby="related-title">
            <h2 id="related-title" className="font-heading text-xl font-semibold text-fg">Related pages</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED.map(([href, label]) => (
                <li key={href}><Link prefetch={false} href={href} className="flex h-full items-center justify-between gap-2 rounded-2xl border border-line bg-card p-4 text-sm font-medium text-fg transition-colors hover:border-primary hover:text-link">{label}<ArrowRight className="size-4 shrink-0" aria-hidden="true" /></Link></li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}