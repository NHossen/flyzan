import { PolicyPageTemplate } from "@/components/templates/PolicyPageTemplate";
import { buildMetadata } from "@/lib/seo/metadata";
import type { ContentSection } from "@/types";

const title = "Terms & Conditions";
const description = "Terms of use for the Flyzan Holidays website and a summary of how our advisory and booking services work.";
const sections: ContentSection[] = [
  {
    "id": "use-of-website",
    "heading": "Use of this website",
    "paragraphs": [
      "The content on this website is provided for general information. You agree to use it lawfully and not to misuse forms or attempt to disrupt the service."
    ]
  },
  {
    "id": "our-services",
    "heading": "Our services",
    "paragraphs": [
      "Flyzan Holidays provides advisory, booking and coordination services. The terms, inclusions and prices of any specific service are confirmed to you in writing before you pay."
    ]
  },
  {
    "id": "third-parties",
    "heading": "Third-party decisions and suppliers",
    "paragraphs": [
      "Visa decisions are made by governments, admission decisions by institutions and flight, hotel and activity terms by the suppliers concerned. We do not control those decisions and cannot guarantee them."
    ]
  },
  {
    "id": "your-responsibilities",
    "heading": "Your responsibilities",
    "paragraphs": [
      "You are responsible for providing accurate and truthful information and documents, and for checking that your passport, visa and health documents meet the requirements of your journey."
    ],
    "bullets": [
      "Provide true and complete information",
      "Check entry requirements with official sources",
      "Keep copies of your documents"
    ]
  },
  {
    "id": "liability",
    "heading": "Limitation of liability",
    "paragraphs": [
      "To the extent permitted by law, Flyzan Holidays is not liable for losses caused by decisions of authorities, suppliers or events outside our reasonable control."
    ]
  },
  {
    "id": "changes",
    "heading": "Changes to these terms",
    "paragraphs": [
      "We may update these terms from time to time. The latest version is always available on this page."
    ]
  },
  {
    "id": "contact",
    "heading": "Contact",
    "paragraphs": [
      "Questions about these terms can be sent to info@flyzan.com."
    ]
  }
];

export const metadata = buildMetadata({ title, description, path: "/terms-and-conditions" });

export default function Page() {
  return (
    <PolicyPageTemplate path="/terms-and-conditions" title={title} description={description} updated="2026-12-12" intro="These terms govern your use of flyzan.com. Specific services may be subject to separate written terms." sections={sections} />
  );
}
