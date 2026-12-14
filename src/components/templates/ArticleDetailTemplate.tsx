import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationBand } from "@/components/shared/ConsultationBand";
import { ContentSections, TableOfContents } from "@/components/shared/ContentSections";
import { PageHero } from "@/components/shared/PageHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import type { Crumb } from "@/lib/links";
import { articleSchema } from "@/lib/seo/schema";
import { blogPosts } from "@/data/content/blogPosts";
import { travelGuides } from "@/data/content/travelGuides";
import type { ArticleBase } from "@/types";

interface Props {
  article: ArticleBase;
  basePath: "/blog" | "/travel-guides";
  crumbs: Crumb[];
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function ArticleDetailTemplate({ article, basePath, crumbs }: Props) {
  const path = `${basePath}/${article.slug}`;
  return (
    <main id="main">
      <PageHero crumbs={crumbs} eyebrow={article.category} title={article.title} intro={article.excerpt}>
        <p className="mt-6 text-sm text-muted">
          By Flyzan Holidays · Published <time dateTime={article.publishedAt}>{fmt(article.publishedAt)}</time>
          {article.updatedAt !== article.publishedAt && <> · Updated <time dateTime={article.updatedAt}>{fmt(article.updatedAt)}</time></>} · {article.readingMinutes} min read
        </p>
      </PageHero>
      <div className="bg-alt">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_280px]">
          <article>
            <ContentSections sections={article.sections} />
            <p className="mt-10 rounded-2xl bg-card p-5 text-sm text-muted ring-1 ring-line">
              This article is general information, not legal or immigration advice. Rules change, so always confirm details with the official authority. See our{" "}
              <Link prefetch={false} href="/visa-disclaimer" className="text-link underline">visa disclaimer</Link>.
            </p>
          </article>
          <div className="space-y-6 lg:sticky lg:top-20 lg:self-start">
            <TableOfContents sections={article.sections} />
          </div>
        </div>
        <div className="container-x space-y-12 pb-14">
          <ConsultationBand />
          <RelatedLinks paths={article.related} />
          <section aria-labelledby="more-reading">
            <h2 id="more-reading" className="font-heading text-xl font-semibold text-fg">More guides and articles</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {[...blogPosts.map((a) => ({ a, base: "/blog" })), ...travelGuides.map((a) => ({ a, base: "/travel-guides" }))]
                .filter((x) => x.a.slug !== article.slug)
                .slice(0, 6)
                .map(({ a, base }) => (
                  <li key={`${base}/${a.slug}`}>
                    <Link prefetch={false} href={`${base}/${a.slug}`} className="block h-full rounded-2xl border border-line bg-card p-4 transition-colors hover:border-primary">
                      <span className="block font-medium text-fg">{a.metaTitle}</span>
                      <span className="mt-1 block text-sm text-muted">{a.excerpt}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        </div>
      </div>
      <JsonLd data={articleSchema({ title: article.title, description: article.description, path, publishedAt: article.publishedAt, updatedAt: article.updatedAt })} />
    </main>
  );
}
