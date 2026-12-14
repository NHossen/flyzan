import { schengenTourist } from "./common";
import type { ApplicationCountry } from "./types";

export const hungary: ApplicationCountry = {
  slug: "hungary", name: "Hungary", code: "HU", region: "Europe",
  blurb: "Home to the Stipendium Hungaricum scholarship, with many English-taught degrees in Budapest, Debrecen, Szeged and Pécs.",
  whyStudy: [
    "Large number of English-taught Bachelor's, Master's and PhD programmes",
    "Stipendium Hungaricum is a state scholarship open to applicants from many partner countries",
    "Central European location with easy travel across the Schengen Area",
  ],
  study: {
    visaName: "National long-stay visa (type D) for study, followed by a residence permit",
    authority: "Hungarian Ministry of Foreign Affairs (consular service) and the Immigration and Asylum Office",
    applyVia: "The Hungarian embassy or consulate that handles your country, usually by appointment",
    intro: "Most international students enter Hungary on a long-stay visa for study and then convert it to a residence permit for study purposes after arrival. Stipendium Hungaricum students receive their admission through the scholarship programme; self-funded students apply directly to the university.",
    steps: [
      { title: "Choose a programme and apply for admission", text: "Apply directly to the Hungarian university, or through the Stipendium Hungaricum portal if you are applying for the scholarship. Keep the admission letter safe: it is the base document for your visa." },
      { title: "Prove how you will pay", text: "Prepare evidence of tuition payment (or scholarship award) and living costs as listed by the consular service. Present funds in a clear, traceable way." },
      { title: "Arrange accommodation", text: "Ask the university for a dormitory confirmation or prepare a rental contract. The consulate usually wants to see where you will live in Hungary." },
      { title: "Book a visa appointment", text: "Book through the system used by the Hungarian mission for your country and complete the long-stay visa form. Give biometrics when required." },
      { title: "Attend and submit", text: "Submit the original documents, certified copies and translations the consulate lists. Be ready to explain your study plan honestly." },
      { title: "Apply for the residence permit after arrival", text: "Within the deadline stated on your visa, apply for the residence permit for study purposes with the immigration authority and keep your insurance active." },
    ],
    documents: [
      "Admission letter from the Hungarian institution (or Stipendium Hungaricum award letter)",
      "Evidence of accommodation in Hungary",
      "Health insurance valid for the start of your stay",
      "Proof that tuition and living costs are covered",
      "Criminal record certificate where the consulate asks for one",
      "Certified translations of non-English or non-Hungarian documents",
    ],
    funds: "The consular service sets the proof-of-funds rules. Show tuition payment status and a clear source for living costs; do not rely on figures from agents.",
    language: "English-taught programmes normally ask for IELTS, TOEFL or an institution-approved alternative. Check the programme page for the exact requirement.",
    intakes: "Most programmes start in September, with some programmes offering a spring (February) start. Scholarship rounds usually open many months earlier.",
    work: "Students may work part-time within limits set by Hungarian law. Check the Immigration and Asylum Office for the current conditions.",
    watchOuts: [
      "Applying for the visa before you hold the final admission letter",
      "Paying a third party for a 'guaranteed' Stipendium Hungaricum place: selection is made by the programme only",
      "Missing the deadline to apply for the residence permit after arrival",
      "Bank statements that do not explain where the funds came from",
    ],
    links: [
      { label: "Hungary – Consular service (visa information)", url: "https://konzuliszolgalat.kormany.hu/" },
      { label: "Study in Hungary", url: "https://studyinhungary.hu/" },
      { label: "Hungarian Immigration and Asylum Office", url: "https://www.oif.gov.hu/" },
    ],
  },
  scholarships: [
    { name: "Stipendium Hungaricum", level: "Bachelor's, Master's, PhD", provider: "Government of Hungary, run by Tempus Public Foundation", covers: "Typically tuition support, a monthly stipend, accommodation support and health coverage. Terms change by call.", note: "Open to applicants from partner countries, with a national nomination step in some countries.", url: "https://stipendiumhungaricum.hu/" },
    { name: "University scholarships and tuition waivers", level: "Bachelor's, Master's", provider: "Hungarian universities", covers: "Partial tuition reductions based on merit. Amounts differ by university and year.", url: "https://studyinhungary.hu/" },
    { name: "Erasmus+ for exchange periods", level: "Exchange students", provider: "European Union", covers: "Mobility grants for students already enrolled at a partner institution.", url: "https://erasmus-plus.ec.europa.eu/" },
  ],
  tourist: schengenTourist({
    country: "Hungary",
    authority: "Hungarian Ministry of Foreign Affairs (consular service)",
    extraDocs: ["Invitation or host details if you are visiting family or friends in Hungary"],
    links: [
      { label: "Hungary – Consular service", url: "https://konzuliszolgalat.kormany.hu/" },
      { label: "Schengen visa information (EU)", url: "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en" },
    ],
  }),
};

