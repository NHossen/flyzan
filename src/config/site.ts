export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.flyzan.com").replace(/\/$/, ""),
  name: "Flyzan Holidays",
  shortName: "Flyzan",
  tagline: "Your World, Your Way",
  description:
    "Flyzan Holidays is a global online travel agency offering visa application guidance, student and tourist visa guides, study abroad and scholarship support, flight booking, tour packages and corporate travel, with offices in Dubai and Dhaka.",
  /** Date used as `lastModified` for static routes in the sitemap. Bump on meaningful content updates. */
  contentUpdated: "2026-12-12",
  whatsappMessage: "Hello Flyzan Holidays, I would like some help with my travel plans.",
} as const;

export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${clean === "/" ? "" : clean}`;
}
