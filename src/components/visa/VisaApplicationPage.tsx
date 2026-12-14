import Link from "next/link";
import { ExternalLink, MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink, ExternalButton } from "@/components/shared/Button";
import { ConsultationBand } from "@/components/shared/ConsultationBand";
import { Faq } from "@/components/shared/Faq";
import { Icon } from "@/components/shared/Icon";
import { Notice } from "@/components/shared/Notice";
import { PageHero } from "@/components/shared/PageHero";
import { VISA_NOTICE } from "@/data/services/catalog";
import { applicationCountries, CORE_STUDY_DOCUMENTS, CORE_TOURIST_DOCUMENTS, DATA_REVIEWED, type ApplicationCountry } from "@/data/visa";
import { whatsappLink } from "@/config/brand";
import { getVisaCountry } from "@/data/countries/visaCountries";
import { faqSchema, howToSchema, serviceSchema, webPageSchema } from "@/lib/seo/schema";
import { kindPath, shortVisaName, studyFaqs, studyMeta, touristFaqs, touristMeta, type VisaKind } from "@/lib/visa/content";
import type { Faq as FaqItem, TitledText } from "@/types";

/**
 * ONE format for every country page. Student and tourist pages share the same skeleton:
 * quick facts → overview → steps → documents → (money / language / timing) → scholarships (student) → mistakes → sources → FAQ → CTA.
 */
