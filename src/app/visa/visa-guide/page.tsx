import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, ChevronRight, ClipboardList, FileText, Globe2, MessageCircle, ShieldCheck, TriangleAlert } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Static page: /visa/visa-guide                                       */
/* Self-contained. All content and data live in this file. It makes    */
/* no API calls and imports nothing from other Flyzan data modules.    */
/* ------------------------------------------------------------------ */

const SITE_URL = "https://www.flyzan.com";
const BRAND = "Flyzan Holidays";
const PAGE_PATH = "/visa/visa-guide";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const OG_IMAGE = "/brand-kit/icons/og-default.jpg";
const PUBLISHED = "2026-12-26";
const UPDATED = "2026-12-26";
const READ_MINUTES = 8;

const contact = {
  whatsappNumber: "8801631312524",
  whatsappDisplay: "+880 1631 312524",
  email: "info@flyzan.com",
};

const TITLE = "Visa Guide: Types, Documents and Steps | Flyzan Holidays";
const DESCRIPTION =
  "Plain-language visa guide: compare visa types, prepare your documents, apply through official channels and avoid common mistakes. By Flyzan Holidays.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["visa guide", "how to apply for a visa", "types of visa", "visa documents checklist", "tourist visa", "student visa", "visa application steps"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: BRAND,
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: PUBLISHED,
    modifiedTime: UPDATED,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Flyzan Holidays visa guide" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const TOC = [
  { id: "what-is-a-visa", label: "What a visa is" },
  { id: "visa-types", label: "Visa types compared" },
  { id: "how-to-apply", label: "Step-by-step process" },
  { id: "documents", label: "Documents checklist" },
  { id: "financial-evidence", label: "Financial evidence" },
  { id: "where-to-apply", label: "Where to apply" },
  { id: "timeline", label: "Planning your timeline" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "stay-safe", label: "Avoiding visa scams" },
  { id: "destinations", label: "Guides by destination" },
  { id: "official-sources", label: "Official sources" },
  { id: "faq", label: "FAQs" },
];

const VISA_TYPES = [
  { type: "Tourist or visitor", purpose: "Holidays, family visits and short leisure trips", needs: "Itinerary, accommodation, funds, ties to your home country", watch: "Booking before the decision", href: "/visa/tourist-visa" },
  { type: "Student", purpose: "Full-time study at an accredited institution", needs: "Offer of admission, proof of funds, academic records", watch: "Funds that are not traceable or not in the required format", href: "/visa/student-visa" },
  { type: "Business", purpose: "Meetings, conferences and short commercial activity", needs: "Invitation letter, company documents, travel plan", watch: "Treating it as permission to work", href: "/visa/business-visa" },
  { type: "Work", purpose: "Employment with a sponsor or employer", needs: "Job offer or sponsorship, qualifications, employer documents", watch: "Starting work before the permit is approved", href: "/visa/work-visa" },
  { type: "Transit", purpose: "Passing through an airport or country on the way elsewhere", needs: "Onward ticket and visa for the final destination", watch: "Assuming transit never needs a visa", href: "/visa-requirements" },
];

const STEPS = [
  { title: "Identify the visa you need", text: "Your passport, destination, purpose of travel and length of stay decide the category. Check the destination government's official page for your nationality." },
  { title: "Read the official checklist", text: "Open the embassy, consulate or immigration authority page for your destination and country of residence. Note the documents, fee, form and appointment method." },
  { title: "Collect and organise your documents", text: "Gather the passport, photographs, financial evidence and purpose-of-travel documents. Arrange translations or certifications where asked, and keep names, dates and figures consistent." },
  { title: "Complete the application honestly", text: "Answer every question truthfully. Upload clear, complete scans where an online system is used." },
  { title: "Pay the official fee and book your appointment", text: "Pay only through the channel named on the official website, then book biometrics or an interview where required." },
  { title: "Attend, submit and track", text: "Bring originals and copies as instructed. Keep your receipt or reference number and use the official tracking method." },
  { title: "Check the decision before you travel", text: "Read the visa label or approval carefully: dates, number of entries and permitted stay. Report any error to the issuing authority before you fly." },
];

