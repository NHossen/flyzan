import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, ChevronRight, Clock, Globe2, MessageCircle, TriangleAlert, Wallet } from "lucide-react";

/* app/visa/visa-guide/tourist/albania/page.tsx */

const SITE = "https://www.flyzan.com";
const URL_ = `${SITE}/visa/visa-guide/tourist/albania`;
const PUBLISHED = "2026-12-31";
const UPDATED = "2026-12-31";
const OG = { url: `${SITE}/brand-kit/icons/og-default.jpg`, width: 1200, height: 630, alt: "Flyzan Holidays Albania visa guide" };
const WA = "https://wa.me/8801631312524?text=" + encodeURIComponent("Hello Flyzan Holidays, I need help with an Albania tourist visa.");
const TITLE = "Albania Tourist Visa from Dubai & Bangladesh | Flyzan";
const DESC = "Albania tourist visa guide for Dubai, UAE and Bangladesh: visa-free exemptions, e-visa steps, documents, processing and travel tips.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["Albania tourist visa", "Albania visa from Dubai", "Albania visa from Bangladesh", "Albania e-visa", "Albania visa requirements", "Albania visa for UAE residents"],
  alternates: { canonical: URL_ },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "article", url: URL_, title: TITLE, description: DESC, siteName: "Flyzan Holidays", locale: "en_US", publishedTime: PUBLISHED, modifiedTime: UPDATED, images: [OG] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [OG.url] },
};

type Block = { id: string; title: string; intro?: string; items: [string, string][] };