export const netherlands: ApplicationCountry = {
  slug: "netherlands", name: "Netherlands", code: "NL", region: "Europe",
  blurb: "A leading destination for English-taught Master's degrees, with a university-led visa process for most students.",
  whyStudy: [
    "Very large choice of English-taught Bachelor's and Master's programmes",
    "Universities act as the sponsor and usually file the residence permit for you",
    "Holland Scholarship and university excellence awards for non-EEA students",
  ],
  study: {
    visaName: "Provisional residence permit (MVV) and residence permit for study",
    authority: "Immigration and Naturalisation Service (IND)",
    applyVia: "Your Dutch university, as recognised sponsor, files with the IND. You then collect the MVV sticker at the Dutch mission if you need one",
    intro: "For most non-EU students the university applies to the IND for you. After approval you collect an entry visa (MVV) if your nationality requires one and then register for a residence permit card after arrival.",
    steps: [
      { title: "Apply and get admitted", text: "Apply through Studielink or the university portal and accept your offer. Only recognised sponsors can start the permit process." },
      { title: "Pay the required amounts", text: "The university will tell you what to pay (tuition deposit and the funds proof it requires). Pay only to the account named by the university." },
      { title: "Send the documents the university requests", text: "Upload a passport copy, signed forms and any health screening result requested. Check the IND list for your nationality." },
      { title: "Wait for the IND decision", text: "The university tracks the case and informs you. Avoid booking non-refundable travel until the approval letter arrives." },
      { title: "Collect the MVV", text: "If you need an MVV, collect it at the Dutch embassy or consulate that handles your country, with the IND approval letter and your passport." },
      { title: "Register after arrival", text: "Collect your residence permit card from the IND, register at the municipality and arrange Dutch health insurance if required." },
    ],
    documents: [
      "IND approval letter (entry visa and residence permit decision)",
      "Signed antecedents or declaration forms where the IND requires them",
      "Proof of sufficient means as set by the IND for the year",
      "Tuberculosis screening result for nationalities where it applies",
      "Accommodation details for the first months",
    ],
    funds: "The IND publishes a yearly monthly-means amount. Your university will tell you how to demonstrate it. Always check the IND page rather than a blog.",
    language: "English-taught programmes ask for IELTS, TOEFL or an accepted alternative. Requirements are set by each programme.",
    intakes: "Most programmes start in September, with some starting in February. Dutch deadlines for non-EEA applicants are often several months earlier than for EU students.",
    work: "International students may work part-time within IND limits. Check the current conditions before accepting a job.",
    watchOuts: [
      "Applying to a programme at an institution that is not a recognised sponsor",
      "Paying deposits to unofficial accounts or intermediaries",
      "Ignoring housing: in popular cities it can take months to find a room",
      "Travelling before the IND approval and MVV are in place",
    ],
    links: [
      { label: "IND – Study in the Netherlands", url: "https://ind.nl/en" },
      { label: "Study in NL", url: "https://www.studyinnl.org/" },
      { label: "Netherlands Worldwide (visa information)", url: "https://www.netherlandsworldwide.nl/" },
    ],
  },
  scholarships: [
    { name: "Holland Scholarship", level: "Bachelor's, Master's", provider: "Dutch Ministry of Education and participating Dutch institutions", covers: "A one-time contribution towards study costs for students from outside the EEA.", note: "Apply through the institution you are admitted to, not through a central portal.", url: "https://www.studyinnl.org/finances/holland-scholarship" },
    { name: "University excellence scholarships", level: "Master's (mostly)", provider: "Dutch universities such as Utrecht, Leiden, Groningen and Twente", covers: "Partial or full tuition support for top-ranked applicants. Rules vary by university.", url: "https://www.studyinnl.org/finances" },
    { name: "Erasmus Mundus Joint Masters", level: "Master's", provider: "European Commission with consortia of universities", covers: "Tuition, travel and living support at participating institutions.", url: "https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters" },
  ],
  tourist: schengenTourist({
    country: "the Netherlands",
    authority: "Netherlands Ministry of Foreign Affairs (Netherlands Worldwide)",
    extraDocs: ["Proof of means for your stay as listed by the Netherlands mission"],
    links: [
      { label: "Netherlands Worldwide – Short-stay visa", url: "https://www.netherlandsworldwide.nl/" },
      { label: "Schengen visa information (EU)", url: "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en" },
    ],
  }),
};