const DOCUMENTS = [
  "Passport with the validity the destination requires, plus blank pages",
  "Passport-style photographs that follow the official specification",
  "Completed application form and proof of fee payment",
  "Itinerary, accommodation and return or onward travel details",
  "Proof of funds: bank statements, salary evidence or sponsor documents",
  "Employment, business or study documents that show your purpose and ties",
  "Travel medical insurance where the destination requires it",
  "Certified translations or legalisation where the authority asks for them",
];

const MISTAKES = [
  "Using an outdated checklist or forum advice instead of the official page",
  "Documents that do not match, such as different job titles, dates or addresses",
  "Large unexplained deposits in a bank account shortly before applying",
  "Missing translations, certifications or required signatures",
  "Applying at the wrong embassy or visa centre for your country of residence",
  "Booking flights and hotels before you have a decision",
  "Inaccurate answers on the form, which can lead to refusal and later entry problems",
];

const SAFETY = [
  "Use only websites linked from the destination government's own pages",
  "Pay fees only through the official payment channel named there",
  "Be cautious of anyone who promises a guaranteed visa or a secret fast track",
  "Never submit documents that are altered, borrowed or not yours",
  "Keep copies of every receipt, form and message",
];

const DESTINATIONS = [
  { href: "/visa/schengen", label: "Schengen visa", text: "Short stays across the Schengen Area" },
  { href: "/visa/united-kingdom", label: "United Kingdom visa", text: "Visitor, student and work routes" },
  { href: "/visa/canada", label: "Canada visa", text: "Visitor visa, eTA and study permit basics" },
  { href: "/visa/student-visa/germany", label: "Student visa: Germany", text: "Study route, funds and documents" },
  { href: "/visa/student-visa/australia", label: "Student visa: Australia", text: "Offer, GTE and financial evidence" },
  { href: "/tourist-visa", label: "Tourist visa guides", text: "Country-by-country visitor visa pages" },
  { href: "/visa/from-dubai", label: "Visa help from Dubai", text: "For UAE residents, including Bangladeshi residents" },
  { href: "/visa/from-bangladesh", label: "Visa help from Bangladesh", text: "Documents commonly asked for in Dhaka" },
];

const OFFICIAL_SOURCES = [
  { label: "UK: visas and immigration (GOV.UK)", href: "https://www.gov.uk/browse/visas-immigration" },
  { label: "USA: U.S. Department of State, visas", href: "https://travel.state.gov/content/travel/en/us-visas.html" },
  { label: "Canada: Immigration, Refugees and Citizenship Canada", href: "https://www.canada.ca/en/services/immigration-citizenship.html" },
  { label: "Schengen Area: EU visa policy", href: "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en" },
  { label: "Australia: Department of Home Affairs, visas", href: "https://immi.homeaffairs.gov.au/visas" },
];

const FAQS = [
  { q: "How do I know which visa I need?", a: "Start with the destination government's official page and select your nationality, purpose and length of stay. The passport you travel on decides whether a visa is needed, and the purpose decides the category, such as tourist, student, business or work." },
  { q: "Can I apply for a visa from any country?", a: "Not always. Many embassies and visa centres accept applications from people who legally live in the country where the mission operates. The official page for your destination states which mission covers your country of residence." },
  { q: "How long does a visa take?", a: "It depends on the destination, season and visa type, and only the authority can confirm it. Start early and use the official page for current guidance instead of fixed times quoted elsewhere." },
  { q: "Are bank statements always required?", a: "Many applications ask for financial evidence, but the format, number of months and amount are set by each authority. Follow the destination's checklist and keep documents truthful and consistent." },
  { q: "What is the difference between a visa and an electronic travel authorisation?", a: "A visa is issued by the destination authority after assessing your application. An electronic travel authorisation, such as ESTA (USA), eTA (Canada) or ETA (UK), is an online permission for eligible nationalities that is applied for separately. Check which one applies to your passport." },
  { q: "Can Flyzan Holidays guarantee my visa?", a: "No. Visa decisions are made only by the issuing authority. Flyzan Holidays helps you understand the process and prepare a complete, honest application." },
];