const BLOCKS: Block[] = [
  { id: "who", title: "Who needs an Albania visa?", intro: "Your passport decides first. Certain visas and residence permits can remove the requirement.", items: [
    ["Visa-free nationalities", "Nationals who can visit the Schengen Area visa-free can also enter Albania without a visa."],
    ["Used multiple-entry Schengen visa", "Holders of a valid multiple-entry Schengen visa already used in the Schengen Area can enter visa-free."],
    ["US or UK documents", "A valid, previously used multiple-entry US or UK visa, or residence permit, is also reported to qualify."],
    ["Schengen residence permit", "A valid permit allows visa-free entry."],
    ["UAE 10-year residence", "A 10-year UAE residence permit with at least one year left on entry qualifies."],
    ["Everyone else", "Apply for a visa before travelling. Iranian nationals need a visa even with Schengen documents."],
  ] },
  { id: "albania-visa-from-bangladesh", title: "Albania visa from Bangladesh", intro: "Bangladeshi ordinary passport holders need a visa unless a document exemption applies.", items: [
    ["Online first", "Start on e-visa.al, upload your documents and pay the fee shown there."],
    ["Which mission", "Albania is reported to have no embassy in Bangladesh. Check on the portal which mission handles your file and whether an in-person visit is needed."],
    ["Documents", "Passport, photo, bank statements, job or business proof, accommodation and return ticket."],
  ] },
  { id: "albania-visa-from-dubai", title: "Albania visa from Dubai and the UAE", intro: "An ordinary two or three year UAE residence visa does not give visa-free entry.", items: [
    ["UAE Golden Visa", "A 10-year residence permit with a year or more remaining qualifies for visa-free entry."],
    ["Ordinary UAE residence", "You need a visa unless your passport or another visa or permit exempts you."],
    ["Saudi and Qatari nationals", "A tourism exemption ran from 15 April to 31 December 2026. Check whether it has been renewed before travelling in 2027."],
    ["Residents' documents", "Emirates ID, residence proof, salary certificate or NOC and UAE bank statements."],
  ] },
  { id: "eligibility-examples", title: "Practical eligibility examples", intro: "Ask what passport you hold, then what visas and permits you carry.", items: [
    ["Bangladeshi with UAE 2-year residence", "A visa is needed."],
    ["Indian with a used multiple-entry Schengen visa", "Visa-free entry can apply while the visa is valid."],
    ["Unused Schengen visa", "It does not meet the previously used condition."],
    ["Single-entry Schengen visa", "It does not meet the multiple-entry condition."],
  ] },
  { id: "types", title: "Albania visa types", intro: "", items: [
    ["Type C short stay", "Up to 90 days within any 180 days. It may allow one, two or multiple entries."],
    ["Type D long stay", "For longer purposes such as work, study or family reunion, usually followed by a residence permit."],
    ["Tourist visa limits", "It does not give permission to work."],
  ] },
  { id: "documents", title: "Albania tourist visa documents", intro: "", items: [
    ["Passport", "Valid at least 3 months beyond your stay, with blank pages."],
    ["Photo and passport scan", "Clear and in the format the portal requests."],
    ["Application form", "Completed online, matching your passport exactly."],
    ["Accommodation", "Hotel booking or details of where you will stay."],
    ["Funds", "Bank statements and income proof covering your stay and return."],
    ["Travel plan", "Return or onward booking and itinerary."],
    ["Occupation", "Employment letter, trade licence or enrolment letter."],
    ["Insurance", "Travel medical insurance covering your dates."],
  ] },
  { id: "apply", title: "How to apply for an Albania e-visa", intro: "", items: [
    ["Check exemption", "Confirm your passport and existing visas or permits."],
    ["Create an account", "Register on the official e-visa.al portal."],
    ["Complete the form", "Choose Type C and your purpose, then enter your details."],
    ["Upload and pay", "Add readable documents and pay only through the official channel."],
    ["Track and respond", "Watch for requests for more documents or an appointment."],
    ["Check the decision", "Verify name, passport number, dates and entries before flying."],
  ] },
  { id: "applicant-profiles", title: "Documents by applicant type", intro: "Helpful evidence. The portal checklist decides what is required.", items: [
    ["Salaried", "Salary certificate, approved leave and salary account statement."],
    ["Business owner", "Trade licence, tax records and company statements."],
    ["Freelancer", "Contracts, invoices and matching payments."],
    ["Student", "Enrolment letter and sponsor funds."],
    ["Family", "Marriage and birth certificates, and consent for a child travelling without both parents."],
  ] },
  { id: "processing", title: "Processing time and when to apply", intro: "No processing time is guaranteed.", items: [
    ["Plan ahead", "Start four to six weeks before travel, earlier for summer."],
    ["Delays", "Holidays, peak season and extra document requests add time."],
    ["Bookings", "Avoid non-refundable tickets until you have a decision."],
  ] },
  { id: "cost", title: "Albania visa fees", intro: "Published third-party figures do not agree, so confirm the amount on the official portal.", items: [
    ["Government fee", "Shown during your official application. Treat other quoted figures as estimates."],
    ["Flyzan service fee", "Optional and separate. Ask for a written quote and refund terms."],
  ] },
  { id: "mistakes", title: "Refusal risks and mistakes", intro: "", items: [
    ["Assuming UAE residence is enough", "Only the 10-year permit gives the UAE-based exemption."],
    ["Mismatched details", "Names, dates and passport numbers must agree."],
    ["Unexplained funds", "Use genuine statements and explain large deposits."],
    ["Unclear purpose", "Give a realistic itinerary and reasons to return."],
    ["Unofficial websites", "Apply on e-visa.al."],
  ] },
  { id: "entry", title: "Arriving in Albania", intro: "Border officers make the final entry decision.", items: [
    ["Carry", "Passport, visa or qualifying documents, return ticket, accommodation, funds and insurance."],
    ["Exemption documents", "Carry the original passport containing the used visa, or your residence card."],
    ["Leave in time", "Those entering on Schengen documents must leave at least 3 days before they expire."],
    ["Airport", "Most visitors arrive at Tirana International Airport."],
  ] },
  { id: "visa-vs-residence", title: "Tourist visa vs residence permit", intro: "", items: [
    ["Tourist visa", "A short visit only."],
    ["Residence permit", "Needed to live, work or study longer, with separate requirements."],
  ] },
  { id: "travel", title: "Places to visit in Albania", intro: "", items: [
    ["Tirana", "Skanderbeg Square, Bunk'Art and lively cafés."],
    ["Berat and Gjirokastër", "UNESCO-listed Ottoman-era towns."],
    ["Saranda and Ksamil", "Beaches, with Butrint archaeological park nearby."],
    ["Theth and Valbona", "Mountain villages and a well-known hiking route."],
  ] },
  { id: "itinerary", title: "Sample Albania itineraries", intro: "", items: [
    ["4 days", "Tirana and Krujë, then Berat."],
    ["7 days", "Add Gjirokastër, Saranda and Butrint."],
    ["10 days", "Add Shkodër and the Albanian Alps in the warmer months."],
  ] },
  { id: "practical", title: "Practical travel tips", intro: "", items: [
    ["Money", "The currency is the lek (ALL). Carry cash outside larger cities."],
    ["Power", "230 V with two-pin sockets."],
    ["Emergency", "Dial 112."],
    ["Best time", "May to June and September are pleasant. July and August are busy."],
  ] },
  { id: "verification", title: "How this guide was verified", intro: "Last checked: 31 December 2026. Prepared by Flyzan Holidays.", items: [
    ["Official source", "The Schengen, UAE 10-year and Saudi or Qatar exemptions follow the e-visa.al notice."],
    ["Secondary sources", "US and UK document exemptions and mission coverage need confirmation."],
    ["Not confirmed", "Current fee and processing time."],
  ] },
];