export const germany: ApplicationCountry = {
  slug: "germany", name: "Germany", code: "DE", region: "Europe",
  blurb: "Known for low or no tuition at many public universities, strong engineering programmes and DAAD funding.",
  whyStudy: [
    "Many public universities charge little or no tuition, though some states charge non-EU fees",
    "Strong engineering, computer science and natural science programmes",
    "DAAD and foundation scholarships for Master's and doctoral students",
  ],
  study: {
    visaName: "National visa (type D) for study or for study applicants",
    authority: "German Federal Foreign Office and the local Foreigners' Office (Ausländerbehörde)",
    applyVia: "The German embassy or consulate that handles your country, by appointment",
    intro: "Germany issues a national long-stay visa for admitted students and a separate study-applicant visa if you are still waiting for admission. After arrival you convert it to a residence permit at the local Foreigners' Office.",
    steps: [
      { title: "Check eligibility and recognition", text: "Confirm that your qualification gives access to the programme. Use the Anabin database and the university's international office for guidance." },
      { title: "Apply for admission", text: "Apply through uni-assist or directly to the university, depending on the programme and deadline." },
      { title: "Open a blocked account or arrange a funds proof", text: "Most applicants prove living costs with a blocked account (Sperrkonto) or another accepted form of financing, as listed by the embassy." },
      { title: "Book the embassy appointment", text: "Book as soon as you receive admission. Appointments can fill up several weeks ahead." },
      { title: "Submit your visa file", text: "Take originals, copies and translations. Be ready to explain your study plan and why you chose Germany." },
      { title: "Register and convert on arrival", text: "Register your address, enrol at the university and apply for the residence permit before your entry visa expires." },
    ],
    documents: [
      "Admission letter or proof of application to a German university",
      "Blocked account confirmation or other accepted proof of financing",
      "Public or private health insurance confirmation",
      "Motivation letter and CV in the format the embassy requests",
      "Academic certificates, with certified translations where required",
      "Language certificate (German or English) as set by the programme",
    ],
    funds: "The embassy publishes the yearly amount for proof of financing. Use only the figure on the official site for the year you apply.",
    language: "English-taught programmes ask for IELTS or TOEFL. German-taught programmes ask for a German certificate such as TestDaF or DSH.",
    intakes: "Winter semester starts around October with earlier deadlines; summer semester starts around April. Deadlines vary by programme and by uni-assist.",
    work: "Students may work a limited number of days per year. Check current rules on the official portal.",
    watchOuts: [
      "Waiting until admission before booking an appointment when waits are long",
      "Submitting documents without the certified translations required",
      "Choosing private institutions without checking accreditation",
      "Proof of funds that do not match the official amount for the year",
    ],
    links: [
      { label: "Make it in Germany – Study", url: "https://www.make-it-in-germany.com/" },
      { label: "Federal Foreign Office – Visa", url: "https://www.auswaertiges-amt.de/en/visa-service" },
      { label: "Study in Germany (DAAD)", url: "https://www.study-in-germany.de/" },
    ],
  },
  scholarships: [
    { name: "DAAD scholarships", level: "Master's, PhD, research stays", provider: "German Academic Exchange Service (DAAD)", covers: "Monthly stipend, travel allowance and insurance contribution in many programmes. Each call has its own terms.", note: "Use the DAAD scholarship database to filter by your country and level.", url: "https://www.daad.de/en/study-and-research-in-germany/scholarships/" },
    { name: "Political foundation scholarships", level: "Master's, PhD", provider: "Foundations such as Konrad Adenauer, Friedrich Ebert and Heinrich Böll", covers: "Monthly support for students with strong academic and social profiles. Eligibility is stated by each foundation.", url: "https://www.daad.de/en/study-and-research-in-germany/scholarships/" },
    { name: "University and Erasmus Mundus scholarships", level: "Master's", provider: "German universities and EU consortia", covers: "Tuition or living support at selected programmes.", url: "https://erasmus-plus.ec.europa.eu/" },
  ],
  tourist: schengenTourist({
    country: "Germany",
    authority: "German Federal Foreign Office",
    extraDocs: ["Formal invitation (Verpflichtungserklärung) if a host in Germany guarantees your costs"],
    links: [
      { label: "German Federal Foreign Office – Visa service", url: "https://www.auswaertiges-amt.de/en/visa-service" },
      { label: "Schengen visa information (EU)", url: "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en" },
    ],
  }),
};

