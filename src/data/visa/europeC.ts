import { schengenTourist } from "./common";
import type { ApplicationCountry } from "./types";

/**
 * Added in the SEO content expansion. Facts come from official pages (ministries of foreign affairs,
 * migration authorities, the EU Immigration Portal). No fees, fund amounts or processing promises are
 * printed unless the authority publishes a stable figure; pages tell readers to use the current official figure.
 */
const SCHENGEN_EU = { label: "Schengen visa information (EU)", url: "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en" };
const ERASMUS = "https://erasmus-plus.ec.europa.eu/";
const EU_PORTAL = (c: string) => `https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/student-${c}_en`;

export const czechRepublic: ApplicationCountry = {
  slug: "czech-republic", name: "Czech Republic", code: "CZ", region: "Europe",
  blurb: "Central European universities with Czech-taught and English-taught programmes and a clear long-term residence permit route for studies.",
  whyStudy: [
    "Accredited public and private universities in Prague, Brno and other cities",
    "Czech-taught programmes are an option for students who learn Czech first",
    "A defined legal route: long-term residence permit for study, collected after arrival",
  ],
  study: {
    visaName: "Long-term residence permit for the purpose of study (or long-term visa for shorter courses)",
    authority: "Czech Ministry of Foreign Affairs (missions) and the Ministry of the Interior",
    applyVia: "The Czech embassy or consulate that covers your country of residence, by appointment",
    intro: "For a programme longer than one year at an accredited university, you apply at a Czech mission for a long-term residence permit for study. If approved, the mission issues a visa so you can travel and collect the permit from the Ministry of the Interior after arrival. Courses of 3 to 12 months use the long-term visa instead.",
    steps: [
      { title: "Confirm the programme is accredited", text: "The study route only applies to accredited programmes. Non-accredited courses fall under a different long-term visa purpose with different rules." },
      { title: "Collect your admission documents", text: "Keep the university's admission confirmation and any enrolment or fee documents it issues." },
      { title: "Check your mission's page", text: "Each Czech mission publishes its own appointment method, document list and payment instructions. Use the page for the mission that covers your country." },
      { title: "Book the appointment and submit", text: "Attend with the application form, passport, photographs, fee and supporting documents. Incomplete files can be returned." },
      { title: "Wait for the decision", text: "The legal processing time for the study purpose is 60 days from a complete application, and the mission cannot speed up the Ministry's decision." },
      { title: "Travel and collect the permit", text: "After the visa is issued, travel, then collect the residence permit from the Ministry of the Interior and keep medical insurance active." },
    ],
    documents: [
      "Proof of admission to an accredited Czech study programme",
      "Proof of funds in the form the mission accepts (the Czech rule links funds to a multiple of the 'existential minimum')",
      "Proof of accommodation in the Czech Republic",
      "Czech-recognised medical or travel insurance as required for your permit type",
      "Criminal record certificate where the mission requests it",
    ],
    funds: "The Czech authority sets funds as a multiple of the existential minimum, and each mission lists how to prove it. Use the current figure on your mission's page, not a number from an agent or a forum.",
    language: "English-taught programmes need an accepted English certificate or the university's own test. Czech-taught programmes need Czech proficiency evidence, and many universities offer a preparatory year.",
    intakes: "Most programmes start in September or October, with some in February. Application deadlines are set by each university and are often early in the year.",
    work: "Rules for working during studies depend on your permit type. Check the Ministry of the Interior's information before accepting a job.",
    watchOuts: [
      "Choosing a course that is not accredited, which moves you to a different visa purpose",
      "Sending an incomplete file, which can be returned as inadmissible",
      "Using bank statements that do not follow the mission's funds format",
      "Leaving too little time because processing is up to 60 days after a complete submission",
    ],
    links: [
      { label: "Czech Ministry of Foreign Affairs – long-term residence for study", url: "https://mzv.gov.cz/jnp/en/information_for_aliens/long_stay_visa/study_long_term.html" },
      { label: "Czech Ministry of the Interior – visas and residence", url: "https://ipc.gov.cz/en/" },
    ],
  },
  scholarships: [
    { name: "Erasmus+ mobility and Erasmus Mundus joint Master's", level: "Exchange, Master's", provider: "European Commission", covers: "Grants for mobility or joint degrees. Terms vary by programme and call.", url: ERASMUS },
    { name: "University and faculty scholarships", level: "Bachelor's, Master's, PhD", provider: "Czech universities", covers: "Partial tuition support or merit awards. Each university publishes its own criteria.", url: ERASMUS },
  ],
  tourist: schengenTourist({
    country: "Czech Republic",
    authority: "Czech Ministry of Foreign Affairs",
    links: [{ label: "Czech Republic – visa information", url: "https://mzv.gov.cz/jnp/en/information_for_aliens/index.html" }, SCHENGEN_EU],
  }),
};