const FAQS: [string, string][] = [
  ["Do Bangladeshi citizens need an Albania visa?", "Yes, unless a qualifying visa or residence permit exempts them."],
  ["Can I visit Albania from Dubai without a visa?", "Only if your nationality is exempt or you hold a qualifying visa or permit, such as a 10-year UAE residence."],
  ["Does a 2-year UAE residence visa work?", "No, not on its own."],
  ["Does a UAE Golden Visa allow visa-free entry?", "Yes, a 10-year permit with at least one year remaining."],
  ["Can I enter with a Schengen visa?", "Yes, if it is valid, multiple-entry and previously used."],
  ["How long can I stay on a Type C visa?", "Up to 90 days within 180, subject to the visa's validity and conditions."],
  ["How much is the Albania visa fee?", "Confirm it on the official portal, as published figures differ."],
  ["How long does processing take?", "It varies. Apply several weeks before travel."],
  ["Is there an Albanian embassy in Bangladesh?", "None is reported. Check mission coverage on the official portal."],
  ["Can I work on a tourist visa?", "No."],
  ["Is Albania part of the Schengen Area?", "No. An Albanian visa does not let you enter Schengen countries."],
  ["Is travel insurance needed?", "Check the portal checklist. It is strongly advisable."],
  ["Should I book flights before applying?", "Use a flexible booking until you have a decision."],
  ["Can I reapply after a refusal?", "Generally yes, after fixing the reasons given."],
  ["Is approval guaranteed?", "No. Only Albanian authorities decide."],
];

