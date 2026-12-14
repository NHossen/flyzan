import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink, ExternalButton } from "@/components/shared/Button";
import { ConsultationBand } from "@/components/shared/ConsultationBand";
import { Faq } from "@/components/shared/Faq";
import { Icon } from "@/components/shared/Icon";
import { Notice } from "@/components/shared/Notice";
import { PageHero } from "@/components/shared/PageHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { whatsappLink } from "@/config/brand";
import { trailFor, type Crumb } from "@/lib/links";
import { webPageSchema } from "@/lib/seo/schema";
import type { ServicePage } from "@/types";

interface Props {
  page: ServicePage;
  /** Overrides the default breadcrumb trail (dynamic country pages). */
  crumbs?: Crumb[];
  /** Rendered between the hero and the highlights (e.g. search-context banner, official source card). */
  beforeContent?: ReactNode;
  /** Rendered after the FAQ (e.g. partner inquiry form). */
  afterContent?: ReactNode;
  schemaType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}

export function ServiceLandingTemplate({ page, crumbs, beforeContent, afterContent, schemaType }: Props) {
  const trail = crumbs ?? trailFor(page.path, page.label);
  const waMsg = `Hello Flyzan Holidays, I would like help with: ${page.inquiryService ?? page.label}.`;

  return (
    <main id="main">
      <PageHero
        crumbs={trail}
        eyebrow={page.eyebrow}
        title={page.h1}
        intro={page.intro}
        actions={
          <>
            <ButtonLink href="/contact#consultation" size="lg">Free consultation</ButtonLink>
            <ExternalButton href={whatsappLink(waMsg)} variant="outline" size="lg">
              <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp
            </ExternalButton>
          </>
        }
      />

      <div className="bg-alt">
        <article className="container-x space-y-14 py-14">
          {beforeContent}

          <section aria-labelledby="highlights-heading">
            <h2 id="highlights-heading" className="font-heading text-2xl font-semibold text-fg">What you can expect</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {page.highlights.map((h) => (
                <li key={h.title} className="rounded-2xl border border-line bg-card p-6">
                  <h3 className="flex items-start gap-3 font-heading text-lg font-semibold text-fg">
                    <Icon name="check" className="mt-1 size-5 shrink-0 text-link" />
                    {h.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{h.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {page.checklist && (
            <section aria-labelledby="checklist-heading" className="rounded-3xl bg-card p-6 ring-1 ring-line sm:p-8">
              <h2 id="checklist-heading" className="font-heading text-2xl font-semibold text-fg">{page.checklist.title}</h2>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {page.checklist.items.map((i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-fg">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                    {i}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-muted">This is a general guide. Your embassy or authority publishes the definitive list for your case.</p>
            </section>
          )}

          {page.steps && (
            <section aria-labelledby="steps-heading">
              <h2 id="steps-heading" className="font-heading text-2xl font-semibold text-fg">How we work with you</h2>
              <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {page.steps.map((s, i) => (
                  <li key={s.title} className="relative rounded-2xl border border-line bg-card p-6">
                    <span className="grid size-9 place-items-center rounded-full bg-brand/15 text-sm font-semibold text-link" aria-hidden="true">{i + 1}</span>
                    <h3 className="mt-4 font-heading text-base font-semibold text-fg">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {page.notice && <Notice>{page.notice}</Notice>}

          <Faq items={page.faqs} />
          {afterContent}
          <ConsultationBand service={page.inquiryService ?? page.label} />
          <RelatedLinks paths={page.related} />
        </article>
      </div>
      <JsonLd data={webPageSchema({ name: page.h1, description: page.metaDescription, path: page.path, type: schemaType })} />
    </main>
  );
}
