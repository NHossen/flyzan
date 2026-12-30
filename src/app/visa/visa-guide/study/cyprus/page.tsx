import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, ChevronRight, Clock, Globe2, MessageCircle, TriangleAlert, Wallet } from "lucide-react";

/* app/visa/visa-guide/study/cyprus/page.tsx */

const SITE = "https://www.flyzan.com";
const URL_ = `${SITE}/visa/visa-guide/study/cyprus`;
const PUBLISHED = "2026-12-31";
const UPDATED = "2026-12-31";
const OG = { url: `${SITE}/brand-kit/icons/og-default.jpg`, width: 1200, height: 630, alt: "Flyzan Holidays Cyprus study guide" };
const WA = "https://wa.me/8801631312524?text=" + encodeURIComponent("Hello Flyzan Holidays, I need help with studying in Cyprus.");
const TITLE = "Cyprus Student Visa for Bangladeshi Students | Admission & IELTS Guide";
const DESC = "Complete Cyprus student visa guide for Bangladeshi students. Explore university admission, IELTS and alternatives, foundation programmes, tuition fees, documents, interviews and application steps.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["Cyprus student visa for Bangladeshi students", "Study in Cyprus from Bangladesh", "Study in Cyprus without IELTS", "Cyprus university admission", "Cyprus study visa requirements", "Cyprus student residence permit"],
  alternates: { canonical: URL_ },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "article", url: URL_, title: TITLE, description: DESC, siteName: "Flyzan Holidays", locale: "en_US", publishedTime: PUBLISHED, modifiedTime: UPDATED, section: "Visa guides", images: [OG] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [{ url: OG.url, alt: OG.alt }] },
};

type Block = { id: string; title: string; intro?: string; items: [string, string][] };

