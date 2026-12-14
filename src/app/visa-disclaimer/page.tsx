import { PolicyPageTemplate } from "@/components/templates/PolicyPageTemplate";
import { buildMetadata } from "@/lib/seo/metadata";
import type { ContentSection } from "@/types";

const title = "Visa Disclaimer";
const description = "Important information about visa advisory: decisions rest with authorities and Flyzan does not guarantee approval.";
const sections: ContentSection[] = [
  {
    "id": "no-guarantee",
    "heading": "No guarantee of approval",
    "paragraphs": [
      "Visa and entry decisions are made solely by the issuing government authority. Flyzan Holidays is a private company and is not a government body or embassy. We do not guarantee that any application will be approved."
    ]
  },
  {
    "id": "information-may-change",
    "heading": "Information may change",
    "paragraphs": [
      "Visa rules, fees, forms and processing times change without notice. Content on this website is general guidance and may be out of date. Always confirm current requirements with the official source linked on each page."
    ]
  },
  {
    "id": "processing-times",
    "heading": "Processing times and fees",
    "paragraphs": [
      "We do not publish fixed processing times or fees, because they are set by authorities and can change. Any estimate you receive is not a promise."
    ]
  },
  {
    "id": "honest-applications",
    "heading": "Honest applications",
    "paragraphs": [
      "You must provide true and complete information. We cannot and will not help prepare false or misleading documents. False information can lead to refusal and long-term bans."
    ]
  },
  {
    "id": "not-legal-advice",
    "heading": "Not legal advice",
    "paragraphs": [
      "Our guidance is not legal advice. For complex immigration matters, consider consulting a licensed immigration lawyer."
    ]
  }
];

export const metadata = buildMetadata({ title, description, path: "/visa-disclaimer" });

export default function Page() {
  return (
    <PolicyPageTemplate path="/visa-disclaimer" title={title} description={description} updated="2026-12-12" intro="Please read this before relying on any visa-related information on this website." sections={sections} />
  );
}
