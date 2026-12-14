import { JsonLd } from "@/components/seo/JsonLd";
import { ContentSections, TableOfContents } from "@/components/shared/ContentSections";
import { PageHero } from "@/components/shared/PageHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { trailFor } from "@/lib/links";
import { webPageSchema } from "@/lib/seo/schema";
import type { ContentSection } from "@/types";

interface Props {
  path: string;
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: ContentSection[];
  related?: string[];
}

export function PolicyPageTemplate({ path, title, description, updated, intro, sections, related = ["/contact", "/about", "/editorial-guidelines"] }: Props) {
  return (
    <main id="main">
      <PageHero crumbs={trailFor(path, title)} title={title} intro={intro} />
      <div className="bg-alt">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_280px]">
          <article>
            <p className="mb-6 text-sm text-muted">Last updated: <time dateTime={updated}>{new Date(updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></p>
            <ContentSections sections={sections} />
          </article>
          <div className="lg:sticky lg:top-20 lg:self-start">
            <TableOfContents sections={sections} />
          </div>
        </div>
        <div className="container-x pb-14">
          <RelatedLinks paths={related} />
        </div>
      </div>
      <JsonLd data={webPageSchema({ name: title, description, path })} />
    </main>
  );
}
