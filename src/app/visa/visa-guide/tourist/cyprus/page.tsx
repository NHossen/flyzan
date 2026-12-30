import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, ChevronRight, Clock, Globe2, MessageCircle, TriangleAlert, Wallet } from "lucide-react";

/* app/visa/visa-guide/tourist/cyprus/page.tsx */

const SITE = "https://www.flyzan.com";
const URL_ = `${SITE}/visa/visa-guide/tourist/cyprus`;
const PUBLISHED = "2026-12-31";
const UPDATED = "2026-12-31";
const OG = { url: `${SITE}/brand-kit/icons/og-default.jpg`, width: 1200, height: 630, alt: "Flyzan Holidays Cyprus visa guide" };
const WA = "https://wa.me/8801631312524?text=" + encodeURIComponent("Hello Flyzan Holidays, I need help with an Cyprus tourist visa.");
const TITLE = "Cyprus Tourist Visa from Dubai & Bangladesh | Flyzan";
const DESC = "Cyprus tourist visa from Dubai and Bangladesh: Schengen visa exemption, documents, fees, VFS application steps and processing time. Checked December 2026.";
const INFO = "https://www.gov.cy/media/sites/145/2025/12/Information-on-visas.pdf";
const VFS = "https://visa.vfsglobal.com/are/en/cyp";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["Cyprus tourist visa", "Cyprus visa from Dubai", "Cyprus visa from Bangladesh", "Cyprus visa requirements", "Cyprus visa fees", "Cyprus visa documents", "Cyprus visa processing time", "Cyprus visa for UAE residents", "Cyprus visa with Schengen visa"],
  alternates: { canonical: URL_ },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "article", url: URL_, title: TITLE, description: DESC, siteName: "Flyzan Holidays", locale: "en_US", publishedTime: PUBLISHED, modifiedTime: UPDATED, section: "Visa guides", images: [OG] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [{ url: OG.url, alt: OG.alt }] },
};

type Block = { id: string; title: string; intro?: string; items: [string, string][] };

