import { brandConfig } from "./brand";
import { siteConfig } from "./site";

export const seoConfig = {
  metadataBase: siteConfig.url,
  titleDefault: "Flyzan Holidays | Visa Guides, Study Abroad, Flights & Tours",
  titleTemplate: `%s | ${siteConfig.name}`,
  description: "Global online travel agency for visa applications, study abroad, scholarships, flights and tours. Visa guides for 20+ countries. Offices in Dubai and Dhaka.",
  locale: "en_US",
  twitterCard: "summary_large_image" as const,
  /** Add the verified handle (e.g. "@flyzan") when it exist. */
  twitterHandle: undefined as string | undefined,
  openGraphImage: {
    url: brandConfig.icons.ogDefault,
    width: brandConfig.icons.ogWidth,
    height: brandConfig.icons.ogHeight,
    alt: `${siteConfig.name} – ${siteConfig.tagline}`,
  },
  maxTitleLength: 60,
  maxDescriptionLength: 160,
};
