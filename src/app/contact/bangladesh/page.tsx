import { InquiryForm } from "@/components/forms/InquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { OfficeDetails } from "@/components/shared/OfficeCard";
import { PageHero } from "@/components/shared/PageHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { offices } from "@/config/offices";
import { trailFor } from "@/lib/links";
import { buildMetadata } from "@/lib/seo/metadata";
import { webPageSchema } from "@/lib/seo/schema";

const office = offices.find((o) => o.id === "bangladesh")!;
const description = "Flyzan Holidays in Sign Board, Dhaka: visa support, flight booking, student visas, Umrah and tour packages in Bangladesh.";

export const metadata = buildMetadata({ title: "Travel Agency in Sign Board, Dhaka", description, path: office.path });

export default function Page() {
  return (
    <main id="main">
      <PageHero crumbs={trailFor(office.path, "Bangladesh Office")} eyebrow="Contact" title="Flyzan Holidays in Bangladesh" intro="Reach our Bangladesh team for visas, flights, study abroad, tours and transfers." />
      <div className="bg-alt">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_1.3fr]">
          <OfficeDetails office={office} />
          <InquiryForm type="consultation" title="Send us a message" description="We will reply by email or WhatsApp." />
        </div>
        <div className="container-x pb-14">
          <RelatedLinks paths={["/contact", "/visa", "/visa/from-bangladesh", "/flights", "/study-abroad"]} />
        </div>
      </div>
      <JsonLd data={webPageSchema({ name: "Bangladesh Office", description, path: office.path, type: "ContactPage" })} />
    </main>
  );
}
