import { PolicyPageTemplate } from "@/components/templates/PolicyPageTemplate";
import { brandConfig } from "@/config/brand";
import { buildMetadata } from "@/lib/seo/metadata";
import type { ContentSection } from "@/types";

const title = "Editorial Guidelines";
const description = "How Flyzan Holidays researches, sources, updates and corrects its visa, study abroad and travel guides, and what we never publish.";
const updated = "2026-12-14";

const sections: ContentSection[] = [
  {
    id: "purpose",
    heading: "What our guides are for",
    paragraphs: [
      "Our guides help you ask the right questions before you apply, book or travel. They explain typical steps and documents in plain language. They are not a substitute for the official instructions of an embassy, immigration authority, university or airline.",
    ],
  },
  {
    id: "sources",
    heading: "How we source information",
    paragraphs: [
      "Visa and study pages point to the official source for each country, such as ministries of foreign affairs, immigration or migration authorities, and the European Union's Immigration Portal. We separate what an authority requires from what Flyzan Holidays can help with.",
      "Where a figure changes often, such as a fee, a funds requirement or a processing time, we usually do not print it. We tell you to use the current figure on the official page instead.",
    ],
  },
  {
    id: "what-we-do-not-publish",
    heading: "What we do not publish",
    paragraphs: ["To keep the information trustworthy, we avoid the following."],
    bullets: [
      "Guarantees of visa approval, admission or scholarships",
      "Invented prices, availability, reviews, ratings or awards",
      "Fixed processing times that only an authority can confirm",
      "Advice that involves false or altered documents",
    ],
  },
  {
    id: "updates",
    heading: "Updates and review dates",
    paragraphs: [
      "Pages show a last updated date. We change that date only when the content has genuinely been reviewed or improved, not as a cosmetic refresh. Because rules change, always confirm important details with the official source linked on the page.",
    ],
  },
  {
    id: "authorship",
    heading: "Who publishes the content",
    paragraphs: [
      `Guides are published by ${brandConfig.name}. We do not present anonymous writers as experts, and we do not claim qualifications that we cannot show. Where a guide is general information rather than legal advice, it says so.`,
    ],
  },
  {
    id: "corrections",
    heading: "Corrections and feedback",
    paragraphs: [
      `If you spot something out of date or unclear, email ${brandConfig.contact.email} with the page address and the official source. We review corrections and update the page when the official information supports the change.`,
    ],
  },
];

export const metadata = buildMetadata({ title, description, path: "/editorial-guidelines" });

export default function Page() {
  return (
    <PolicyPageTemplate
      path="/editorial-guidelines"
      title={title}
      description={description}
      updated={updated}
      intro="How we research, source, update and correct the guides on this website."
      sections={sections}
      related={["/about", "/visa-disclaimer", "/contact"]}
    />
  );
}