export const bulgaria: ApplicationCountry = {
  slug: "bulgaria", name: "Bulgaria", code: "BG", region: "Europe",
  blurb: "An EU country with state universities that admit non-EU students through the Ministry of Education and Science, and a type D student visa.",
  whyStudy: [
    "EU member with accredited state universities across several cities",
    "Admission of non-EU students runs through a central ministry certificate",
    "Non-EU students can usually work up to 20 hours a week during term under national rules",
  ],
  study: {
    visaName: "National long-stay visa (type D) for study, then a residence permit",
    authority: "Bulgarian Ministry of Foreign Affairs (visa) and Ministry of Interior Migration Directorate (residence permit)",
    applyVia: "The Bulgarian embassy or consulate in your country of permanent residence, or the mission accredited for it",
    intro: "After a university admits you, it sends your file to the Ministry of Education and Science, which issues a certificate of admission. That certificate supports your type D visa application at a Bulgarian mission. After arrival you apply for a residence permit at the Migration Directorate before the visa period ends.",
    steps: [
      { title: "Apply to the university", text: "Submit the admission application and documents. The university checks them and forwards the file for non-EU applicants." },
      { title: "Receive the admission certificate", text: "The Ministry of Education and Science issues the certificate used for the visa. Allow time for recognition checks on foreign diplomas." },
      { title: "Apply for the type D visa", text: "Apply only at a mission with competence for your country of residence, using the current MFA form and document list." },
      { title: "Travel once the visa is in your passport", text: "Do not travel on a certificate alone." },
      { title: "Register your address", text: "Register your address within the deadline after arrival, as the EU's Study in Europe guidance notes." },
      { title: "Apply for the residence permit", text: "Apply to the Migration Directorate before your visa expires and renew each year until the course ends." },
    ],
    documents: [
      "Certificate of acceptance for study issued by the Ministry of Education and Science",
      "Confirmation from the university of your enrolment or semester",
      "Valid health insurance for the whole stay",
      "Proof of accommodation and of funds as required by the authority",
      "Apostilled or legalised and translated academic documents",
    ],
    funds: "The Bulgarian authorities set what you must show. Use the current MFA and Migration Directorate guidance and prepare clear, traceable evidence.",
    language: "Many English-taught programmes exist, especially in medicine and business. Each university states the English test it accepts, and Bulgarian-taught tracks need language evidence or a preparatory year.",
    intakes: "Most programmes start in autumn. Dates and deadlines for non-EU applicants are set by each university.",
    work: "EU guidance states non-EU students can generally work up to 20 hours per week during the academic year without a separate work permit. Confirm the current rule with the Migration Directorate.",
    watchOuts: [
      "Applying for a short-stay (C) visa for a full-time degree, when type D is required",
      "Documents that were not apostilled or verified by the issuing country's authorities",
      "Missing the residence permit deadline after arrival",
      "Unrecognised qualifications that delay the admission certificate",
    ],
    links: [
      { label: "Bulgarian Ministry of Foreign Affairs", url: "https://www.mfa.bg/en/" },
      { label: "EU Immigration Portal – Student in Bulgaria", url: EU_PORTAL("bulgaria") },
    ],
  },
  scholarships: [
    { name: "Erasmus+ mobility grants", level: "Exchange", provider: "European Commission", covers: "Mobility grants for students enrolled at partner institutions.", url: ERASMUS },
    { name: "University merit awards", level: "Bachelor's, Master's", provider: "Bulgarian universities", covers: "Fee reductions at some institutions. Check each university's international office.", url: ERASMUS },
  ],
  tourist: schengenTourist({
    country: "Bulgaria",
    authority: "Bulgarian Ministry of Foreign Affairs",
    links: [{ label: "Bulgaria – visa information", url: "https://www.mfa.bg/en/" }, SCHENGEN_EU],
  }),
};