const ORG = { "@id": `${SITE}/#organization` };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${URL_}#webpage`, url: URL_, name: TITLE, description: DESC, inLanguage: "en", datePublished: PUBLISHED, dateModified: UPDATED, isPartOf: { "@id": `${SITE}/#website` }, breadcrumb: { "@id": `${URL_}#breadcrumb` } },
    { "@type": "BreadcrumbList", "@id": `${URL_}#breadcrumb`, itemListElement: [["Home", SITE], ["Visa", `${SITE}/visa`], ["Visa Guide", `${SITE}/visa/visa-guide`], ["Albania Tourist Visa", URL_]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    { "@type": "Article", "@id": `${URL_}#article`, headline: "Albania Tourist Visa from Dubai and Bangladesh", description: DESC, inLanguage: "en", image: [OG.url], datePublished: PUBLISHED, dateModified: UPDATED, mainEntityOfPage: { "@id": `${URL_}#webpage` }, author: ORG, publisher: ORG },
    { "@type": "FAQPage", "@id": `${URL_}#faqpage`, mainEntity: FAQS.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ],
};

// Contextual references shown under the matching section
const NOTES: Record<string, [string, string][]> = {
  who: [["https://e-visa.al/apply", "Official exemption notice"]],
  "albania-visa-from-bangladesh": [["/visa/from-bangladesh", "Flyzan visa help from Bangladesh"]],
  "albania-visa-from-dubai": [["/visa/from-dubai", "Flyzan visa help from Dubai"]],
  apply: [["https://e-visa.al", "Apply on e-visa.al"], ["/visa/visa-guide", "General visa application guide"]],
  cost: [["/contact", "Ask for a written service quote"]],
  itinerary: [["/tours/international", "International tour packages"], ["/flights/international", "International flights"]],
};

const btn = "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all duration-200 focus-visible:outline-offset-4 active:scale-[0.98]";
const btnPrimary = `${btn} bg-brand text-brand-fg shadow-[0_10px_28px_-12px_rgb(24_130_255/0.8)] hover:-translate-y-px hover:bg-primary-hover`;
const btnOutline = `${btn} border border-fg/25 text-fg hover:border-primary hover:bg-brand/10 hover:text-link`;
const btnWhatsapp = `${btn} bg-[#128c4a] text-white hover:bg-[#0f7a40]`;
const card = "rounded-2xl border border-line bg-card p-5 shadow-soft";
const link = "text-link underline underline-offset-4";
const h2 = "scroll-mt-24 font-heading text-2xl font-semibold text-fg sm:text-3xl";

const ROUTES = [
  ["Visa-free nationality", "Eligible passports", "Usually up to 90 days in 180"],
  ["Document exemption", "Qualifying visa or residence permit", "Up to 90 days, limited by document validity"],
  ["Type C visa", "Visa-required travellers", "Up to 90 days in 180"],
  ["Type D visa", "Work, study or family purposes", "Long stay"],
];

const SOURCES = [
  ["Albania e-Visa portal", "https://e-visa.al"],
  ["Official exemption notice", "https://e-visa.al/apply"],
  ["Ministry visa regime", "https://punetejashtme.gov.al/en/regjimi-i-vizave-per-te-huajt/"],
  ["Ministry visa application", "https://punetejashtme.gov.al/en/aplikim-per-vize/"],
];

const TOC = [["routes", "Entry options compared"], ...BLOCKS.map((b) => [b.id, b.title]), ["sources", "Official sources"], ["faq", "FAQs"]];

const RELATED = [["/visa", "All visa services"], ["/visa/visa-guide", "Visa guide"], ["/visa-requirements", "Visa requirements"], ["/visa/tourist-visa", "Tourist visa"], ["/visa/from-dubai", "Visa help from Dubai"], ["/visa/from-bangladesh", "Visa help from Bangladesh"], ["/flights/international", "International flights"], ["/tours/international", "International tour packages"], ["/contact", "Contact Flyzan Holidays"]];

export default function AlbaniaTouristVisaPage() {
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
              <li><span aria-current="page" className="text-fg/90">Albania Tourist Visa</span></li>
            </ol>
          </nav>
          <p className="mt-6 text-sm font-semibold text-link">Visa guide</p>
          <h1 id="page-title" className="mt-2 max-w-3xl text-balance font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Albania Tourist Visa from Dubai and Bangladesh</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">Exemptions, documents, application steps and trip planning for Bangladeshi passport holders, UAE residents and other travellers.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#apply" className={btnPrimary}>See the steps <ArrowRight className="size-4" aria-hidden="true" /></a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className={btnWhatsapp}><MessageCircle className="size-5" aria-hidden="true" /> WhatsApp us</a>
          </div>
          <p className="mt-6 text-sm text-muted">By Flyzan Holidays · Updated and checked <time dateTime={UPDATED}>31 December 2026</time> · 9 min read</p>
        </div>
      </section>

      <div className="bg-alt">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_280px]">
          <article className="min-w-0 space-y-14">
            <ul className="grid gap-3 sm:grid-cols-3" aria-label="Key points">
              {[
                { icon: Wallet, title: "Check the fee", text: "Confirm it on the official portal." },
                { icon: Clock, title: "90 days in 180", text: "Short-stay limit." },
                { icon: Globe2, title: "Online application", text: "Start at e-visa.al." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className={card}>
                  <Icon className="size-6 text-link" aria-hidden="true" />
                  <p className="mt-3 font-semibold text-fg">{title}</p>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </li>
              ))}
            </ul>

            <section aria-labelledby="routes">
              <h2 id="routes" className={h2}>Albania entry options compared</h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card shadow-soft">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <caption className="sr-only">Albania entry options, eligibility and stay</caption>
                  <thead><tr className="bg-brand/10 text-fg">{["Option", "Who", "Stay"].map((c) => <th key={c} scope="col" className="p-3 font-semibold">{c}</th>)}</tr></thead>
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
              General information, not legal or immigration advice. Confirm rules on the <a href="https://e-visa.al" target="_blank" rel="noopener noreferrer" className={link}>official Albania e-visa portal</a>. Flyzan Holidays does not issue visas or guarantee approval. Read our <Link prefetch={false} href="/visa-disclaimer" className={link}>visa disclaimer</Link> and <Link prefetch={false} href="/editorial-guidelines" className={link}>editorial guidelines</Link>.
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
            <h2 id="cta-title" className="relative font-heading text-2xl font-semibold text-fg sm:text-3xl">Need help with your Albania visa?</h2>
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