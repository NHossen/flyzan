import { SearchContextNotice } from "@/components/shared/SearchContextNotice";
import { ServiceLandingTemplate } from "@/components/templates/ServiceLandingTemplate";
import { visaCountries } from "@/data/countries/visaCountries";
import { getServicePage } from "@/data/services/catalog";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getServicePage("/visa-processing-time")!;

export const metadata = buildMetadata({ title: page.metaTitle, description: page.metaDescription, path: page.path });

export default function Page() {
  return (
    <ServiceLandingTemplate
      page={page}
      beforeContent={<SearchContextNotice mode="processing" destinationOptions={visaCountries.map(({ slug, name }) => ({ slug, name }))} />}
    />
  );
}