export const romania: ApplicationCountry = {
  slug: "romania", name: "Romania", code: "RO", region: "Europe",
  blurb: "A Letter of Acceptance from the Ministry of Education, a type D/SD study visa and a government scholarship competition for non-EU students.",
  whyStudy: [
    "A central Letter of Acceptance process run by the Ministry of Education",
    "Romanian Government scholarships are awarded through a Ministry of Foreign Affairs competition",
    "Universities offer English-taught medical, engineering and business programmes",
  ],
  study: {
    visaName: "Long-stay visa for studies (type D/SD), then a temporary residence permit",
    authority: "Romanian Ministry of Education and Research, Ministry of Foreign Affairs and the General Inspectorate for Immigration (IGI)",
    applyVia: "The Romanian embassy or consulate in your country of residence",
    intro: "You first apply to a Romanian university, which sends your file to the Ministry of Education to issue a Letter of Acceptance. You then apply for the long-stay study visa at a Romanian mission, and after arrival you obtain a temporary residence permit from IGI for stays over 90 days.",
    steps: [
      { title: "Apply and get a university offer", text: "Submit the application and academic documents directly to the university or through the scholarship competition." },
      { title: "Receive the Letter of Acceptance", text: "The Ministry of Education issues it after validating your file. Universities usually tell you when it is ready." },
      { title: "Pay the tuition the university requires", text: "Visa documents for students usually include proof of tuition payment. Follow the university's instructions." },
      { title: "Apply for the D/SD visa", text: "Apply promptly at the Romanian mission, because the Letter of Acceptance has a time limit for using it and the visa itself can take weeks." },
      { title: "Travel and enrol", text: "Arrive, enrol and keep your accommodation and insurance documents together." },
      { title: "Apply for the residence permit", text: "Apply to IGI for a temporary residence permit within the deadline that applies to your visa." },
    ],
    documents: [
      "Letter of Acceptance for studies from the Romanian Ministry of Education",
      "Proof of tuition payment as required by the visa rules",
      "Proof of accommodation, from the university or private",
      "Health insurance valid in Romania",
      "Legalised or apostilled study documents with translations",
    ],
    funds: "Visa documents for students include proof of means of subsistence. Use the current list on the Ministry of Foreign Affairs and IGI pages and do not rely on a figure from third parties.",
    language: "English-taught programmes need an accepted English test or the university's check. Romanian-taught programmes begin with a preparatory language year.",
    intakes: "Most programmes start in October. Universities and the Ministry publish Letter of Acceptance windows each year, so check the calendar early.",
    work: "Students may work in limited circumstances. Check IGI for the current rules before working.",
    watchOuts: [
      "Missing the Ministry's Letter of Acceptance window for the year",
      "Waiting too long after the Letter of Acceptance before applying for the visa",
      "Documents without the required legalisation and translation",
      "Assuming a short-stay (C) visa covers a full degree",
    ],
    links: [
      { label: "General Inspectorate for Immigration (IGI)", url: "https://igi.mai.gov.ro/en/" },
      { label: "Romanian Ministry of Foreign Affairs", url: "https://www.mae.ro/en" },
      { label: "EU Immigration Portal – Student in Romania", url: EU_PORTAL("romania") },
    ],
  },
  scholarships: [
    { name: "Romanian Government scholarships", level: "Bachelor's, Master's, PhD", provider: "Romanian Ministry of Foreign Affairs (with the Ministry of Education)", covers: "Awarded through a competition of files. Coverage and deadlines change every year.", note: "Awardees receive a Letter of Acceptance through the competition process.", url: "https://www.mae.ro/en" },
    { name: "Erasmus+ mobility grants", level: "Exchange", provider: "European Commission", covers: "Mobility grants for students at partner institutions.", url: ERASMUS },
  ],
  tourist: schengenTourist({
    country: "Romania",
    authority: "Romanian Ministry of Foreign Affairs",
    links: [{ label: "Romania – visa information", url: "https://www.mae.ro/en" }, SCHENGEN_EU],
  }),
};

