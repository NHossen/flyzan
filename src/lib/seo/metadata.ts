import type { Metadata } from "next";
import { brandConfig } from "@/config/brand";
import { getLanguageAlternates } from "@/config/i18n";
import { seoConfig } from "@/config/seo";
import { absoluteUrl, siteConfig } from "@/config/site";

export interface MetaInput {
  /** Raw page title. The layout template appends " | Flyzan Holidays". Keep under ~40 chars. */
  title: string;
  description: string;
  path: string;
  /** Use for search-result, filtered or draft states. */
  noindex?: boolean;
  /** Use `{ absolute }` to bypass the title template (home page). */
  absoluteTitle?: boolean;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Search keywords (rendered as <meta name="keywords">). */
  keywords?: string[];
}

export function buildMetadata(input: MetaInput): Metadata {
  const { title, description, path, noindex, absoluteTitle, image, type = "website", publishedTime, modifiedTime, keywords } = input;
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  const url = absoluteUrl(path);
  const ogImage = image
    ? { url: image, width: seoConfig.openGraphImage.width, height: seoConfig.openGraphImage.height, alt: title }
    : seoConfig.openGraphImage;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: {
      canonical: url,
      languages: getLanguageAlternates(path, siteConfig.url),
    },
    robots: noindex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: {
      type,
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      locale: seoConfig.locale,
      images: [ogImage],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: seoConfig.twitterCard,
      title: fullTitle,
      description,
      images: [ogImage.url],
      ...(seoConfig.twitterHandle ? { site: seoConfig.twitterHandle, creator: seoConfig.twitterHandle } : {}),
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: seoConfig.titleDefault, template: seoConfig.titleTemplate },
  description: seoConfig.description,
  applicationName: brandConfig.name,
  keywords: ["visa application", "student visa", "tourist visa", "visa consultancy", "study abroad", "scholarships for international students", "flight booking", "tour packages", "Umrah packages", "travel agency in Dubai", "travel agency in Dhaka", "Business Bay travel agency", "study abroad from Bangladesh"],
  category: "Travel",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  manifest: "/manifest.webmanifest",
  authors: [{ name: brandConfig.name, url: siteConfig.url }],
  creator: brandConfig.name,
  publisher: brandConfig.name,
  formatDetection: { telephone: false, email: false, address: false },
  referrer: "origin-when-cross-origin",
};
