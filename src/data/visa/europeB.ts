import { schengenTourist } from "./common";
import type { ApplicationCountry } from "./types";

const SCHENGEN_EU = { label: "Schengen visa information (EU)", url: "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en" };
const ERASMUS_MUNDUS = "https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters";

export const finland: ApplicationCountry = {
  slug: "finland", name: "Finland", code: "FI", region: "Europe",
  blurb: "High-quality English-taught degrees, tuition fees for non-EU students and university scholarships to offset them.",
  whyStudy: [
    "Well-known education system with many English-taught Bachelor's and Master's programmes",
    "Universities offer tuition-fee scholarships for strong applicants",
    "Residence permit for studies is applied for online through Enter Finland",
  ],
  study: {
    visaName: "Residence permit for studies",
    authority: "Finnish Immigration Service (Migri)",
    applyVia: "Online through the Enter Finland service, then identity verification at a Finnish mission or service point",
    intro: "Students from outside the EU/EEA need a residence permit for studies. You apply online after you receive a study place, then visit the mission to verify your identity and give biometrics.",
    steps: [
      { title: "Apply and accept the study place", text: "Apply through Studyinfo.fi. When you receive an offer, accept it by the deadline and keep the written confirmation." },
      { title: "Prepare your funds proof", text: "Migri sets the monthly means requirement. Prepare bank statements or a scholarship letter that match it for the whole permit period." },
      { title: "Apply on Enter Finland", text: "Fill in the online application, attach documents and pay the processing fee shown on Migri's page." },
      { title: "Verify identity and give biometrics", text: "Book an appointment at the Finnish mission or authorised service point. Bring your original passport and the receipt." },
      { title: "Wait for the decision", text: "Track the status on Enter Finland. Do not travel on the strength of the application alone." },
      { title: "Collect the residence permit card", text: "After arrival, register your residence and keep your insurance active." },
    ],
    documents: [
      "Study place confirmation from the Finnish institution",
      "Proof of sufficient funds for the permit period",
      "Health insurance covering the permit period where required",
      "Copy of your passport and recent photograph",
      "Proof of tuition-fee payment or scholarship, if your programme charges fees",
    ],
    funds: "Migri publishes the monthly means requirement. Use the current figure on the official site and show funds that are clearly available to you.",
    language: "English-taught programmes need IELTS, TOEFL or accepted alternatives. Finnish and Swedish programmes ask for matching language evidence.",
    intakes: "Most programmes start in autumn (August to September), with a few in January. Application periods are fixed and short.",
    work: "Students may work part-time with limits during terms. Confirm the current rule with Migri.",
    watchOuts: [
      "Missing the short application window on Studyinfo.fi",
      "Applying for the permit before tuition payment is confirmed where the university asks for it",
      "Funds that do not cover the whole permit period",
      "Skipping the identity verification appointment after applying online",
    ],
    links: [
      { label: "Migri – Studying in Finland", url: "https://migri.fi/en/studying" },
      { label: "Study in Finland", url: "https://www.studyinfinland.fi/" },
      { label: "Studyinfo.fi", url: "https://studyinfo.fi/" },
    ],
  },
  scholarships: [
    { name: "University tuition-fee scholarships", level: "Bachelor's, Master's", provider: "Finnish universities such as Helsinki, Aalto, Tampere and Turku", covers: "Partial or full tuition waivers for top-ranked non-EU students. Terms vary by university.", note: "Apply within the programme application; there is no separate portal.", url: "https://www.studyinfinland.fi/scholarships" },
    { name: "Erasmus Mundus Joint Masters", level: "Master's", provider: "European Commission with university consortia", covers: "Tuition, travel and living support at participating programmes.", url: ERASMUS_MUNDUS },
    { name: "Finnish Government Scholarship Pool", level: "Doctoral and research exchange", provider: "Finnish National Agency for Education", covers: "Short research visits for doctoral students from selected countries.", url: "https://www.studyinfinland.fi/scholarships" },
  ],
  tourist: schengenTourist({
    country: "Finland",
    authority: "Finnish Ministry for Foreign Affairs",
    extraDocs: ["Online application confirmation on the Finnish visa portal"],
    links: [
      { label: "Finland – Visa information", url: "https://finlandabroad.fi/web/en" },
      SCHENGEN_EU,
    ],
  }),
};

