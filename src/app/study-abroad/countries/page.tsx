import { HubDirectoryTemplate, itemsFromPaths } from "@/components/templates/HubDirectoryTemplate";
import { studyCountries } from "@/data/countries/studyCountries";
import { getHubPage } from "@/data/services/catalog";
import { buildMetadata } from "@/lib/seo/metadata";

const hub = getHubPage("/study-abroad/countries")!;

export const metadata = buildMetadata({ title: hub.metaTitle, description: hub.metaDescription, path: hub.path });

export default function Page() {
  return (
    <HubDirectoryTemplate
      path={hub.path}
      label={hub.label}
      eyebrow={hub.eyebrow}
      h1={hub.h1}
      intro={hub.intro}
      metaDescription={hub.metaDescription}
      directoryTitle={hub.directoryTitle}
      items={studyCountries.map((c) => ({ label: c.name, href: `/study-abroad/${c.slug}`, description: c.summary, badge: c.region }))}
      related={hub.related}
      secondaryTitle="Keep planning"
      secondaryItems={itemsFromPaths(["/study-abroad/universities", "/scholarships", "/visa/student-visa"])}
    />
  );
}
