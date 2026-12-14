import type { HeroScene } from "@/config/homepage";

/**
 * Welcome popup shown ONCE per visitor on the home page (remembered in localStorage).
 * Change the text here. To use real photos, put files in /public/intro/ and set `image`
 * (about 1000x1250, JPG or WebP, under 150 KB each). Without `image` the brand illustration is used.
 * Bump `introVersion` to show the popup again to everyone (for a new campaign).
 */
export const introVersion = "2026-12-a";

export interface IntroSlide {
  title: string;
  caption: string;
  scene: HeroScene;
  image?: string;
}

export const introSlides: IntroSlide[] = [
  { title: "Dubai Luxury", caption: "Exclusive benefits with Flyzan Holidays", scene: "city" },
  { title: "Study Abroad", caption: "Student visas for Canada, UK, Australia and more", scene: "campus" },
  { title: "Tour Packages", caption: "Thailand, Malaysia, Canada and beyond", scene: "sea" },
  { title: "Desert Escapes", caption: "Safari, transfers and UAE experiences", scene: "dunes" },
];

export const introOffer = {
  eyebrow: "Welcome offer",
  title: "Welcome to Flyzan!",
  subtitle: "Your world, your way",
  headline: "Free visa consultation + 10% off service fees",
  points: [
    "Free 20-minute visa and study abroad consultation",
    "10% off our service fee on your first booking",
    "Priority WhatsApp support from Dubai and Dhaka",
  ],
  terms: "Valid on your first enquiry. Government and embassy fees are not included.",
  primary: { label: "Claim on WhatsApp", message: "Hello Flyzan Holidays, I would like to claim the welcome offer." },
  secondary: { label: "Explore deals", href: "/tours" },
};