export const sweden: ApplicationCountry = {
  slug: "sweden", name: "Sweden", code: "SE", region: "Europe",
  blurb: "Innovation-focused universities, tuition fees for non-EU students and scholarships from the Swedish Institute.",
  whyStudy: [
    "Strong research culture and a wide range of English-taught Master's programmes",
    "Swedish Institute and university scholarships for non-EU students",
    "Residence permit for studies is applied for online with Migrationsverket",
  ],
  study: {
    visaName: "Residence permit for studies",
    authority: "Swedish Migration Agency (Migrationsverket)",
    applyVia: "Online through the Migration Agency's e-service, then a visit to a Swedish embassy for biometrics",
    intro: "Students from outside the EU/EEA need a residence permit for studies. You apply online after you accept a place and pay the first tuition instalment (where the university requires it).",
    steps: [
      { title: "Apply on Universityadmissions.se", text: "Most programmes use a central application service. Upload your documents and complete the application on time." },
      { title: "Accept the offer and pay the first instalment", text: "Follow the university's instructions. Keep the payment receipt: it is needed for the permit application." },
      { title: "Prepare funds and insurance proof", text: "Check the official means requirement for the year and the insurance rules for your permit length." },
      { title: "Apply for the permit online", text: "Complete the e-form, upload documents and pay the fee. Book a biometrics visit." },
      { title: "Visit the embassy", text: "Give fingerprints and photo and show your original passport." },
      { title: "Receive your decision", text: "Collect your permit card on arrival. Registration with the Tax Agency follows for longer stays." },
    ],
    documents: [
      "Admission letter and proof that the first tuition instalment is paid",
      "Proof of means for living costs as set by the Migration Agency",
      "Insurance confirmation where required for your permit period",
      "Passport with sufficient validity",
      "Previous study certificates",
    ],
    funds: "Migrationsverket publishes the monthly means requirement. Present funds that cover the permit period and use the figure on the official page for your year.",
    language: "English-taught programmes require IELTS, TOEFL or an accepted alternative. Check your programme page for the exact level.",
    intakes: "Most programmes start in August to September, with some in January. Applications open early and close in a fixed window.",
    work: "Students with a residence permit for studies may work. Check Migrationsverket for the current rules.",
    watchOuts: [
      "Applying for the permit without proof that tuition has been paid when required",
      "Late application near the start of term, when processing may take longer",
      "Insurance not covering the full permit period",
      "Bank evidence that does not clearly belong to you or your sponsor",
    ],
    links: [
      { label: "Migrationsverket – Studying in Sweden", url: "https://www.migrationsverket.se/en/" },
      { label: "Study in Sweden", url: "https://studyinsweden.se/" },
      { label: "Universityadmissions.se", url: "https://www.universityadmissions.se/" },
    ],
  },
  scholarships: [
    { name: "Swedish Institute Scholarships for Global Professionals (SISGP)", level: "Master's", provider: "Swedish Institute", covers: "Tuition, living allowance, travel grant and insurance for selected programmes. Check your country's eligibility.", url: "https://si.se/en/apply/scholarships/" },
    { name: "University scholarships", level: "Master's", provider: "Swedish universities such as Lund, KTH, Uppsala and Chalmers", covers: "Tuition waivers or partial awards for strong applicants. Terms vary.", url: "https://studyinsweden.se/scholarships/" },
    { name: "Erasmus Mundus Joint Masters", level: "Master's", provider: "European Commission", covers: "Tuition, travel and living support at participating programmes.", url: ERASMUS_MUNDUS },
  ],
  tourist: schengenTourist({
    country: "Sweden",
    authority: "Swedish Ministry for Foreign Affairs",
    links: [
      { label: "Sweden Abroad – Visit visa", url: "https://www.swedenabroad.se/en/" },
      SCHENGEN_EU,
    ],
  }),
};