export const france: ApplicationCountry = {
  slug: "france", name: "France", code: "FR", region: "Europe",
  blurb: "Offers low public-university fees, a central application process through Campus France and the Eiffel scholarship.",
  whyStudy: [
    "Public universities charge regulated fees; business and engineering schools price their own",
    "Campus France manages the pre-consular application in many countries",
    "Eiffel Excellence and regional scholarships for strong profiles",
  ],
  study: {
    visaName: "Long-stay student visa valid as a residence permit (VLS-TS étudiant)",
    authority: "French Ministry of Europe and Foreign Affairs and France-Visas",
    applyVia: "Campus France procedure in your country (where applicable), then the France-Visas portal and the visa application centre",
    intro: "Students from many countries must complete a Campus France interview or file before the visa. The student visa then works as a residence permit once you validate it online after arrival.",
    steps: [
      { title: "Open a Campus France file", text: "Create your account on the Campus France platform for your country and complete your academic profile." },
      { title: "Apply to institutions", text: "Apply to universities through the platform or directly to schools. Keep every acceptance letter." },
      { title: "Attend the Campus France interview", text: "Where required, explain your study plan and career goals clearly. The interview result supports your visa file." },
      { title: "Complete the France-Visas application", text: "Fill in the online form, pay the fee shown on the portal and book your appointment at the visa application centre." },
      { title: "Submit your documents", text: "Provide the documents listed on France-Visas, including funds proof and accommodation details." },
      { title: "Validate your visa after arrival", text: "Validate the VLS-TS online within the deadline on the official website to turn it into a residence permit." },
    ],
    documents: [
      "Campus France approval or institution acceptance letter",
      "Proof of means as required by the French authorities for the year",
      "Accommodation proof or reservation (student residence or lease)",
      "Health insurance confirmation where requested",
      "Academic certificates and motivation letter",
    ],
    funds: "France publishes a monthly means amount for student visa applicants. Use only the amount shown on France-Visas for your application year.",
    language: "French-taught programmes ask for DELF/DALF or TCF. English-taught programmes ask for IELTS or TOEFL.",
    intakes: "Most programmes start in September. Applications often open early in the year, and deadlines for selective programmes are earlier.",
    work: "Student visa holders may work part-time within limits. Confirm the current limit on the official site.",
    watchOuts: [
      "Missing the Campus France deadline for your country",
      "Not validating the VLS-TS online within the deadline after arrival",
      "Housing proof that is a plain email instead of an official confirmation",
      "Choosing schools without checking recognition of their diplomas",
    ],
    links: [
      { label: "Campus France", url: "https://www.campusfrance.org/en" },
      { label: "France-Visas", url: "https://france-visas.gouv.fr/en/" },
      { label: "Study in France", url: "https://www.campusfrance.org/en/study-in-france" },
    ],
  },
  scholarships: [
    { name: "Eiffel Excellence Scholarship", level: "Master's, PhD", provider: "French Ministry for Europe and Foreign Affairs, managed by Campus France", covers: "Monthly allowance and support for travel and insurance. Institutions nominate applicants.", note: "You cannot apply directly: a French institution must submit your candidacy.", url: "https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence" },
    { name: "French government scholarships (BGF)", level: "Various", provider: "French embassies", covers: "Support varies by country programme. Check with the French embassy in your country.", url: "https://www.campusfrance.org/en/scholarships" },
    { name: "Erasmus Mundus and regional awards", level: "Master's", provider: "EU and regions", covers: "Tuition or living support for selected programmes.", url: "https://erasmus-plus.ec.europa.eu/" },
  ],
  tourist: schengenTourist({
    country: "France",
    authority: "French Ministry for Europe and Foreign Affairs (France-Visas)",
    extraDocs: ["France-Visas application confirmation with your signed form"],
    links: [
      { label: "France-Visas – Short stay", url: "https://france-visas.gouv.fr/en/" },
      { label: "Schengen visa information (EU)", url: "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en" },
    ],
  }),
};