const BLOCKS: Block[] = [
  { id: "who", title: "Who needs a Cyprus visa?", intro: "Cyprus is in the EU but not yet fully in Schengen, so it issues its own national visa.", items: [
    ["EU and visa-free nationals", "Many passports, including UAE passports, can visit for short stays without a visa."],
    ["Double or multiple-entry Schengen visa", "A valid Category C visa covers stays up to 90 days in 180, ending no later than the visa expires."],
    ["Schengen or EU residence permit", "Residence permits and long-stay visas from Schengen and certain EU states can qualify. Irish permits are excluded."],
    ["Turkish and Azerbaijani nationals", "The Schengen document exemption does not apply. A Cyprus visa is required."],
    ["What does not qualify", "A single-entry Schengen visa, a UK or US visa, or a UAE residence visa on its own."],
  ] },
  { id: "cyprus-visa-from-bangladesh", title: "Cyprus visa from Bangladesh", intro: "Bangladeshi ordinary passport holders need a visa unless a Schengen document exempts them.", items: [
    ["Where to apply", "Sources disagree on whether files are taken in Dhaka or must be lodged in India. Confirm with the Cyprus High Commission in New Delhi (delhi.consulate@mfa.gov.cy) before paying anyone."],
    ["Before you travel to file", "Check whether you must attend in person for fingerprints and whether you need an Indian visa."],
    ["Financial evidence", "Recent bank statements that match your declared income."],
    ["Job or business", "Employer no objection letter and salary certificate, or trade licence and tax records."],
    ["Fee", "The standard adult fee is €90, plus any visa centre charge."],
  ] },
  { id: "cyprus-visa-from-dubai", title: "Cyprus visa from Dubai and the UAE", intro: "UAE residents who need a visa apply in person. The Cyprus Embassy in Abu Dhabi decides.", items: [
    ["Where to submit", "VFS Global in Dubai (Wafi Mall) or Abu Dhabi (World Trade Center Mall), by appointment. Syrian and Turkish nationals apply at the Embassy."],
    ["Who this covers", "Bangladeshi, Indian, Pakistani, Egyptian and other residents follow the rules for their own passport."],
    ["Employer letter", "An original NOC or salary certificate addressed to the Cyprus Embassy in Abu Dhabi, less than a month old."],
    ["Service fee", "VFS Global charges about AED 29 in addition to the visa fee. Check the current amount."],
    ["10-year UAE residence", "It does not remove the Cyprus visa requirement. This differs from the Albania rule."],
  ] },
  { id: "types", title: "Cyprus visa types", intro: "Tourists apply for a short-stay Category C visa.", items: [
    ["Category C short stay", "Up to 90 days in any 180 days, with single or multiple entry."],
    ["Category A airport transit", "Only for certain nationalities changing flights airside."],
    ["Long stay", "Work, study and residence use separate permits."],
    ["Tourist visa limits", "It does not permit work and is not valid for Schengen countries."],
  ] },
  { id: "documents", title: "Cyprus tourist visa documents", intro: "The VFS or mission checklist for your nationality is final.", items: [
    ["Passport", "Valid at least 3 months beyond departure, issued within 10 years, with blank pages."],
    ["Application form and photos", "Completed and signed, with 2 recent photos."],
    ["Travel insurance", "At least €30,000 cover, valid in Cyprus for the whole stay."],
    ["Flight reservation", "Return itinerary. Do not buy a non-refundable ticket first."],
    ["Accommodation", "Hotel booking, or a host's invitation or hosting form."],
    ["Funds", "Bank statements for the last 3 to 6 months."],
    ["Employment", "NOC, salary certificate and leave approval, or trade licence."],
    ["UAE residents", "Residence visa and Emirates ID copies."],
    ["Travel history", "Previous visas and entry stamps."],
    ["Cover letter", "Purpose, dates, plan and who is paying."],
  ] },
  { id: "apply", title: "How to apply for a Cyprus visa", intro: "Cyprus visitor applications in the UAE are filed on paper, not as an e-visa.", items: [
    ["Check exemption", "Look at your passport and any Schengen or EU documents."],
    ["Confirm your filing centre", "Use the one serving your country of residence."],
    ["Book an appointment", "Reserve a slot with VFS Global or the mission."],
    ["Prepare the file", "Complete the form and arrange documents and insurance."],
    ["Submit and pay", "Attend in person, give biometrics if asked and pay the fees."],
    ["Track and collect", "Respond to requests, then check every detail on the visa sticker."],
  ] },
  { id: "processing", title: "Processing time and when to apply", intro: "Allow at least 15 working days. Extra review can take it to 45.", items: [
    ["Application window", "Apply no more than 6 months and no less than 15 days before travel."],
    ["Recommended", "Start 6 to 8 weeks ahead for summer and holidays."],
  ] },
  { id: "cost", title: "Cyprus visa fees", intro: "Fees are not refunded after a refusal. Confirm before paying.", items: [
    ["Adults", "€90 for single or multiple entry."],
    ["Children 6 to 12", "€45."],
    ["Children under 6", "No visa fee."],
    ["Other charges", "Reduced rates apply to some nationalities. VFS, insurance and Flyzan service fees are separate."],
  ] },
  { id: "mistakes", title: "Refusal risks and mistakes", intro: "If refused, read the reason given and any appeal instructions.", items: [
    ["Relying on the wrong visa", "Single-entry Schengen, UK and US visas do not give entry."],
    ["Old employer letter", "Get a fresh, signed and stamped original."],
    ["Weak insurance", "Submit a certificate, not just an insurance card."],
    ["Unexplained funds", "Explain large or recent deposits."],
    ["Inconsistent plans", "Match dates across flights, hotel, leave and cover letter."],
  ] },
  { id: "entry", title: "Arriving in Cyprus", intro: "Border officers make the final decision.", items: [
    ["Use a legal entry point", "Arrive through Larnaca or Paphos airport or an authorised port such as Limassol. The Republic treats entry through the north as irregular."],
    ["Carry", "Passport, visa or qualifying document, return ticket, accommodation, funds and insurance."],
    ["Crossing the Green Line", "Carry your passport and check the crossing rules for your nationality first."],
  ] },
  { id: "schengen", title: "Cyprus and Schengen in 2027", intro: "Full accession is targeted for 1 July 2027 but is not yet approved.", items: [
    ["Today", "A Cyprus visa does not let you enter Schengen countries."],
    ["Travelling after mid-2027", "Recheck the rules. Visa arrangements are expected to change if accession goes ahead."],
  ] },
  { id: "travel", title: "Places to visit in Cyprus", intro: "", items: [
    ["Nicosia", "The walled old city."],
    ["Limassol", "Seafront, old town and nearby Kourion."],
    ["Paphos", "UNESCO-listed archaeological sites."],
    ["Larnaca", "Salt lake and palm-lined promenade."],
    ["Ayia Napa and Protaras", "Beaches and clear water."],
    ["Troodos", "Mountain villages and painted churches."],
  ] },
  { id: "itinerary", title: "Sample Cyprus itineraries", intro: "", items: [
    ["4 days", "Larnaca, Nicosia and Limassol."],
    ["7 days", "Add Paphos and Kourion."],
    ["10 days", "Add Troodos and Ayia Napa."],
    ["Getting around", "Buses link the main towns. A rental car is easier, and traffic drives on the left."],
  ] },
  { id: "practical", title: "Practical travel tips", intro: "", items: [
    ["Money", "The currency is the euro."],
    ["Language", "Greek and Turkish are official. English is widely spoken."],
    ["Power", "230 V, UK-style three-pin sockets."],
    ["Emergency", "Dial 112."],
    ["Best time", "April to June and September to October are milder than midsummer."],
  ] },
  { id: "verification", title: "How this guide was verified", intro: "Last checked: 31 December 2026. Prepared by Flyzan Holidays.", items: [
    ["Sources", "The Schengen exemption follows a Cyprus government visa information sheet. Fees, processing and filing details come from secondary reports of official guidance."],
    ["Confirm before filing", "Fees, VFS locations, processing time and the route for Bangladesh."],
  ] },
];