export const denmark: ApplicationCountry = {
  slug: "denmark", name: "Denmark", code: "DK", region: "Europe",
  blurb: "Project-based learning, English-taught programmes and tuition fees for non-EU students, with university scholarships.",
  whyStudy: [
    "English-taught programmes with group-based, practical teaching",
    "Danish universities offer scholarship programmes for strong non-EU students",
    "Applications go through the Danish immigration portal",
  ],
  study: {
    visaName: "Residence permit as a student",
    authority: "Danish Agency for International Recruitment and Integration (SIRI) and the Danish Immigration Service",
    applyVia: "Online through the Danish immigration application portal, with biometrics at an international recruitment centre or embassy",
    intro: "Non-EU/EEA students need a residence permit as a student. The university confirms your admission and you apply online with proof of your tuition payment where it applies.",
    steps: [
      { title: "Apply and receive admission", text: "Apply through optagelse.dk or the university's own portal. Keep the admission letter." },
      { title: "Pay tuition where required", text: "Non-EU students typically pay tuition. The university will give instructions and a receipt." },
      { title: "Prepare funds proof", text: "Prepare evidence of means in line with the immigration authority's current requirement." },
      { title: "Submit the online application", text: "Complete the application, upload documents and pay the fee shown on the portal." },
      { title: "Give biometrics", text: "Book and attend the biometrics appointment with your passport." },
      { title: "Receive your decision and travel", text: "On approval, collect the residence permit card after arrival and register your address." },
    ],
    documents: [
      "Admission letter from the Danish institution",
      "Proof of tuition payment where the programme requires it",
      "Proof of means for living costs, as listed by the authority",
      "Passport copy and photograph",
      "Academic certificates",
    ],
    funds: "The immigration authority publishes a yearly financial requirement. Use the official figure and show clear evidence of available funds.",
    language: "English-taught programmes require IELTS, TOEFL or accepted alternatives. Danish-taught programmes require a Danish language level.",
    intakes: "Most programmes start in September with some in February. Applications generally close in spring for non-EU applicants.",
    work: "Students may work part-time within limits during study. Check the current rule with SIRI.",
    watchOuts: [
      "Missing the application deadline for non-EU applicants",
      "Not paying tuition before applying for the permit",
      "Funds that cannot be traced to a clear source",
      "Starting travel before the decision is issued",
    ],
    links: [
      { label: "Danish immigration – Study", url: "https://www.nyidanmark.dk/en-GB" },
      { label: "Study in Denmark", url: "https://studyindenmark.dk/" },
    ],
  },
  scholarships: [
    { name: "University scholarship programmes", level: "Master's, PhD", provider: "Danish universities such as Copenhagen, Aarhus, DTU and Aalborg", covers: "Tuition reductions or living support for strong non-EU applicants. Terms vary.", url: "https://studyindenmark.dk/study-options/tuition-fees-scholarships" },
    { name: "Erasmus Mundus Joint Masters", level: "Master's", provider: "European Commission", covers: "Tuition, travel and living support at participating programmes.", url: ERASMUS_MUNDUS },
  ],
  tourist: schengenTourist({
    country: "Denmark",
    authority: "Danish Ministry of Foreign Affairs",
    links: [
      { label: "Danish immigration – Visit visa", url: "https://www.nyidanmark.dk/en-GB" },
      SCHENGEN_EU,
    ],
  }),
};

export const poland: ApplicationCountry = {
  slug: "poland", name: "Poland", code: "PL", region: "Europe",
  blurb: "Affordable tuition, many English-taught programmes and NAWA-funded scholarships for international students.",
  whyStudy: [
    "Lower tuition than many Western European countries",
    "Large selection of English-taught Bachelor's and Master's programmes",
    "NAWA and university scholarships for international students",
  ],
  study: {
    visaName: "National visa (type D) for study, followed by a temporary residence permit",
    authority: "Polish Ministry of Foreign Affairs and the voivodeship office",
    applyVia: "The Polish embassy or consulate that handles your country, often through an e-Konsulat appointment",
    intro: "International students enter on a national visa and then apply for a temporary residence permit at the local voivodeship office. The university can guide you on timing.",
    steps: [
      { title: "Apply for admission", text: "Apply through the university's online system or IRK portal. Keep your admission letter." },
      { title: "Prepare funds and housing proof", text: "Prepare evidence of tuition payment, living costs and an address in Poland." },
      { title: "Register on e-Konsulat", text: "Fill in the national visa form and book an appointment where the mission uses this system." },
      { title: "Attend and submit", text: "Take original documents, translations and photos to the appointment." },
      { title: "Travel and register", text: "On arrival, register your address and enrol at the university." },
      { title: "Apply for the residence permit", text: "Apply at the voivodeship office before your visa expires and keep your insurance active." },
    ],
    documents: [
      "Admission or enrolment confirmation from the Polish institution",
      "Evidence of accommodation in Poland",
      "Health insurance valid for your stay",
      "Proof of means for living costs as set by the consulate",
      "Sworn translations where documents are not in Polish or English",
    ],
    funds: "The consulate sets the proof-of-funds rules. Use only the official guidance for your application year.",
    language: "English-taught programmes require IELTS, TOEFL or an institution-approved alternative. Polish-taught programmes require Polish language proof.",
    intakes: "Most programmes start in October (winter semester), with some in February. Deadlines for international applicants vary.",
    work: "Students may work part-time under Polish law. Check the voivodeship office for current conditions.",
    watchOuts: [
      "Applying for the residence permit too late and risking your legal stay",
      "Using unaccredited private colleges for the visa",
      "Missing sworn translations of key documents",
      "Choosing a city without a housing plan",
    ],
    links: [
      { label: "Study in Poland", url: "https://study.gov.pl/" },
      { label: "Poland – Ministry of Foreign Affairs (visas)", url: "https://www.gov.pl/web/diplomacy" },
      { label: "NAWA", url: "https://nawa.gov.pl/en" },
    ],
  },
  scholarships: [
    { name: "NAWA scholarship programmes", level: "Master's, PhD, research", provider: "Polish National Agency for Academic Exchange (NAWA)", covers: "Support varies by programme and country eligibility. Check the NAWA site for the open calls.", url: "https://nawa.gov.pl/en" },
    { name: "University scholarships and tuition waivers", level: "Bachelor's, Master's", provider: "Polish universities", covers: "Partial tuition waivers for merit. Terms vary by university.", url: "https://study.gov.pl/scholarships" },
    { name: "Erasmus+ and Erasmus Mundus", level: "Exchange, Master's", provider: "European Commission", covers: "Mobility grants and joint-degree support.", url: ERASMUS_MUNDUS },
  ],
  tourist: schengenTourist({
    country: "Poland",
    authority: "Polish Ministry of Foreign Affairs",
    links: [
      { label: "Poland – Visa information", url: "https://www.gov.pl/web/diplomacy" },
      SCHENGEN_EU,
    ],
  }),
};

