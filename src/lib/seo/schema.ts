import { brandConfig } from "@/config/brand";
import { offices } from "@/config/offices";
import { absoluteUrl, siteConfig } from "@/config/site";

/**
 * JSON-LD builders. They intentionally omit: aggregateRating, review, address, geo,
 * licence / registration numbers: none of these are verified for Flyzan Holidays.
 */
type Json = Record<string, unknown>;

const sameAs = brandConfig.socialLinks.map((s) => s.href);

export function organizationSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: brandConfig.name,
    alternateName: brandConfig.shortName,
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: absoluteUrl("/brand-kit/logos/flyzan-logo-light.png") },
    image: absoluteUrl(brandConfig.icons.ogDefault),
    description: siteConfig.description,
    slogan: brandConfig.tagline,
    email: brandConfig.contact.email,
    contactPoint: [
      { "@type": "ContactPoint", contactType: "reservations", telephone: brandConfig.contact.phone, areaServed: ["AE", "BD"] },
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: brandConfig.contact.helpEmail,
        telephone: `+${brandConfig.contact.whatsappNumber}`,
        availableLanguage: ["English"],
        areaServed: ["BD", "AE"],
      },
    ],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function travelAgencySchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${siteConfig.url}/#travelagency`,
    name: brandConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    email: brandConfig.contact.email,
    telephone: `+${brandConfig.contact.whatsappNumber}`,
    image: absoluteUrl(brandConfig.icons.ogDefault),
    areaServed: "Worldwide",
    knowsAbout: ["Student visa", "Tourist visa", "Study abroad", "Scholarships", "Flight booking", "Tour packages"],
    priceRange: undefined,
    department: offices.filter((o) => o.status === "verified").map((o) => ({
      "@type": "TravelAgency",
      "@id": `${siteConfig.url}${o.path}#office`,
      name: `${brandConfig.name} ${o.name}`,
      url: absoluteUrl(o.path),
      image: absoluteUrl(brandConfig.icons.ogDefault),
      email: o.email,
      telephone: o.phone ?? `+${brandConfig.contact.whatsappNumber}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: o.id === "dubai" ? "Business Bay" : "Sign Board",
        addressLocality: o.city,
        addressCountry: o.id === "dubai" ? "AE" : "BD",
      },
    })),
    parentOrganization: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: brandConfig.name,
    description: siteConfig.description,
    inLanguage: "en",
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function webPageSchema(input: { name: string; description: string; path: string; type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" }): Json {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": input.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: "en",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    about: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function articleSchema(input: { title: string; description: string; path: string; publishedAt: string; updatedAt: string; image?: string }): Json {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: input.title,
    description: input.description,
    mainEntityOfPage: url,
    url,
    datePublished: input.publishedAt,
    dateModified: input.updatedAt,
    inLanguage: "en",
    image: [absoluteUrl(input.image ?? brandConfig.icons.ogDefault)],
    author: { "@type": "Organization", name: brandConfig.name, url: siteConfig.url },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function howToSchema(input: { name: string; description: string; path: string; steps: { title: string; text: string }[] }): Json {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name: input.name,
    description: input.description,
    inLanguage: "en",
    step: input.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.text,
      url: `${url}#step-${i + 1}`,
    })),
  };
}

/** Advisory service offered by the agency (no price, rating or approval claims). */
export function serviceSchema(input: { name: string; description: string; path: string; areaServed?: string }): Json {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: input.name,
    description: input.description,
    url,
    serviceType: "Visa application advisory",
    provider: { "@id": `${siteConfig.url}/#organization` },
    ...(input.areaServed ? { areaServed: input.areaServed } : {}),
  };
}

/** Collection / directory page listing child pages. */
export function itemListSchema(input: { name: string; path: string; items: { name: string; href: string }[] }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: input.name,
    url: absoluteUrl(input.path),
    numberOfItems: input.items.length,
    itemListElement: input.items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: absoluteUrl(it.href),
    })),
  };
}