const FAQS: [string, string][] = [
  ["Do Bangladeshi citizens need a Cyprus visa?", "Yes, unless they hold a qualifying Schengen or EU document."],
  ["Can I apply for a Cyprus visa from Dubai?", "Yes. UAE residents file in person through VFS Global, and the Embassy in Abu Dhabi decides."],
  ["Can UAE residents visit Cyprus without a visa?", "Not on UAE residence alone. It depends on your passport and other documents."],
  ["Does a UAE Golden Visa work for Cyprus?", "No, not on its own."],
  ["Can I visit Cyprus with a Schengen visa?", "Yes, with a valid double or multiple-entry Category C visa, except Turkish and Azerbaijani nationals."],
  ["Does a single-entry Schengen visa work?", "No."],
  ["Can I use a UK or US visa?", "No. They are not a Cyprus visa exemption."],
  ["Is Cyprus part of Schengen?", "Not fully. Accession is targeted for 1 July 2027 and needs approval."],
  ["How much is the Cyprus visa fee?", "€90 for adults and €45 for ages 6 to 12. Under 6 pay no visa fee. Some nationalities pay less."],
  ["How long does processing take?", "At least 15 working days, and up to 45 if more checks are needed."],
  ["Is there a Cyprus tourist e-visa?", "Do not rely on e-visa websites. Visitor applications are filed through a mission or its appointed centre."],
  ["Is travel insurance required?", "Yes, with at least €30,000 cover for the whole stay."],
  ["Can I travel with my family?", "Yes. Each traveller needs a passport and a visa or exemption."],
  ["Can I extend a tourist stay?", "Do not assume so. Ask the Cyprus migration authorities before your stay ends."],
  ["Can I work on a tourist visa?", "No."],
  ["Does a visa guarantee entry?", "No. Border officers make the final decision."],
];

const ORG = { "@id": `${SITE}/#organization` };