const BLOCKS: Block[] = [
  { id: "overview", title: "Studying in the Republic of Cyprus", intro: "Cyprus is an EU island state in the eastern Mediterranean with public and private universities and tertiary institutes.", items: [
    ["Study levels", "Diplomas, bachelor's, master's and doctorates. Many private-university programmes are taught in English; public undergraduate teaching is mainly in Greek or Turkish."],
    ["Intakes", "The main intake is usually September or October, with a smaller one in January or February for some courses."],
    ["Two approvals", "A university offer is academic. Entry permission is a separate immigration decision."],
    ["Recognition", "Check both the institution and the exact programme's accreditation before paying."],
    ["North Cyprus warning", "Universities in the north are not recognised by the Republic, which lists them as illegal. This guide does not cover them."],
  ] },
  { id: "suitability", title: "Is Cyprus right for you?", intro: "Weigh both sides with your family.", items: [
    ["Advantages", "English-taught options, a range of study levels, an international student community and EU-framework degrees."],
    ["Considerations", "Full costs, limited work rights, English minimums, document checks and no guaranteed job or residence afterwards."],
    ["Schengen", "A Cyprus student permit does not give Schengen access."],
  ] },
  { id: "shortlist", title: "Where to start, by applicant profile", intro: "A research shortlist, not a promise of admission or a ranking.", items: [
    ["After HSC", "Compare bachelor's and diploma entry at Frederick, European University Cyprus, Nicosia, Neapolis and UCLan Cyprus."],
    ["With a bachelor's degree", "Compare master's prerequisites, starting with your own subject."],
    ["Without IELTS", "Choose another test on the official list, or ask about an accredited foundation programme if you meet its minimum."],
    ["With a study gap", "Ask each admissions office in writing what evidence it wants."],
    ["Business, IT or hospitality", "Check the exact course, language, accreditation and placement terms."],
  ] },
  { id: "courses", title: "Courses to research", intro: "These are subject areas. Confirm the actual programme title in each prospectus.", items: [
    ["Business", "Business Administration, Accounting, Finance, Marketing and postgraduate management."],
    ["Computing", "Computer Science, Information Technology and Software Engineering."],
    ["Hospitality and tourism", "Hospitality Management and Tourism Management."],
    ["Other areas", "Engineering, International Relations and health programmes, which often have subject prerequisites."],
  ] },
  { id: "hsc", title: "Admission after SSC and HSC", intro: "Entry depends on the institution, course and results. GPA alone does not decide it.", items: [
    ["Academic records", "SSC and HSC certificates and transcripts, with subject prerequisites met."],
    ["Application", "Passport, application form, English evidence and a personal statement if requested."],
    ["Offer", "Read conditions, deposit and refund terms before accepting."],
  ] },
  { id: "masters", title: "Master's admission", intro: "For graduates with a recognised bachelor's degree.", items: [
    ["Academics", "Degree, transcripts and the course's minimum CGPA or equivalent."],
    ["Supporting papers", "CV, statement of purpose, references and work experience where required."],
    ["Changing field", "Ask about prerequisites or bridging courses and explain your reason."],
  ] },
  { id: "english", title: "Study in Cyprus without IELTS", intro: "IELTS is one of several accepted tests. You still need English evidence that meets the official minimum.", items: [
    ["Alternatives", "TOEFL iBT, PTE Academic, Cambridge qualifications, Password Skills Plus, Michigan and others on the official list."],
    ["Internal tests", "A university's own test is not automatically valid for immigration."],
    ["English-medium certificate", "Some institutions may consider it for admission. It is not on the official minimum table."],
    ["Not listed", "Duolingo does not appear in the official table."],
  ] },
  { id: "foundation", title: "English foundation programmes", intro: "An accredited language programme for students below degree-level English. It is not the degree itself.", items: [
    ["Entry minimum", "For example IELTS 4.0, TOEFL iBT 42, PTE 43 or Password 4.0."],
    ["Choose carefully", "Ask if it is accredited, on campus, how long it lasts, what it costs and what level unlocks the degree."],
    ["Below the minimum", "Improve and retake a test before applying."],
  ] },
  { id: "ielts", title: "IELTS preparation for Bangladeshi students", intro: "Aim above the minimum your course asks for. Allow 2 to 4 months, longer if starting low.", items: [
    ["Listening", "Practise varied accents and check spelling."],
    ["Reading", "Do timed passages and review why answers were wrong."],
    ["Writing", "Practise both tasks and get feedback."],
    ["Speaking", "Record yourself and answer in full sentences."],
    ["Mocks and retakes", "Sit full mocks and leave time for one retake."],
    ["Fraud", "Never buy a certificate. Results are verified."],
  ] },
  { id: "apply", title: "How to apply from Bangladesh", intro: "", items: [
    ["Choose", "Pick subject and level."],
    ["Shortlist", "Verify institution and programme accreditation."],
    ["Check requirements", "Academic and English."],
    ["Prepare documents", "Academics, passport and funds."],
    ["Apply", "Use the official portal and attend any assessment."],
    ["Review the offer", "Check conditions and refunds."],
    ["Pay safely", "Pay only the institution's verified account."],
    ["Entry permit", "Give documents to the institution, which submits the application."],
    ["Consular steps", "Follow any mission instructions the institution confirms."],
    ["Travel", "Wait for written entry permit confirmation."],
  ] },
  { id: "documents", title: "Document checklists", intro: "Possible documents, not a universal list.", items: [
    ["Bachelor's applicants", "Passport, photos, SSC and HSC papers, English result."],
    ["Master's applicants", "Add degree, transcripts, CV, statement and references."],
    ["Sponsors", "Bank statements, income proof, relationship evidence and a sponsorship declaration if asked."],
    ["Entry permit", "Acceptance letter, payment receipt, and police and medical certificates as instructed."],
    ["Interview", "Offer, originals, funds evidence and your study plan."],
    ["After arrival", "Passport, entry permit, insurance, address and bank evidence."],
    ["Attestation", "Translate, attest or legalise only as the institution or authority instructs, and start early."],
  ] },
  { id: "finance", title: "Funds and bank statements", intro: "We found no official universal bank balance. Do not trust anyone quoting a guaranteed figure.", items: [
    ["Whose account", "Ask whether your own, a parent's or another sponsor's account is accepted."],
    ["Source of funds", "Show income and history, and explain large recent deposits."],
    ["Consistency", "Names, amounts and sponsor details must match across documents."],
    ["Cyprus bank", "Institutions may require funds deposited in a Cyprus bank for the residence permit."],
  ] },
  { id: "gap", title: "Study gaps", intro: "We found no official maximum study gap.", items: [
    ["Timeline", "List every month since your last qualification."],
    ["Evidence", "Job letters, payslips, business papers or training certificates."],
    ["Explanation", "State family or personal reasons truthfully and link your past to the course."],
  ] },
  { id: "interview", title: "Interviews: questions and what they test", intro: "Admission interviews, English assessments and consular interviews differ, and not every applicant has each. Answer with: your fact, your reason, your evidence.", items: [
    ["Why Cyprus and this university?", "Real research. Compare specific course features."],
    ["Why this course?", "Fit with your studies and career plan."],
    ["Why not study it in Bangladesh?", "A concrete difference, without running down home options."],
    ["What is your academic background?", "Consistency with your documents, including gaps."],
    ["Who pays and what do they do?", "Credible income for the full course."],
    ["How is your English?", "Ability to follow classes. Give your test and practice."],
    ["Where will you live?", "Practical planning and budget."],
    ["What will you do afterwards?", "A realistic plan that respects permit limits."],
    ["Mock checklist", "Know course modules, fees and dates; test your camera; speak naturally, not from a script."],
  ] },
  { id: "permit", title: "Student entry permit", intro: "This is not a tourist visa. You cannot apply while in Cyprus on a visiting visa.", items: [
    ["Eligibility", "Acceptance to a full-time programme at an eligible institution."],
    ["Submission", "The institution files with the Migration Department."],
    ["Decision", "Reports citing official guidance say complete files are examined within about one month. This is not guaranteed."],
    ["Fees", "A government institute lists EUR 70 for entry and residence permit application and EUR 70 first registration. Confirm the current schedule."],
  ] },
  { id: "timeline", title: "Illustrative planning timeline", intro: "A planning aid, not a processing promise.", items: [
    ["9 to 12 months before", "Research, budget and English preparation."],
    ["6 to 8 months", "Documents and applications."],
    ["4 to 6 months", "Offer review and deposit."],
    ["3 to 4 months", "Entry permit file and any interview."],
    ["Before travel", "Permit confirmation, housing and insurance."],
    ["On arrival", "Registration and residence permit."],
  ] },
  { id: "arrival", title: "After arriving", intro: "Enter through a legal point of the Republic, such as Larnaca or Paphos airport.", items: [
    ["Residence permit", "Apply within 10 days of arrival. Your institution explains biometrics and medical tests."],
    ["Carry", "Passport, entry permit, offer and insurance."],
    ["Settle in", "Register, get insurance, a student card, a local contact and a bank account."],
    ["Stay compliant", "Attend classes and make academic progress. Ask before changing institution or course."],
  ] },
  { id: "work", title: "Working while studying", intro: "Part-time work needs authorisation under Ministry of Labour rules. Do not budget on it to pay tuition.", items: [
    ["Hours", "A government institute lists up to 20 hours a week in term and 38 in vacations."],
    ["Limits", "Sectors are restricted, and a waiting period may apply. Confirm before accepting a job."],
  ] },
  { id: "scholarships", title: "Scholarships and support", intro: "Awards vary and are not guaranteed.", items: [
    ["Ask about", "Merit, need-based and international discounts."],
    ["Check", "Deadline, renewal grades and whether it covers tuition only."],
  ] },
  { id: "mistakes", title: "Mistakes and refusal risks", intro: "Authorities make the final decision.", items: [
    ["Unrecognised institution", "Including confusing the north with the Republic."],
    ["False or inconsistent papers", "Can end your application and affect future ones."],
    ["Weak funding", "Unexplained deposits or unclear sponsor income."],
    ["Wrong English evidence", "An internal test or certificate alone may not count."],
    ["Early payment or travel", "Read refund terms and wait for the permit."],
    ["Guarantee promises", "Avoid agents who promise admission or a visa."],
  ] },
  { id: "verification", title: "How this guide was checked", intro: "Last reviewed: 31 December 2026. Prepared by Flyzan Holidays.", items: [
    ["English minimums", "Read from the Department of Higher Education page (Council of Ministers decision of 19 July 2023)."],
    ["Confirm directly", "Permit rules, fees, work conditions, consular steps and every institution's requirements. The Migration Department page could not be opened."],
  ] },
];

