import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceLandingTemplate } from "@/components/templates/ServiceLandingTemplate";
import { CountryDirectory } from "@/components/visa/CountryDirectory";
import { applicationCountries } from "@/data/visa";
import { getServicePage } from "@/data/services/catalog";
import { catalogMetadata } from "@/lib/pages";
import { itemListSchema } from "@/lib/seo/schema";
import { kindPath } from "@/lib/visa/content";
import { notFound } from "next/navigation";

const PATH = "/visa/tourist-visa";
export const metadata = catalogMetadata(PATH);

export default function Page() {
  const page = getServicePage(PATH);
  if (!page) notFound();
  return (
    <>
      <ServiceLandingTemplate
        page={page}
        beforeContent={<CountryDirectory kind="tourist" id="tourist-countries" title="Tourist visa application guides by country" />}
      />
      <JsonLd
        data={itemListSchema({
          name: "Tourist visa application guides by country",
          path: PATH,
          items: applicationCountries.map((c) => ({ name: `${c.name} tourist visa application`, href: kindPath("tourist", c.slug) })),
        })}
      />
    </>
  );
}