const SOURCES = [
  ["Cyprus government visa information (PDF)", INFO],
  ["VFS Global: Cyprus visas in the UAE", VFS],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${URL_}#webpage`, url: URL_, name: TITLE, description: DESC, inLanguage: "en", datePublished: PUBLISHED, dateModified: UPDATED, isPartOf: { "@id": `${SITE}/#website` }, breadcrumb: { "@id": `${URL_}#breadcrumb` } },
    { "@type": "BreadcrumbList", "@id": `${URL_}#breadcrumb`, itemListElement: [["Home", SITE], ["Visa", `${SITE}/visa`], ["Visa Guide", `${SITE}/visa/visa-guide`], ["Cyprus Tourist Visa", URL_]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    { "@type": "Article", "@id": `${URL_}#article`, headline: "Cyprus Tourist Visa from Dubai and Bangladesh", description: DESC, inLanguage: "en", image: [OG.url], datePublished: PUBLISHED, dateModified: UPDATED, mainEntityOfPage: { "@id": `${URL_}#webpage` }, author: ORG, publisher: ORG, about: { "@type": "Country", name: "Cyprus" }, citation: SOURCES.map(([, href]) => href) },
    { "@type": "FAQPage", "@id": `${URL_}#faqpage`, mainEntity: FAQS.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ],
};

// Contextual references shown under the matching section
const NOTES: Record<string, [string, string][]> = {
  who: [[INFO, "Cyprus government visa information"]],
  "cyprus-visa-from-bangladesh": [["/visa/from-bangladesh", "Flyzan visa help from Bangladesh"]],
  "cyprus-visa-from-dubai": [["/visa/from-dubai", "Flyzan visa help from Dubai"], [VFS, "VFS Global Cyprus (UAE)"]],
  apply: [["/visa/visa-guide", "General visa application guide"]],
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
  ["Schengen document", "Qualifying visa or residence permit", "Up to 90 days, limited by document validity"],
  ["Category C visa", "Visa-required travellers", "Up to 90 days in 180"],
  ["Residence permit", "Work, study or family purposes", "Long stay"],
];

const TOC = [["routes", "Entry options compared"], ...BLOCKS.map((b) => [b.id, b.title]), ["sources", "Official sources"], ["faq", "FAQs"]];

const RELATED = [["/visa", "All visa services"], ["/visa/visa-guide", "Visa guide"], ["/visa-requirements", "Visa requirements"], ["/visa/tourist-visa", "Tourist visa"], ["/visa/from-dubai", "Visa help from Dubai"], ["/visa/from-bangladesh", "Visa help from Bangladesh"], ["/flights/international", "International flights"], ["/tours/international", "International tour packages"], ["/visa/visa-guide/tourist/albania", "Albania tourist visa"], ["/contact", "Contact Flyzan Holidays"]];

export default function CyprusTouristVisaPage() {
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
              <li><span aria-current="page" className="text-fg/90">Cyprus Tourist Visa</span></li>
            </ol>
          </nav>
          <p className="mt-6 text-sm font-semibold text-link">Visa guide</p>
          <h1 id="page-title" className="mt-2 max-w-3xl text-balance font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Cyprus Tourist Visa from Dubai and Bangladesh</h1>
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
                { icon: Wallet, title: "Visa fee", text: "€90 standard adult fee." },
                { icon: Clock, title: "90 days in 180", text: "Short-stay limit." },
                { icon: Globe2, title: "Apply in person", text: "Through a mission or VFS." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className={card}>
                  <Icon className="size-6 text-link" aria-hidden="true" />
                  <p className="mt-3 font-semibold text-fg">{title}</p>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </li>
              ))}
            </ul>

            <section aria-labelledby="routes">
              <h2 id="routes" className={h2}>Cyprus entry options compared</h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card shadow-soft">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <caption className="sr-only">Cyprus entry options, eligibility and stay</caption>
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
              General information, not legal or immigration advice. Confirm rules on the <a href={INFO} target="_blank" rel="noopener noreferrer" className={link}>Cyprus government visa information</a>. Flyzan Holidays does not issue visas or guarantee approval. Read our <Link prefetch={false} href="/visa-disclaimer" className={link}>visa disclaimer</Link> and <Link prefetch={false} href="/editorial-guidelines" className={link}>editorial guidelines</Link>.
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
            <h2 id="cta-title" className="relative font-heading text-2xl font-semibold text-fg sm:text-3xl">Need help with your Cyprus visa?</h2>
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