export const latvia: ApplicationCountry = {
  slug: "latvia", name: "Latvia", code: "LV", region: "Europe",
  blurb: "A university invitation filed with the migration office, a residence permit for study and a type D visa, with a mission in the UAE that accepts GCC residents.",
  whyStudy: [
    "The university files an official invitation with the migration authority for you",
    "Students may work up to 20 hours per week during study under national rules",
    "Graduates can apply for a temporary permit to look for work or start a business",
  ],
  study: {
    visaName: "Residence permit for study and a national visa (type D) where needed",
    authority: "Office of Citizenship and Migration Affairs (PMLP) and the Latvian Ministry of Foreign Affairs",
    applyVia: "The Latvian embassy or visa application centre that handles your country. Some nationalities must obtain the residence permit decision before the visa.",
    intro: "The university first submits an invitation for you to PMLP. You then apply for a residence permit and, depending on your nationality, a type D visa. Rules differ by country, so always check the embassy page for the mission that covers your country of residence.",
    steps: [
      { title: "Sign the study contract", text: "Admission is confirmed with a study agreement and a university invitation filed with PMLP." },
      { title: "Find your Latvian mission", text: "Territorial competence matters. Latvia's embassy in the UAE accepts applications from citizens and residents of GCC countries and Pakistan, while others apply at the mission for their country." },
      { title: "Apply for the residence permit", text: "Submit the e-application with documents. For certain countries the permit decision must be positive before you can apply for the type D visa." },
      { title: "Apply for the type D visa", text: "Apply through the visa application centre where the embassy requires it and expect an interview for study purposes." },
      { title: "Travel and register", text: "Enter Latvia within the visa validity and register your residence permit card." },
      { title: "Renew each year", text: "The permit period follows your study agreement, and the card is renewed annually." },
    ],
    documents: [
      "University invitation filed with PMLP and the signed study agreement",
      "Proof of accommodation in Latvia",
      "Health insurance that meets the embassy's requirements",
      "Proof of means of subsistence and tuition payment where requested",
      "Criminal record certificate where required, apostilled or legalised",
    ],
    funds: "PMLP and the embassy set required evidence. Use the current embassy checklist and the state fee schedule rather than third-party numbers.",
    language: "English-taught programmes need an accepted English certificate or the university's test, while Latvian-taught programmes need Latvian language evidence.",
    intakes: "Most programmes start in September, with some in February. Because a residence permit decision can take weeks, apply as soon as the university invites you.",
    work: "The EU Immigration Portal states students may work up to 20 hours per week during study and up to 40 hours during study holidays. Confirm the current rule with PMLP.",
    watchOuts: [
      "Applying at the wrong embassy for your country of residence",
      "Applying for the visa before the residence permit decision where your nationality requires that order",
      "Documents that were not apostilled or translated as asked",
      "Not renewing the residence permit before it expires",
    ],
    links: [
      { label: "Latvian Office of Citizenship and Migration Affairs (PMLP)", url: "https://www.pmlp.gov.lv/en" },
      { label: "Embassy of Latvia in the UAE – study residence permit", url: "https://www2.mfa.gov.lv/en/uae/consular-information/how-to-apply-for-a-residence-permit-and-a-long-term-visa-for-studies-in-latvia" },
      { label: "EU Immigration Portal – Student in Latvia", url: EU_PORTAL("latvia") },
    ],
  },
  scholarships: [
    { name: "Erasmus+ mobility grants", level: "Exchange", provider: "European Commission", covers: "Mobility grants for students at partner institutions.", url: ERASMUS },
    { name: "University scholarships", level: "Bachelor's, Master's", provider: "Latvian universities", covers: "Partial fee support or merit awards decided by each university.", url: ERASMUS },
  ],
  tourist: schengenTourist({
    country: "Latvia",
    authority: "Latvian Ministry of Foreign Affairs",
    links: [{ label: "Latvia – visa information", url: "https://www.mfa.gov.lv/en" }, SCHENGEN_EU],
  }),
};