export function VisaApplicationPage({ c, kind }: { c: ApplicationCountry; kind: VisaKind }) {
  const student = kind === "student";
  const info = student ? c.study : c.tourist;
  const meta = student ? studyMeta(c) : touristMeta(c);
  const faqs: FaqItem[] = student ? studyFaqs(c) : touristFaqs(c);
  const path = meta.path;
  const otherKind: VisaKind = student ? "tourist" : "student";
  const h1 = student ? `${c.name} student visa application guide` : `${c.name} tourist visa application guide`;
  const steps: TitledText[] = info.steps;

  const facts: { label: string; value: string }[] = student
    ? [
        { label: "Visa", value: c.study.visaName },
        { label: "Authority", value: c.study.authority },
        { label: "Where to apply", value: c.study.applyVia },
        { label: "Main intakes", value: c.study.intakes },
      ]
    : [
        { label: "Visa", value: c.tourist.visaName },
        { label: "Authority", value: c.tourist.authority },
        { label: "Where to apply", value: c.tourist.applyVia },
        { label: "Stay", value: c.tourist.stay },
      ];

  const toc = [
    { id: "facts", label: "Quick facts" },
    { id: "steps", label: "How to apply" },
    { id: "documents", label: "Documents" },
    ...(student ? [{ id: "requirements", label: "Funds & language" }, { id: "scholarships", label: "Scholarships" }] : []),
    { id: "mistakes", label: "Mistakes to avoid" },
    { id: "sources", label: "Official sources" },
    { id: "faq-heading", label: "FAQ" },
  ];

  const waMsg = `Hello Flyzan Holidays, I would like help with a ${c.name} ${student ? "student" : "tourist"} visa application.`;
  const others = applicationCountries.filter((x) => x.slug !== c.slug).slice(0, 6);
  const specificDocs = info.documents;
  const coreDocs = student ? CORE_STUDY_DOCUMENTS : CORE_TOURIST_DOCUMENTS;

  return (
    <main id="main">
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Visa", href: "/visa" },
          { name: student ? "Student visa" : "Tourist visa", href: `/visa/${kind}-visa` },
          { name: c.name, href: path },
        ]}
        eyebrow={`${student ? "Student visa" : "Tourist visa"} · ${c.region}`}
        title={h1}
        intro={info.intro}
        actions={
          <>
            <ButtonLink href="/contact#consultation" size="lg">Free consultation</ButtonLink>
            <ExternalButton href={whatsappLink(waMsg)} variant="outline" size="lg">
              <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp
            </ExternalButton>
          </>
        }
      >
        <nav aria-label="On this page" className="scrollbar-none -mx-1 mt-8 flex gap-1.5 overflow-x-auto px-1 pb-1">
          {toc.map((t) => (
            <a key={t.id} href={`#${t.id}`} className="shrink-0 rounded-full border border-line bg-card/80 px-3.5 py-1.5 text-xs font-medium text-fg/85 transition-colors hover:border-primary hover:text-link">
              {t.label}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="bg-alt">
        <article className="container-x space-y-14 py-14">
          {/* Quick facts */}
          <section id="facts" aria-labelledby="facts-title" className="scroll-mt-24">
            <h2 id="facts-title" className="font-heading text-2xl font-semibold text-fg">{c.name} {student ? "student" : "tourist"} visa at a glance</h2>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-line bg-card p-5">
                  <dt className="text-xs font-semibold text-link">{f.label}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
            {student && (
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {c.whyStudy.map((w) => (
                  <li key={w} className="flex items-start gap-3 rounded-2xl bg-card p-4 text-sm text-fg ring-1 ring-line">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-link" />
                    {w}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Steps: a real sequence, so numbered */}
          <section id="steps" aria-labelledby="steps-title" className="scroll-mt-24">
            <h2 id="steps-title" className="font-heading text-2xl font-semibold text-fg">How to apply: step by step</h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.title} id={`step-${i + 1}`} className="scroll-mt-24 rounded-2xl border border-line bg-card p-6">
                  <span className="grid size-9 place-items-center rounded-full bg-brand/15 text-sm font-semibold text-link" aria-hidden="true">{i + 1}</span>
                  <h3 className="mt-4 font-heading text-base font-semibold text-fg">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Documents */}
          <section id="documents" aria-labelledby="docs-title" className="scroll-mt-24 rounded-3xl bg-card p-6 ring-1 ring-line sm:p-8">
            <h2 id="docs-title" className="font-heading text-2xl font-semibold text-fg">Documents for a {c.name} {student ? "student" : "tourist"} visa</h2>
            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-link">Core documents</h3>
                <ul className="mt-3 space-y-2.5">
                  {coreDocs.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm text-fg">
                      <Icon name="check" className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-link">Specific to {c.name}</h3>
                <ul className="mt-3 space-y-2.5">
                  {specificDocs.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm text-fg">
                      <Icon name="check" className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-6 text-xs text-muted">This is a general guide. The embassy or authority publishes the definitive list for your nationality and case.</p>
          </section>

          {/* Funds, language, timing, work (student only) */}
          {student && (
            <section id="requirements" aria-labelledby="req-title" className="scroll-mt-24">
              <h2 id="req-title" className="font-heading text-2xl font-semibold text-fg">Funds, language, timing and work in {c.name}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { t: "Proof of funds", x: c.study.funds },
                  { t: "Language requirement", x: c.study.language },
                  { t: "Intakes and timing", x: c.study.intakes },
                  { t: "Working while studying", x: c.study.work },
                ].map((b) => (
                  <div key={b.t} className="rounded-2xl border border-line bg-card p-6">
                    <h3 className="font-heading text-base font-semibold text-fg">{b.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{b.x}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Scholarships (student only) */}
          {student && (
            <section id="scholarships" aria-labelledby="sch-title" className="scroll-mt-24">
              <h2 id="sch-title" className="font-heading text-2xl font-semibold text-fg">Scholarships for studying in {c.name}</h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">Awards, amounts and deadlines change every year. Use the provider links to read the current call before you plan around any scholarship.</p>
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {c.scholarships.map((s) => (
                  <li key={s.name} className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6">
                    <div>
                      <h3 className="font-heading text-base font-semibold text-fg">{s.name}</h3>
                      <p className="mt-1 text-xs font-medium text-link">{s.level}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted"><span className="font-medium text-fg">Provider:</span> {s.provider}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted"><span className="font-medium text-fg">Generally covers:</span> {s.covers}</p>
                      {s.note && <p className="mt-2 text-sm leading-relaxed text-muted">{s.note}</p>}
                    </div>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-link hover:underline">
                      Official page <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">
                More funding routes: <Link href="/scholarships" className="font-medium text-link underline underline-offset-4">scholarships overview</Link>
                {c.slug === "japan" && (<> · <Link href="/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students" className="font-medium text-link underline underline-offset-4">full MEXT guide</Link></>)}.
              </p>
            </section>
          )}

          {/* Mistakes */}
          <section id="mistakes" aria-labelledby="mist-title" className="scroll-mt-24 rounded-3xl border border-amber-300/50 bg-amber-50 p-6 dark:border-amber-300/20 dark:bg-amber-400/10 sm:p-8">
            <h2 id="mist-title" className="font-heading text-2xl font-semibold text-amber-950 dark:text-amber-100">Mistakes to avoid</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {info.watchOuts.map((w) => (
                <li key={w} className="flex items-start gap-3 text-sm text-amber-950 dark:text-amber-100">
                  <Icon name="shield" className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-300" />
                  {w}
                </li>
              ))}
            </ul>
          </section>

          {/* Official sources */}
          <section id="sources" aria-labelledby="src-title" className="scroll-mt-24">
            <h2 id="src-title" className="font-heading text-2xl font-semibold text-fg">Official sources to check before you pay or apply</h2>
            <ul className="mt-5 divide-y divide-line rounded-2xl border border-line bg-card">
              {info.links.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-fg transition-colors hover:text-link">
                    {l.label}
                    <ExternalLink className="size-4 shrink-0 text-link" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">Reviewed {DATA_REVIEWED}. Fees, processing times and rules change. The official sources above always override this page.</p>
          </section>

          <Notice>{VISA_NOTICE}</Notice>
          <Faq items={faqs} />

          {/* Cross-links: the other visa kind, the study page and other countries */}
          <section aria-labelledby="more-title">
            <h2 id="more-title" className="font-heading text-xl font-semibold text-fg">Keep planning</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              <li>
                <Link href={kindPath(otherKind, c.slug)} className="block h-full rounded-2xl border border-line bg-card p-4 transition-colors hover:border-primary">
                  <span className="block font-medium text-fg">{c.name} {otherKind} visa application</span>
                  <span className="mt-1 block text-sm text-muted">{otherKind === "student" ? shortVisaName(c.study.visaName) : shortVisaName(c.tourist.visaName)}</span>
                </Link>
              </li>
              {getVisaCountry(c.slug) && (
                <li>
                  <Link href={`/visa/${c.slug}`} className="block h-full rounded-2xl border border-line bg-card p-4 transition-colors hover:border-primary">
                    <span className="block font-medium text-fg">{c.name} visa requirements</span>
                    <span className="mt-1 block text-sm text-muted">Check passport-based entry requirements and official sources.</span>
                  </Link>
                </li>
              )}
              <li>
                <Link href={`/study-abroad/${c.slug}`} className="block h-full rounded-2xl border border-line bg-card p-4 transition-colors hover:border-primary">
                  <span className="block font-medium text-fg">Study in {c.name}</span>
                  <span className="mt-1 block text-sm text-muted">{c.blurb}</span>
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-sm font-medium text-fg">{student ? "Student" : "Tourist"} visa guides for other countries</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={kindPath(kind, o.slug)} className="inline-block rounded-full border border-line bg-card px-3.5 py-1.5 text-sm text-fg transition-colors hover:border-primary hover:text-link">
                    {o.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={`/visa/${kind}-visa`} className="inline-block rounded-full bg-brand/15 px-3.5 py-1.5 text-sm font-medium text-link transition-colors hover:bg-brand/25">
                  All {applicationCountries.length} countries
                </Link>
              </li>
            </ul>
          </section>

          <ConsultationBand service={`${c.name} ${student ? "student" : "tourist"} visa`} />
        </article>
      </div>

      <JsonLd
        data={[
          webPageSchema({ name: h1, description: meta.description, path }),
          serviceSchema({ name: `${c.name} ${student ? "student" : "tourist"} visa application support`, description: meta.description, path, areaServed: "BD, AE" }),
          howToSchema({ name: `How to apply for a ${c.name} ${student ? "student" : "tourist"} visa`, description: meta.description, path, steps }),
          faqSchema(faqs),
        ]}
      />
    </main>
  );
}
