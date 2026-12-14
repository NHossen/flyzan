import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/shared/Button";
import { ConsultationBand } from "@/components/shared/ConsultationBand";
import { Faq } from "@/components/shared/Faq";
import { Notice } from "@/components/shared/Notice";
import { PageHero } from "@/components/shared/PageHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { resolveLink, trailFor } from "@/lib/links";
import { webPageSchema } from "@/lib/seo/schema";
import type { Faq as FaqItem, TitledText } from "@/types";

export interface DirectoryItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

interface Props {
  path: string;
  label: string;
  eyebrow: string;
  h1: string;
  intro: string;
  metaDescription: string;
  directoryTitle: string;
  items: DirectoryItem[];
  /** Optional second directory (e.g. destination guides under visa types). */
  secondaryTitle?: string;
  secondaryItems?: DirectoryItem[];
  sections?: TitledText[];
  faqs?: FaqItem[];
  related: string[];
  notice?: string;
  children?: ReactNode;
}

export function itemsFromPaths(paths: string[]): DirectoryItem[] {
  return paths
    .map(resolveLink)
    .filter((x): x is NonNullable<ReturnType<typeof resolveLink>> => Boolean(x))
    .map((l) => ({ label: l.label, href: l.href, description: l.description }));
}

function Grid({ items }: { items: DirectoryItem[] }) {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <li key={it.href}>
          <Link prefetch={false} href={it.href} className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-card p-6 transition-colors hover:border-primary">
            <span>
              <span className="flex items-start justify-between gap-3">
                <span className="font-heading text-lg font-semibold text-fg">{it.label}</span>
                <ArrowUpRight className="size-5 shrink-0 text-link transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              {it.description && <span className="mt-2 line-clamp-3 block text-sm leading-relaxed text-muted">{it.description}</span>}
            </span>
            {it.badge && <span className="mt-4 inline-block self-start rounded-full bg-alt px-3 py-1 text-xs font-medium text-fg">{it.badge}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function HubDirectoryTemplate({ path, label, eyebrow, h1, intro, metaDescription, directoryTitle, items, secondaryTitle, secondaryItems, sections, faqs, related, notice, children }: Props) {
  return (
    <main id="main">
      <PageHero
        crumbs={trailFor(path, label)}
        eyebrow={eyebrow}
        title={h1}
        intro={intro}
        actions={<ButtonLink href="/contact#consultation" size="lg">Free consultation</ButtonLink>}
      />
      <div className="bg-alt">
        <div className="container-x space-y-14 py-14">
          <section aria-labelledby="directory-heading">
            <h2 id="directory-heading" className="font-heading text-2xl font-semibold text-fg">{directoryTitle}</h2>
            <Grid items={items} />
          </section>

          {secondaryItems && secondaryItems.length > 0 && (
            <section aria-labelledby="secondary-heading">
              <h2 id="secondary-heading" className="font-heading text-2xl font-semibold text-fg">{secondaryTitle}</h2>
              <Grid items={secondaryItems} />
            </section>
          )}

          {children}

          {sections && sections.length > 0 && (
            <section className="grid gap-4 md:grid-cols-2" aria-label="Good to know">
              {sections.map((s) => (
                <div key={s.title} className="rounded-2xl bg-card p-6 ring-1 ring-line">
                  <h2 className="font-heading text-lg font-semibold text-fg">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              ))}
            </section>
          )}

          {notice && <Notice>{notice}</Notice>}
          {faqs && faqs.length > 0 && <Faq items={faqs} />}
          <ConsultationBand />
          <RelatedLinks paths={related} />
        </div>
      </div>
      <JsonLd data={webPageSchema({ name: h1, description: metaDescription, path, type: "CollectionPage" })} />
    </main>
  );
}