const RELATED = [
  { href: "/visa", label: "All visa services" },
  { href: "/visa-requirements", label: "Visa requirements" },
  { href: "/visa-appointment", label: "Visa appointment" },
  { href: "/blog/bank-statements-for-visa-applications", label: "Bank statements for visa applications" },
  { href: "/blog/proof-of-funds-for-student-visas", label: "Proof of funds for student visas" },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/study-abroad", label: "Study abroad" },
  { href: "/flights/international", label: "International flights" },
  { href: "/tours/international", label: "International tour packages" },
  { href: "/contact", label: "Contact Flyzan Holidays" },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const whatsappHref = (message: string) => `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

const btn = "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all duration-200 focus-visible:outline-offset-4 active:scale-[0.98]";
const btnPrimary = `${btn} bg-brand text-brand-fg shadow-[0_10px_28px_-12px_rgb(24_130_255/0.8)] hover:-translate-y-px hover:bg-primary-hover`;
const btnOutline = `${btn} border border-fg/25 text-fg hover:border-primary hover:bg-brand/10 hover:text-link`;
const btnWhatsapp = `${btn} bg-[#128c4a] text-white hover:bg-[#0f7a40]`;
const card = "rounded-2xl border border-line bg-card p-5 shadow-soft";

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return <h2 id={id} className="scroll-mt-24 font-heading text-2xl font-semibold text-fg sm:text-3xl">{children}</h2>;
}

function Bullets({ items, icon = "check" }: { items: string[]; icon?: "check" | "warn" }) {
  const Icon = icon === "warn" ? TriangleAlert : Check;
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-sm leading-relaxed text-fg/90 sm:text-base">
          <Icon className={`mt-1 size-4 shrink-0 ${icon === "warn" ? "text-[#c76a00] dark:text-[#ffb300]" : "text-link"}`} aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Structured data (references the Organization and WebSite nodes      */
/* already published in the site layout, so nothing is duplicated)     */
/* ------------------------------------------------------------------ */

function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: "en",
        datePublished: PUBLISHED,
        dateModified: UPDATED,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${OG_IMAGE}`, width: 1200, height: 630 },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Visa", item: `${SITE_URL}/visa` },
          { "@type": "ListItem", position: 3, name: "Visa Guide", item: PAGE_URL },
        ],
      },
      {
        "@type": "Article",
        "@id": `${PAGE_URL}#article`,
        headline: "Visa guide: choose the right visa and apply with confidence",
        description: DESCRIPTION,
        mainEntityOfPage: { "@id": `${PAGE_URL}#webpage` },
        url: PAGE_URL,
        datePublished: PUBLISHED,
        dateModified: UPDATED,
        inLanguage: "en",
        image: [`${SITE_URL}${OG_IMAGE}`],
        author: { "@type": "Organization", name: BRAND, url: SITE_URL },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "HowTo",
        "@id": `${PAGE_URL}#howto`,
        name: "How to apply for a visa",
        description: "A general step-by-step process for preparing and submitting a visa application through official channels.",
        step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text, url: `${PAGE_URL}#how-to-apply` })),
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function VisaGuidePage() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c") }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-[#e6f4fe] to-page pb-12 pt-10 text-fg dark:from-[#12263f] dark:to-page sm:pt-12" aria-labelledby="page-title">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-primary/20 blur-3xl dark:bg-primary/15" />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="text-sm">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li className="flex items-center gap-1.5">
                <Link prefetch={false} href="/" className="text-muted underline-offset-4 transition-colors hover:text-link hover:underline">Home</Link>
                <ChevronRight className="size-3.5 text-muted/70" aria-hidden="true" />
              </li>
              <li className="flex items-center gap-1.5">
                <Link prefetch={false} href="/visa" className="text-muted underline-offset-4 transition-colors hover:text-link hover:underline">Visa</Link>
                <ChevronRight className="size-3.5 text-muted/70" aria-hidden="true" />
              </li>
              <li><span aria-current="page" className="text-fg/90">Visa Guide</span></li>
            </ol>
          </nav>
          <p className="mt-6 text-sm font-semibold text-link">Visa guide</p>
          <h1 id="page-title" className="mt-2 max-w-3xl text-balance font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Visa guide: choose the right visa and apply with confidence
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            A clear, step-by-step guide to visa types, documents, official application channels and common mistakes, written for travellers, students and families.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#how-to-apply" className={btnPrimary}>See the steps <ArrowRight className="size-4" aria-hidden="true" /></a>
            <a href={whatsappHref("Hello Flyzan Holidays, I would like help choosing and applying for a visa.")} target="_blank" rel="noopener noreferrer" className={btnWhatsapp}>
              <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp us
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">
            By {BRAND} · Published <time dateTime={PUBLISHED}>{fmtDate(PUBLISHED)}</time> · Updated <time dateTime={UPDATED}>{fmtDate(UPDATED)}</time> · {READ_MINUTES} min read
          </p>
        </div>
      </section>

      <div className="bg-alt">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_280px]">
          <article className="min-w-0 space-y-14">
            {/* Quick facts */}
            <ul className="grid gap-3 sm:grid-cols-3" aria-label="Key points">
              {[
                { icon: Globe2, title: "Passport decides", text: "Your passport decides whether a visa is needed." },
                { icon: ClipboardList, title: "Official list wins", text: "The destination's checklist is the final word." },
                { icon: ShieldCheck, title: "No guarantees", text: "Only the authority can approve a visa." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className={card}>
                  <Icon className="size-6 text-link" aria-hidden="true" />
                  <p className="mt-3 font-semibold text-fg">{title}</p>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </li>
              ))}
            </ul>

            <section aria-labelledby="what-is-a-visa">
              <H2 id="what-is-a-visa">What a visa is and who needs one</H2>
              <div className="mt-4 space-y-4 leading-relaxed text-fg/90">
                <p>A visa is permission from a country&rsquo;s government to enter, stay or study there for a stated purpose and period. It is issued only by the destination authority, such as an embassy, a consulate, an immigration department or an official online portal.</p>
                <p>Whether you need a visa depends on the passport you travel on, not on where you live. Where you live mainly decides which embassy or visa centre accepts your application and which supporting documents you show. If you live in the UAE or Bangladesh, see our pages for <Link prefetch={false} href="/visa/from-dubai" className="text-link underline underline-offset-4">visa help from Dubai</Link> and <Link prefetch={false} href="/visa/from-bangladesh" className="text-link underline underline-offset-4">visa help from Bangladesh</Link>.</p>
              </div>
            </section>

            <section aria-labelledby="visa-types">
              <H2 id="visa-types">The main visa types compared</H2>
              <p className="mt-4 leading-relaxed text-fg/90">Official names and rules differ by country, so always use the destination&rsquo;s own terms. This table shows the general picture.</p>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card shadow-soft">
                <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                  <caption className="sr-only">Comparison of the main visa types: purpose, what applications usually need and what to watch for</caption>
                  <thead>
                    <tr className="bg-brand/10 text-fg">
                      <th scope="col" className="p-3 font-semibold">Visa type</th>
                      <th scope="col" className="p-3 font-semibold">Purpose</th>
                      <th scope="col" className="p-3 font-semibold">Usually needs</th>
                      <th scope="col" className="p-3 font-semibold">Watch out for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {VISA_TYPES.map((v) => (
                      <tr key={v.type} className="border-t border-line align-top">
                        <th scope="row" className="p-3 font-semibold text-fg">
                          <Link prefetch={false} href={v.href} className="text-link underline underline-offset-4">{v.type}</Link>
                        </th>
                        <td className="p-3 text-muted">{v.purpose}</td>
                        <td className="p-3 text-muted">{v.needs}</td>
                        <td className="p-3 text-muted">{v.watch}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">Some countries also use electronic authorisations such as ESTA (USA), eTA (Canada) and ETA (UK). These are online travel permissions for eligible nationalities and are not the same as a visa.</p>
            </section>

            <section aria-labelledby="how-to-apply">
              <H2 id="how-to-apply">How to apply, step by step</H2>
              <p className="mt-4 leading-relaxed text-fg/90">The order below works for most countries. Timelines and requirements are set by each authority, so treat this as a framework and confirm every point on the official page.</p>
              <ol className="mt-6 space-y-3">
                {STEPS.map((s, i) => (
                  <li key={s.title} className={`${card} flex gap-4`}>
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-brand font-semibold text-brand-fg">{i + 1}</span>
                    <div>
                      <h3 className="font-semibold text-fg">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm text-muted">Need an appointment? Read how <Link prefetch={false} href="/visa-appointment" className="text-link underline underline-offset-4">visa appointments</Link> usually work.</p>
            </section>

            <section aria-labelledby="documents">
              <H2 id="documents">Documents most applications need</H2>
              <p className="mt-4 leading-relaxed text-fg/90">The exact list is always the one published by the destination authority. These items appear on many checklists. See <Link prefetch={false} href="/visa-requirements" className="text-link underline underline-offset-4">visa requirements</Link> for destination-specific pages.</p>
              <Bullets items={DOCUMENTS} />
            </section>

            <section aria-labelledby="financial-evidence">
              <H2 id="financial-evidence">Financial evidence and bank statements</H2>
              <div className="mt-4 space-y-4 leading-relaxed text-fg/90">
                <p>Authorities use financial documents to judge whether you can fund the trip or studies and whether your story is consistent. The balance matters less than whether the money is traceable and explainable.</p>
                <p>Use the number of months, format and stamp or certification the authority asks for. If a sponsor pays, include the sponsor&rsquo;s identity, relationship and income documents. Never submit altered or borrowed statements. For more detail, read <Link prefetch={false} href="/blog/bank-statements-for-visa-applications" className="text-link underline underline-offset-4">bank statements for visa applications</Link> and <Link prefetch={false} href="/blog/proof-of-funds-for-student-visas" className="text-link underline underline-offset-4">proof of funds for student visas</Link>.</p>
              </div>
            </section>

            <section aria-labelledby="where-to-apply">
              <H2 id="where-to-apply">Where to apply: embassy, visa centre or online</H2>
              <div className="mt-4 space-y-4 leading-relaxed text-fg/90">
                <p>Some countries accept applications directly at an embassy, others use an authorised visa application centre, and many offer an official online portal or e-visa. Use only the channel linked from the destination government&rsquo;s website.</p>
                <p>Be careful with look-alike websites. Official fees are paid through the official system, and an embassy will not ask you to send money to a personal account.</p>
              </div>
            </section>

            <section aria-labelledby="timeline">
              <H2 id="timeline">Planning your timeline</H2>
              <div className="mt-4 space-y-4 leading-relaxed text-fg/90">
                <p>Processing times change with season, workload and application type, and only the authority can confirm them. Start as soon as the official window opens, allow time for appointments, translations and corrections, and avoid non-refundable bookings until you have a decision.</p>
                <p>For the Schengen Area, short stays are generally limited to 90 days in any 180-day period. Other destinations set their own limits, which are printed on the visa or stated by the authority. When your visa is approved, you can arrange <Link prefetch={false} href="/flights/international" className="text-link underline underline-offset-4">international flights</Link> and <Link prefetch={false} href="/tours/international" className="text-link underline underline-offset-4">tour packages</Link> with confidence.</p>
              </div>
            </section>

            <section aria-labelledby="mistakes">
              <H2 id="mistakes">Common mistakes to avoid</H2>
              <p className="mt-4 leading-relaxed text-fg/90">Most refusals and delays come from avoidable issues.</p>
              <Bullets items={MISTAKES} icon="warn" />
            </section>

            <section aria-labelledby="stay-safe">
              <H2 id="stay-safe">How to avoid visa scams</H2>
              <p className="mt-4 leading-relaxed text-fg/90">Visa fraud targets applicants every year. A few habits keep you safe.</p>
              <Bullets items={SAFETY} />
            </section>

            <section aria-labelledby="destinations">
              <H2 id="destinations">Visa guides by destination and situation</H2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {DESTINATIONS.map((d) => (
                  <li key={d.href}>
                    <Link prefetch={false} href={d.href} className="group block h-full rounded-2xl border border-line bg-card p-4 transition-colors hover:border-primary">
                      <span className="flex items-center justify-between gap-2 font-medium text-fg">{d.label}<ArrowRight className="size-4 shrink-0 text-link transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
                      <span className="mt-1 block text-sm text-muted">{d.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="official-sources">
              <H2 id="official-sources">Official sources</H2>
              <p className="mt-4 leading-relaxed text-fg/90">Always confirm requirements on the destination government&rsquo;s own website. These are good starting points.</p>
              <ul className="mt-4 space-y-2">
                {OFFICIAL_SOURCES.map((s) => (
                  <li key={s.href} className="flex gap-3">
                    <FileText className="mt-1 size-4 shrink-0 text-link" aria-hidden="true" />
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-link underline underline-offset-4">{s.label}</a>
                  </li>
                ))}
              </ul>
            </section>

            <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24">
              <h2 id="faq-heading" className="font-heading text-2xl font-semibold text-fg sm:text-3xl">Frequently asked questions</h2>
              <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-card">
                {FAQS.map((f) => (
                  <details key={f.q} className="group px-5 py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-fg [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <ChevronDown className="size-5 shrink-0 text-link transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <p className="rounded-2xl bg-card p-5 text-sm leading-relaxed text-muted ring-1 ring-line">
              This guide is general information, not legal or immigration advice. Rules change, so confirm details with the official authority before you apply. {BRAND} does not issue visas and cannot guarantee approval. Read our{" "}
              <Link prefetch={false} href="/visa-disclaimer" className="text-link underline">visa disclaimer</Link> and{" "}
              <Link prefetch={false} href="/editorial-guidelines" className="text-link underline">editorial guidelines</Link>.
            </p>
          </article>

          {/* Table of contents */}
          <aside className="lg:sticky lg:top-20 lg:self-start" aria-label="On this page">
            <nav className={card} aria-labelledby="toc-title">
              <p id="toc-title" className="font-heading text-sm font-semibold text-fg">On this page</p>
              <ol className="mt-3 space-y-2 text-sm">
                {TOC.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-muted transition-colors hover:text-link">{t.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        </div>

        {/* Consultation band */}
        <div className="container-x space-y-12 pb-14">
          <section aria-labelledby="cta-title" className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-[#e6f4fe] to-card p-8 shadow-soft dark:from-[#143252] dark:to-card sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-primary/20 blur-3xl" />
            <h2 id="cta-title" className="relative font-heading text-2xl font-semibold text-fg sm:text-3xl">Need help with your visa file?</h2>
            <p className="relative mt-3 max-w-xl text-muted">Tell us your passport, destination and travel plan. We will point you to the right official checklist and help you prepare a complete, honest application.</p>
            <div className="relative mt-6 flex flex-wrap gap-3">
              <Link prefetch={false} href="/contact#consultation" className={btnPrimary}>Free consultation</Link>
              <a href={whatsappHref("Hello Flyzan Holidays, I would like help with my visa application.")} target="_blank" rel="noopener noreferrer" className={btnWhatsapp}>
                <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp {contact.whatsappDisplay}
              </a>
              <a href={`mailto:${contact.email}`} className={btnOutline}>{contact.email}</a>
            </div>
          </section>

          {/* Related */}
          <section aria-labelledby="related-title">
            <h2 id="related-title" className="font-heading text-xl font-semibold text-fg">Related pages</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED.map((r) => (
                <li key={r.href}>
                  <Link prefetch={false} href={r.href} className="flex h-full items-center justify-between gap-2 rounded-2xl border border-line bg-card p-4 text-sm font-medium text-fg transition-colors hover:border-primary hover:text-link">
                    {r.label}
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}