const FAQS: [string, string][] = [
  ["Can Bangladeshi students study in Cyprus?", "Yes, with admission to an eligible programme and a student entry permit."],
  ["What are the main requirements?", "Academic results, accepted English evidence, passport, funds and the documents your institution lists."],
  ["Can I study without IELTS?", "Yes, with another accepted test. It does not mean without English evidence."],
  ["Which tests can replace IELTS?", "TOEFL iBT, PTE Academic, Cambridge, Password Skills Plus and others in the official table."],
  ["Is an English-medium certificate enough?", "Do not rely on it. It is not in the official minimum table."],
  ["What is the minimum IELTS score?", "5.0 for degree admission and 4.0 for an English foundation programme. Courses may ask for more."],
  ["Can I take an English foundation course?", "Yes, at accredited programmes if you meet the foundation minimum."],
  ["Can I apply after HSC?", "Yes, subject to the course's academic and English requirements."],
  ["Can I apply for a master's?", "Yes, with a suitable recognised bachelor's degree."],
  ["Can I apply with a study gap?", "Yes, you can apply. Document what you did during the gap."],
  ["Which universities take international students?", "Several do. Ask each whether your course is open to Bangladeshi applicants."],
  ["How do I check recognition?", "Use the Department of Higher Education listings and check programme accreditation."],
  ["How do the Republic and the north differ?", "The Republic is the internationally recognised state. Its authorities treat universities in the north as illegal."],
  ["How much is a bachelor's degree?", "It varies by course. Get the current written fee from the university."],
  ["How much is a master's degree?", "It varies. Ask for total fees, deposit and refund terms."],
  ["How much bank balance is needed?", "We found no official universal figure. Ask your institution what it requires."],
  ["Can my parents sponsor me?", "Parental sponsorship is common. Provide relationship and income evidence as instructed."],
  ["Is a bank solvency certificate required?", "Only if your institution or authority asks for it."],
  ["Is police clearance required?", "Prepare to provide it, and confirm the format and validity."],
  ["Are medical tests required?", "Students are commonly asked for them. Follow the institution's current list."],
  ["Will I have an interview?", "Possibly. It depends on the institution and any consular procedure."],
  ["How long does the entry permit take?", "About a month is reported for complete files, but delays happen."],
  ["Can I travel before approval?", "No. Wait for written confirmation."],
  ["Can I change university after arrival?", "Do not assume so. Ask the Migration Department before changing."],
  ["Can I work while studying?", "Only with the required authorisation and within permitted sectors."],
  ["How many hours can I work?", "Up to 20 a week in term and 38 in vacations is listed. Confirm your conditions."],
  ["Can I get a scholarship?", "Some institutions offer awards with their own conditions."],
  ["What do I do after arrival?", "Register, arrange insurance and apply for your residence permit."],
  ["When do I apply for the residence permit?", "Within 10 days of arrival."],
  ["Can I bring family?", "Do not assume a student permit allows it. Confirm with the Migration Department."],
  ["Can I stay after graduation?", "You need a valid permit. Check the current options before your student permit ends."],
  ["Can I apply while living in the UAE?", "Ask your institution which mission and documents apply to UAE residents."],
  ["Does a minimum GPA guarantee admission?", "No."],
  ["Does a deposit guarantee a visa?", "No. Check the refund policy for refusals."],
];