export const malta: ApplicationCountry = {
  slug: "malta", name: "Malta", code: "MT", region: "Europe",
  blurb: "English is an official language, and Identità handles student national visas and study residence permits for courses over 90 days.",
  whyStudy: [
    "English is an official language and most higher education is in English",
    "Higher-education students (MQF Level 5 and above) can work up to 20 hours a week under Maltese rules",
    "A clear process: national visa (type D) first, then a residence permit after arrival",
  ],
  study: {
    visaName: "National long-stay visa (type D) for study, then a study residence permit",
    authority: "Identità Malta (Central Visa Unit and Expatriates Unit)",
    applyVia: "A Maltese embassy or consulate, or the designated visa service for your country, before travelling",
    intro: "From 1 March 2024, all third-country nationals studying more than 90 days need a national visa, even where short stays are visa-free. Higher-education students then apply in Malta for a residence permit before the initial authorisation expires. Short-stay visas cannot be extended or converted into a residence permit.",
    steps: [
      { title: "Confirm the course is eligible", text: "Check that the institution is accredited and the course is recognised, for example by the Malta Further and Higher Education Authority." },
      { title: "Get your visa support documents", text: "Ask the institution for its visa support letter and acceptance documents." },
      { title: "Apply for the student national visa", text: "Use Identità's document checklist for student national visas of more than 90 days." },
      { title: "Travel and register", text: "Arrive within the visa validity and complete your institution's registration." },
      { title: "Apply for the residence permit", text: "For higher-education courses, apply for the permit in Malta within the deadline Identità states. The visa is a prerequisite for entry, not a substitute for the permit." },
      { title: "Renew on time", text: "Start further authorisation requests within the window Identità publishes before expiry." },
    ],
    documents: [
      "Acceptance letter and visa support letter from a recognised institution",
      "Passport with the validity period Identità's checklist requires",
      "Comprehensive health insurance valid in the Schengen area for the stay",
      "Evidence of funds as listed on the current Identità checklist",
      "Proof of accommodation and payment of course fees as listed",
    ],
    funds: "Identità's checklist links the funds requirement to the national minimum wage for each month of study. Always use the latest checklist version.",
    language: "English-medium courses commonly need IELTS, TOEFL or an accepted alternative, and each institution states its own threshold.",
    intakes: "Universities typically start in autumn with some courses beginning in spring. English-language schools accept students throughout the year.",
    work: "Maltese rules allow higher-education students to work up to 20 hours per week, subject to an employment licence. Check Identità for the current rule.",
    watchOuts: [
      "Applying for a short-stay visa for a course that exceeds 90 days",
      "Enrolling in a course that is not licensed or accredited",
      "Missing the window before expiry to request further authorisation",
      "Using an out-of-date version of the visa document checklist",
    ],
    links: [
      { label: "Identità Malta – student information", url: "https://identita.gov.mt/frequently-asked-questions/expatriates/non-eu-non-employment/study/" },
      { label: "Malta Central Visa Unit – student visa extension", url: "https://identita.gov.mt/central-visa-student-visa-extension-of-stay-in-malta/" },
      { label: "EU Immigration Portal – Student in Malta", url: EU_PORTAL("malta") },
    ],
  },
  scholarships: [
    { name: "Erasmus+ mobility grants", level: "Exchange", provider: "European Commission", covers: "Mobility grants for students at partner institutions.", url: ERASMUS },
    { name: "University scholarships", level: "Bachelor's, Master's", provider: "Maltese higher education institutions", covers: "Awards vary by institution. Check each international office.", url: ERASMUS },
  ],
  tourist: schengenTourist({
    country: "Malta",
    authority: "Identità Malta (Central Visa Unit)",
    links: [{ label: "Identità Malta – visas", url: "https://identita.gov.mt/" }, SCHENGEN_EU],
  }),
};

