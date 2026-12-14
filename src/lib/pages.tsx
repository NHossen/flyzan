import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HubDirectoryTemplate, itemsFromPaths } from "@/components/templates/HubDirectoryTemplate";
import { ServiceLandingTemplate } from "@/components/templates/ServiceLandingTemplate";
import { CountryDirectory } from "@/components/visa/CountryDirectory";
import { visaCountries } from "@/data/countries/visaCountries";
import { getHubPage, getServicePage } from "@/data/services/catalog";
import { buildMetadata } from "@/lib/seo/metadata";

/** Metadata + render helpers so every catalog-driven route file is a three-line wrapper. */
export function catalogMetadata(path: string): Metadata {
  const page = getServicePage(path);
  if (page) return buildMetadata({ title: page.metaTitle, description: page.metaDescription, path });
  const hub = getHubPage(path);
  if (!hub) notFound();
  return buildMetadata({ title: hub.metaTitle, description: hub.metaDescription, path });
}

export function CatalogPage({ path }: { path: string }) {
  const page = getServicePage(path);
  if (page) return <ServiceLandingTemplate page={page} />;
  const hub = getHubPage(path);
  if (!hub) notFound();

  const secondary =
    path === "/visa"
      ? visaCountries.map((c) => ({ label: `${c.name} visa`, href: `/visa/${c.slug}`, description: c.summary, badge: c.region }))
      : undefined;

  return (
    <HubDirectoryTemplate
      path={hub.path}
      label={hub.label}
      eyebrow={hub.eyebrow}
      h1={hub.h1}
      intro={hub.intro}
      metaDescription={hub.metaDescription}
      directoryTitle={hub.directoryTitle}
      items={itemsFromPaths(hub.childPaths)}
      secondaryTitle={secondary ? "Destination guides" : undefined}
      secondaryItems={secondary}
      sections={hub.sections}
      faqs={hub.faqs}
      related={hub.related}
      notice={hub.notice}
    >
      {path === "/visa" && (
        <>
          <CountryDirectory kind="student" id="student-countries" title="Student visa application guides" />
          <CountryDirectory kind="tourist" id="tourist-countries" title="Tourist visa application guides" />
        </>
      )}
    </HubDirectoryTemplate>
  );
}