export const lithuania: ApplicationCountry = {
  slug: "lithuania", name: "Lithuania", code: "LT", region: "Europe",
  blurb: "Growing English-taught options, lower living costs and state scholarships for international students.",
  whyStudy: [
    "Many English-taught Bachelor's and Master's programmes at modern universities",
    "Lower living costs than many Western European countries",
    "State scholarships and Erasmus+ opportunities",
  ],
  study: {
    visaName: "National visa (type D) for study, then a temporary residence permit",
    authority: "Lithuanian Ministry of Foreign Affairs and the Migration Department",
    applyVia: "Online through the Migris system and the Lithuanian mission that handles your country",
    intro: "Students receive a national visa to enter and then a temporary residence permit. Your university supports the process and can issue the required confirmations.",
    steps: [
      { title: "Apply and get admitted", text: "Apply through the university or the national admissions system and keep your offer." },
      { title: "Pay required tuition", text: "Follow the university's instructions for the tuition instalment and keep the receipt." },
      { title: "Start the Migris application", text: "Create the account, fill in the online application and upload documents." },
      { title: "Book your mission appointment", text: "Attend the Lithuanian mission with originals, photos and the application summary." },
      { title: "Receive the visa and travel", text: "Enter Lithuania before the visa expires and register your address." },
      { title: "Apply for the temporary residence permit", text: "Do this at the Migration Department within the deadline stated on your visa." },
    ],
    documents: [
      "Admission letter and tuition payment receipt",
      "Proof of accommodation in Lithuania",
      "Health insurance valid in Lithuania",
      "Proof of means for living costs as set by the authority",
      "Police certificate where requested",
    ],
    funds: "The Migration Department sets the requirement. Use the current official figure and prepare clear evidence of funds.",
    language: "English-taught programmes require IELTS, TOEFL or accepted alternatives. Lithuanian-taught programmes require language proof.",
    intakes: "Most programmes start in September, with some in February. International application windows vary by university.",
    work: "Students may work part-time within limits set by law. Check the Migration Department for current rules.",
    watchOuts: [
      "Applying to a programme that is not registered for international students",
      "Leaving the residence permit application until the visa is nearly expired",
      "Documents without the apostille or translation the authority requires",
      "Relying on an agent for 'guaranteed' admission or visa",
    ],
    links: [
      { label: "Study in Lithuania", url: "https://studyinlithuania.lt/" },
      { label: "Migration Department of Lithuania", url: "https://migracija.gov.lt/en" },
    ],
  },
  scholarships: [
    { name: "Lithuanian state scholarships for international students", level: "Bachelor's, Master's, PhD", provider: "Government of Lithuania", covers: "Support varies by call and country. Check the Study in Lithuania portal.", url: "https://studyinlithuania.lt/" },
    { name: "University scholarships", level: "Bachelor's, Master's", provider: "Lithuanian universities", covers: "Partial tuition waivers for merit.", url: "https://studyinlithuania.lt/" },
    { name: "Erasmus+ mobility grants", level: "Exchange", provider: "European Commission", covers: "Mobility grants for students enrolled at partner institutions.", url: "https://erasmus-plus.ec.europa.eu/" },
  ],
  tourist: schengenTourist({
    country: "Lithuania",
    authority: "Lithuanian Ministry of Foreign Affairs",
    links: [
      { label: "Lithuania – Visa information", url: "https://urm.lt/default/en/" },
      SCHENGEN_EU,
    ],
  }),
};