export const cyprus: ApplicationCountry = {
  slug: "cyprus", name: "Cyprus", code: "CY", region: "Europe",
  blurb: "Higher education institutions apply for an entry permit on your behalf, and you register for a temporary residence permit within days of arrival.",
  whyStudy: [
    "English-taught degrees at public and private universities",
    "The university can submit your entry permit application to the Civil Registry and Migration Department",
    "EU member with its own entry rules, separate from the Schengen Area",
  ],
  study: {
    visaName: "Entry permit (or visa) for study, then a temporary residence permit",
    authority: "Civil Registry and Migration Department (CRMD), Ministry of Interior",
    applyVia: "Usually through your higher education institution, which submits the entry permit application. You may also apply at a Cyprus embassy for a visa where that applies.",
    intro: "A third-country national admitted to a recognised full-time higher education course can enter Cyprus with an entry permit issued by the CRMD, provided the institution submits the application. After arrival you register and obtain a temporary residence permit within the deadline the CRMD sets.",
    steps: [
      { title: "Get your acceptance letter", text: "The letter must show you are accepted to a specific programme at a recognised institution." },
      { title: "Submit the documents to the institution", text: "Attested copies, criminal record, medical test results and financial evidence are commonly requested. Use the CRMD's current list." },
      { title: "Wait for the entry permit", text: "The institution forwards your file to the CRMD and shares the entry permit once issued." },
      { title: "Travel to Cyprus", text: "Do not travel until the entry permit or visa is in hand." },
      { title: "Register and give biometrics", text: "The CRMD sets a short deadline after arrival to attend and register, as the EU Immigration Portal notes." },
      { title: "Collect the residence permit", text: "You are notified when the permit is ready, and you renew it for each study year." },
    ],
    documents: [
      "Acceptance letter from a recognised higher education institution",
      "Original clear criminal record certificate, attested as the CRMD requires",
      "Medical certificate or tests as requested by the CRMD",
      "Proof of funds and health insurance as listed in the CRMD's student checklist",
      "Bank guarantee or other repatriation cover where the checklist asks for it",
    ],
    funds: "The CRMD lists the evidence of funds and the bank guarantee requirement. Use its current student checklist, which institutions also publish.",
    language: "English-taught degrees need an accepted English test or the institution's own entry test. Greek or Turkish programmes need evidence in that language.",
    intakes: "Most institutions start in September, with a second intake in January or February. Check each institution's deadlines.",
    work: "Student work rights depend on your permit and the course level. Check the CRMD before taking any job.",
    watchOuts: [
      "Choosing an institution that is not recognised by the Republic of Cyprus",
      "Entering as a tourist and then trying to change status, which the CRMD does not allow",
      "Missing the registration deadline after arrival",
      "Using an outdated version of the document checklist",
    ],
    links: [
      { label: "Civil Registry and Migration Department – students", url: "https://moi.gov.cy/moi/CRMD/crmd.nsf/All/A6A0F51BF73BB6CCC225892000337419" },
      { label: "EU Immigration Portal – Student in Cyprus", url: EU_PORTAL("cyprus") },
    ],
  },
  scholarships: [
    { name: "Erasmus+ mobility grants", level: "Exchange", provider: "European Commission", covers: "Mobility grants for students at partner institutions.", url: ERASMUS },
    { name: "University scholarships", level: "Bachelor's, Master's, PhD", provider: "Cypriot universities", covers: "Fee reductions and merit awards set by each university.", url: ERASMUS },
  ],
  tourist: {
    visaName: "Cyprus entry and short-stay visa rules",
    authority: "Cyprus Ministry of Foreign Affairs and the Civil Registry and Migration Department",
    applyVia: "A Cyprus embassy, consulate or authorised service, depending on your nationality and country of residence",
    intro: "Cyprus is an EU member that applies its own entry rules and is not part of the Schengen Area. Whether you need a visa, and what it covers, depends on your passport. Check the Ministry of Foreign Affairs list before you book.",
    steps: [
      { title: "Check your passport's requirement", text: "Use the Cyprus Ministry of Foreign Affairs page to see if your nationality needs a visa or a different pre-travel step." },
      { title: "Prepare the document set", text: "Gather the documents listed for your nationality, plus itinerary and accommodation details." },
      { title: "Submit through the right channel", text: "Apply at the mission or service the authority names for your country of residence." },
      { title: "Track and plan", text: "Book non-refundable travel only after the decision." },
    ],
    documents: [
      "Passport with the validity the authority requires",
      "Completed application and photographs to specification",
      "Accommodation, itinerary and return or onward travel details",
      "Evidence of funds for the stay",
      "Travel health insurance where requested",
    ],
    stay: "The permitted stay and validity depend on your nationality and the permit type, and are printed on the document or stated by the authority.",
    watchOuts: [
      "Assuming a Schengen visa and a Cyprus entry requirement are the same thing",
      "Booking travel before confirming the requirement for your passport",
      "Relying on forum advice instead of the official list",
    ],
    links: [
      { label: "Cyprus Ministry of Foreign Affairs", url: "https://www.mfa.gov.cy/" },
      { label: "Civil Registry and Migration Department", url: "https://www.moi.gov.cy/moi/crmd/crmd.nsf/" },
    ],
  },
};
