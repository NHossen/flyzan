import { InquiryForm } from "@/components/forms/InquiryForm";
import { PageHero } from "@/components/shared/PageHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { trailFor } from "@/lib/links";
import { buildMetadata } from "@/lib/seo/metadata";
import { webPageSchema } from "@/lib/seo/schema";

const description = "Send a partner or corporate inquiry to Flyzan Holidays: agencies, consultants, suppliers and companies are welcome.";
export const metadata = buildMetadata({ title: "B2B Partner Inquiry", description, path: "/b2b/partner-inquiry" });

export default function Page() {
  return (
    <main id="main">
      <PageHero
        crumbs={trailFor("/b2b/partner-inquiry", "Partner Inquiry")}
        eyebrow="Corporate & B2B"
        title="Partner inquiry"
        intro="Tell us about your business and what you would like to explore. A member of our team will reply by email or WhatsApp."
      />
      <div className="bg-alt">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr]">
          <InquiryForm type="b2b" id="partner-form" title="Partner or corporate inquiry" description="Agencies, education consultants, suppliers and companies are all welcome." />
          <aside className="space-y-4 text-sm text-muted">
            <h2 className="font-heading text-xl font-semibold text-fg">What happens next</h2>
            <ol className="list-decimal space-y-2 pl-5">
              <li>We review your inquiry.</li>
              <li>We reply with questions or a call proposal.</li>
              <li>We agree on how to work together in writing.</li>
            </ol>
          </aside>
        </div>
        <div className="container-x pb-14">
          <RelatedLinks paths={["/b2b", "/corporate-travel", "/flights/corporate"]} />
        </div>
      </div>
      <JsonLd data={webPageSchema({ name: "B2B Partner Inquiry", description, path: "/b2b/partner-inquiry", type: "ContactPage" })} />
    </main>
  );
}