export const italy: ApplicationCountry = {
  slug: "italy", name: "Italy", code: "IT", region: "Europe",
  blurb: "Income-based tuition at public universities, regional scholarships and a central pre-enrolment portal (Universitaly).",
  whyStudy: [
    "Public university fees are linked to family income in many cases",
    "Regional bodies offer scholarships and housing support",
    "Universitaly pre-enrolment guides non-EU applicants to the visa",
  ],
  study: {
    visaName: "National long-stay student visa (type D)",
    authority: "Italian Ministry of Foreign Affairs and International Cooperation",
    applyVia: "The Italian embassy, consulate or visa application centre that handles your country",
    intro: "Non-EU students first pre-enrol through Universitaly, then apply for the student visa. After arrival you apply for a residence permit (permesso di soggiorno) within days.",
    steps: [
      { title: "Pre-enrol on Universitaly", text: "Create your Universitaly account and submit your pre-enrolment for the course. The platform issues the confirmation the embassy needs." },
      { title: "Get your qualifications assessed", text: "Request a declaration of value (or CIMEA statement) where the university or embassy asks for it." },
      { title: "Prepare funds and housing proof", text: "Prepare means of support and accommodation information as listed by the mission." },
      { title: "Book a visa appointment", text: "Use the Italian visa portal and the mission's booking system for your country." },
      { title: "Submit your documents", text: "Take originals, translations and legalised copies where required." },
      { title: "Apply for the residence permit", text: "After arrival, apply for the permit within the legal number of days using the postal kit and attend the police appointment." },
    ],
    documents: [
      "Universitaly pre-enrolment confirmation and admission letter",
      "Declaration of value or equivalent qualification statement",
      "Proof of means and accommodation in Italy",
      "Health insurance valid in Italy for the visa period",
      "Legalised and translated academic documents",
    ],
    funds: "The Italian authorities set an annual minimum means requirement. Use the official figure and show regular, traceable income or savings.",
    language: "English-taught programmes require IELTS, TOEFL or accepted alternatives. Italian-taught programmes require an Italian language certificate such as CELI or CILS.",
    intakes: "Most programmes start in September to October. Pre-enrolment windows are fixed by the Ministry each year.",
    work: "Students may work a limited number of hours per week. Check the Ministry of the Interior for the current rule.",
    watchOuts: [
      "Missing the Universitaly pre-enrolment window",
      "Not requesting the declaration of value in time",
      "Delaying the residence permit application after arrival",
      "Documents missing legalisation or sworn translation",
    ],
    links: [
      { label: "Universitaly", url: "https://www.universitaly.it/" },
      { label: "Vistoperitalia (Ministry of Foreign Affairs)", url: "https://vistoperitalia.esteri.it/" },
      { label: "Study in Italy", url: "https://studyinitaly.esteri.it/" },
    ],
  },
  scholarships: [
    { name: "Regional DSU scholarships", level: "Bachelor's, Master's, PhD", provider: "Regional diritto allo studio bodies (e.g., DiSCo, ER.GO, ADISU)", covers: "Tuition exemption, meal and housing support and a stipend, based on merit and income criteria.", url: "https://studyinitaly.esteri.it/" },
    { name: "Italian Government (MAECI) scholarships", level: "Various", provider: "Italian Ministry of Foreign Affairs", covers: "Support for selected nationalities and levels. Check yearly eligibility.", url: "https://studyinitaly.esteri.it/" },
    { name: "University merit scholarships", level: "Bachelor's, Master's", provider: "Italian universities and polytechnics", covers: "Tuition waivers or grants for high-achieving applicants.", url: "https://studyinitaly.esteri.it/" },
  ],
  tourist: schengenTourist({
    country: "Italy",
    authority: "Italian Ministry of Foreign Affairs and International Cooperation",
    links: [
      { label: "Vistoperitalia – Visa for Italy", url: "https://vistoperitalia.esteri.it/" },
      SCHENGEN_EU,
    ],
  }),
};