const ORG = { "@id": `${SITE}/#organization` };

const SOURCES = [
  ["Official English language minimums", "https://highereducation.ac.cy/en/spoudes-cyprus/gnosi-anglikis-glossa"],
  ["Employment during studies", "https://highereducation.ac.cy/en/spoudes-cyprus/ergasiaki-apascholisi"],
  ["Department of Higher Education", "https://highereducation.ac.cy/en/"],
  ["Warning on illegal institutions in the north", "https://highereducation.ac.cy/en/spoudes-cyprus/paranoma-tk-uni"],
  ["Residence permit for students", "https://highereducation.ac.cy/en/spoudes-cyprus/adeia-paramonis"],
  ["Scholarships", "https://highereducation.ac.cy/en/spoudes-cyprus/ypotrofies"],
  ["Migration Department: students", "https://www.gov.cy/mip-md/en/documents/students/"],
  ["Institute page on fees and work hours", "https://www.gov.cy/mlsi-mim/en/documents/mim-international-students/"],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${URL_}#webpage`, url: URL_, name: TITLE, description: DESC, inLanguage: "en", datePublished: PUBLISHED, dateModified: UPDATED, isPartOf: { "@id": `${SITE}/#website` }, breadcrumb: { "@id": `${URL_}#breadcrumb` } },
    { "@type": "BreadcrumbList", "@id": `${URL_}#breadcrumb`, itemListElement: [["Home", SITE], ["Visa", `${SITE}/visa`], ["Visa Guide", `${SITE}/visa/visa-guide`], ["Cyprus Study Visa", URL_]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    { "@type": "Article", "@id": `${URL_}#article`, headline: "Study in Cyprus for Bangladeshi Students", description: DESC, inLanguage: "en", image: [OG.url], datePublished: PUBLISHED, dateModified: UPDATED, mainEntityOfPage: { "@id": `${URL_}#webpage` }, author: ORG, publisher: ORG, about: { "@type": "Country", name: "Cyprus" }, citation: SOURCES.map(([, href]) => href) },
    { "@type": "FAQPage", "@id": `${URL_}#faqpage`, mainEntity: FAQS.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ],
};

// Contextual references shown under the matching section
const NOTES: Record<string, [string, string][]> = {
  overview: [["https://highereducation.ac.cy/en/spoudes-cyprus/paranoma-tk-uni", "Official warning about the north"]],
  english: [["https://highereducation.ac.cy/en/spoudes-cyprus/gnosi-anglikis-glossa", "Official English requirements"]],
  apply: [["/visa/from-bangladesh", "Flyzan help from Bangladesh"], ["/contact", "Ask about admission guidance"]],
  permit: [["/visa/visa-guide/tourist/cyprus", "Tourist visa (a different route)"]],
  work: [["https://highereducation.ac.cy/en/spoudes-cyprus/ergasiaki-apascholisi", "Official work guidance"]],
  scholarships: [["https://highereducation.ac.cy/en/spoudes-cyprus/ypotrofies", "Official scholarship page"]],
};

const btn = "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all duration-200 focus-visible:outline-offset-4 active:scale-[0.98]";
const btnPrimary = `${btn} bg-brand text-brand-fg shadow-[0_10px_28px_-12px_rgb(24_130_255/0.8)] hover:-translate-y-px hover:bg-primary-hover`;
const btnOutline = `${btn} border border-fg/25 text-fg hover:border-primary hover:bg-brand/10 hover:text-link`;
const btnWhatsapp = `${btn} bg-[#128c4a] text-white hover:bg-[#0f7a40]`;
const card = "rounded-2xl border border-line bg-card p-5 shadow-soft";
const link = "text-link underline underline-offset-4";
const h2 = "scroll-mt-24 font-heading text-2xl font-semibold text-fg sm:text-3xl";

type Table = { caption: string; head: string[]; rows: [string, string, string, string, [string, string][]][] };

const TABLES: Record<string, Table> = {
  shortlist: { caption: "Universities to research", head: ["Institution", "Type and location", "Programmes", "Fees and intake", "Links"], rows: [
    ["University of Cyprus", "Public university, Nicosia", "Bachelor's and postgraduate: check course list", "Contact for current tuition, intake and scholarships", [["Website", "https://www.ucy.ac.cy/"], ["Official listing", "https://highereducation.ac.cy/en/idrymata/panepistimio-kiprou"]]],
    ["Cyprus University of Technology", "Public university, Limassol", "Bachelor's and postgraduate: check course list", "Contact for current tuition, intake and scholarships", [["Website", "https://www.cut.ac.cy/"], ["Official listing", "https://highereducation.ac.cy/en/idrymata/tepak-en"]]],
    ["European University Cyprus", "Private university, Nicosia", "Bachelor's and postgraduate: check course list", "Contact for current tuition, intake and scholarships", [["Website", "https://euc.ac.cy/"], ["Official listing", "https://highereducation.ac.cy/en/idrymata/european-university-cyprus-en"]]],
    ["University of Nicosia", "Private university, Nicosia", "Bachelor's and postgraduate: check course list", "Contact for current tuition, intake and scholarships", [["Website", "https://www.unic.ac.cy/"], ["Official listing", "https://highereducation.ac.cy/en/idrymata/panepistimio-lefkosias-en"]]],
    ["Frederick University", "Private university, Nicosia and Limassol", "Bachelor's and postgraduate: check course list", "Contact for current tuition, intake and scholarships", [["Website", "https://www.frederick.ac.cy/"], ["Official listing", "https://highereducation.ac.cy/en/idrymata/frederick-universities"]]],
    ["Neapolis University Pafos", "Private university, Paphos", "Bachelor's and postgraduate: check course list", "Contact for current tuition, intake and scholarships", [["Website", "https://www.nup.ac.cy/"], ["Official listing", "https://highereducation.ac.cy/en/idrymata/neapolis-university-cyprus"]]],
    ["UCLan Cyprus", "Private university, Larnaca district", "Bachelor's and postgraduate: check course list", "Contact for current tuition, intake and scholarships", [["Website", "https://www.uclancyprus.ac.cy/"], ["Official listing", "https://highereducation.ac.cy/en/idrymata/uclan-panepistimio-en"]]],
    ["University of Limassol", "Private university, Limassol", "Bachelor's and postgraduate: check course list", "Contact for current tuition, intake and scholarships", [["Website", "https://www.uol.ac.cy/"], ["Official listing", "https://highereducation.ac.cy/en/idrymata/panepistimio-limassol-en"]]],
    ["Philips University", "Private university, Nicosia", "Bachelor's and postgraduate: check course list", "Contact for current tuition, intake and scholarships", [["Website", "https://philips.ac.cy/"], ["Official listing", "https://highereducation.ac.cy/en/idrymata/philips-university-en"]]],
  ] },
  finance: { caption: "Cost planner in EUR (checked 31 December 2026)", head: ["Cost", "Amount", "When", "Note", "Source"], rows: [
    ["Permit application", "70", "Before travel", "Entry and residence permit", [["gov.cy", "https://www.gov.cy/mlsi-mim/en/documents/mim-international-students/"]]],
    ["First registration", "70", "First time", "Aliens Register", [["gov.cy", "https://www.gov.cy/mlsi-mim/en/documents/mim-international-students/"]]],
    ["Tuition and deposit", "Ask the university", "Offer stage", "Set by each institution", []],
    ["Rent, food and transport", "Get local quotes", "Monthly", "Varies by city", []],
    ["Insurance, medicals, application, flights", "Get quotes", "Before and after travel", "Plus an emergency fund", []],
  ] },
  english: { caption: "Official minimum English results", head: ["Test", "Degree entry", "Foundation entry", "Status", "Source"], rows: [
    ["IELTS", "5.0", "4.0", "Listed minimum", [["Official table", "https://highereducation.ac.cy/en/spoudes-cyprus/gnosi-anglikis-glossa"]]],
    ["TOEFL iBT (0 to 120 scale)", "71", "42", "Listed minimum", [["Official table", "https://highereducation.ac.cy/en/spoudes-cyprus/gnosi-anglikis-glossa"]]],
    ["PTE Academic", "58", "43", "Listed minimum", [["Official table", "https://highereducation.ac.cy/en/spoudes-cyprus/gnosi-anglikis-glossa"]]],
    ["Cambridge exam", "B2 First", "B1 Preliminary", "Listed minimum", [["Official table", "https://highereducation.ac.cy/en/spoudes-cyprus/gnosi-anglikis-glossa"]]],
    ["Password Skills Plus", "5.5", "4.0", "Listed minimum", [["Official table", "https://highereducation.ac.cy/en/spoudes-cyprus/gnosi-anglikis-glossa"]]],
    ["Michigan ECCE", "52", "40", "Listed minimum", [["Official table", "https://highereducation.ac.cy/en/spoudes-cyprus/gnosi-anglikis-glossa"]]],
    ["IB English B (SL / HL)", "5 / 4", "4 / 3", "Listed minimum", [["Official table", "https://highereducation.ac.cy/en/spoudes-cyprus/gnosi-anglikis-glossa"]]],
    ["IGCSE/GCSE (second / first language)", "D / E", "E / F", "Listed minimum", [["Official table", "https://highereducation.ac.cy/en/spoudes-cyprus/gnosi-anglikis-glossa"]]],
    ["SAT reading and writing", "530, see official notes", "450, see official notes", "Listed minimum", [["Official table", "https://highereducation.ac.cy/en/spoudes-cyprus/gnosi-anglikis-glossa"]]],
  ] },
};

const TOC = [...BLOCKS.map((b) => [b.id, b.title]), ["sources", "Official sources"], ["faq", "FAQs"]];

const RELATED = [["/visa", "All visa services"], ["/visa/visa-guide", "Visa guide"], ["/visa/from-bangladesh", "Visa help from Bangladesh"], ["/visa/from-dubai", "Visa help from Dubai"], ["/visa/visa-guide/tourist/cyprus", "Cyprus tourist visa"], ["/contact", "Contact Flyzan Holidays"]];

export default function CyprusStudyVisaPage() {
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
              <li><span aria-current="page" className="text-fg/90">Cyprus Study Visa</span></li>
            </ol>
          </nav>
          <p className="mt-6 text-sm font-semibold text-link">Visa guide</p>
          <h1 id="page-title" className="mt-2 max-w-3xl text-balance font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Study in Cyprus for Bangladeshi Students</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">University admission, bachelor's and master's programmes, IELTS and alternatives, foundation courses, entry permits, interviews, funds and arrival.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#apply" className={btnPrimary}>Admission guidance <ArrowRight className="size-4" aria-hidden="true" /></a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className={btnWhatsapp}><MessageCircle className="size-5" aria-hidden="true" /> WhatsApp us</a>
          </div>
          <p className="mt-6 text-sm text-muted">By Flyzan Holidays · Updated and checked <time dateTime={UPDATED}>31 December 2026</time> · 14 min read</p>
        </div>
      </section>

      <div className="bg-alt">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_280px]">
          <article className="min-w-0 space-y-14">
            <ul className="grid gap-3 sm:grid-cols-3" aria-label="Key points">
              {[
                { icon: Wallet, title: "IELTS 5.0", text: "Official degree minimum." },
                { icon: Clock, title: "Entry permit", text: "Filed by your institution." },
                { icon: Globe2, title: "10 days", text: "To apply for residence." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className={card}>
                  <Icon className="size-6 text-link" aria-hidden="true" />
                  <p className="mt-3 font-semibold text-fg">{title}</p>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </li>
              ))}
            </ul>

            {BLOCKS.map((b) => (
              <section key={b.id} aria-labelledby={b.id}>
                <h2 id={b.id} className={h2}>{b.title}</h2>
                {b.intro ? <p className="mt-4 leading-relaxed text-fg/90">{b.intro}</p> : null}
                {b.id === "apply" || b.id === "timeline" ? (
                  <ol className="mt-6 space-y-3">
                    {b.items.map(([t, d], i) => (
                      <li key={t} className={`${card} flex gap-4`}>
                        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-brand font-semibold text-brand-fg">{i + 1}</span>
                        <div><h3 className="font-semibold text-fg">{t}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{d}</p></div>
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
                {TABLES[b.id] ? (
                  <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card shadow-soft">
                    <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                      <caption className="p-3 text-left font-semibold text-fg">{TABLES[b.id].caption}</caption>
                      <thead><tr className="bg-brand/10 text-fg">{TABLES[b.id].head.map((c) => <th key={c} scope="col" className="p-3 font-semibold">{c}</th>)}</tr></thead>
                      <tbody>
                        {TABLES[b.id].rows.map(([name, a, c, d, links]) => (
                          <tr key={name} className="border-t border-line align-top">
                            <th scope="row" className="p-3 font-semibold text-fg">{name}</th>
                            {[a, c, d].map((v, i) => <td key={i} className="p-3 text-muted">{v}</td>)}
                            <td className="p-3">{links.map(([l, href]) => <a key={l} href={href} target="_blank" rel="noopener noreferrer" className={`${link} block`}>{l}</a>)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
                {NOTES[b.id] ? (
                  <p className="mt-4 flex flex-wrap gap-4 text-sm">
                    {NOTES[b.id].map(([href, label]) => href.startsWith("/") ? <Link key={href} prefetch={false} href={href} className={link}>{label}</Link> : <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={link}>{label}</a>)}
                  </p>
                ) : null}
              </section>
            ))}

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
              General information, not legal or immigration advice. Confirm rules on the <a href="https://highereducation.ac.cy/en/" target="_blank" rel="noopener noreferrer" className={link}>Department of Higher Education</a>. Flyzan Holidays does not issue visas or guarantee admission or approval. Institutions and authorities decide, so confirm requirements before paying any fee. Read our <Link prefetch={false} href="/visa-disclaimer" className={link}>visa disclaimer</Link> and <Link prefetch={false} href="/editorial-guidelines" className={link}>editorial guidelines</Link>.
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
            <h2 id="cta-title" className="relative font-heading text-2xl font-semibold text-fg sm:text-3xl">Planning to study in Cyprus from Bangladesh?</h2>
            <p className="relative mt-3 max-w-xl text-muted">We can help with course research, documents, application, English guidance and interview preparation. We do not issue visas or guarantee admission.</p>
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