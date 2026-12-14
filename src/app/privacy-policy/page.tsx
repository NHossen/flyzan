import { PolicyPageTemplate } from "@/components/templates/PolicyPageTemplate";
import { buildMetadata } from "@/lib/seo/metadata";
import type { ContentSection } from "@/types";

const title = "Privacy Policy";
const description = "How Flyzan Holidays collects, uses and protects personal information submitted through this website.";
const sections: ContentSection[] = [
  {
    "id": "information-we-collect",
    "heading": "Information we collect",
    "paragraphs": [
      "When you submit a form we collect the details you provide, such as your name, email address, phone or WhatsApp number, destination, company name (for business inquiries) and your message.",
      "We do not ask you to submit passport numbers or payment details through the website forms. Please do not include them in your message."
    ]
  },
  {
    "id": "how-we-use-it",
    "heading": "How we use it",
    "paragraphs": [
      "We use your information to reply to your inquiry, provide the service you ask about and improve our website.",
      "We do not sell your personal information."
    ],
    "bullets": [
      "Responding to inquiries and consultation requests",
      "Providing visa, flight, study and tour support you request",
      "Keeping basic records of our communication with you"
    ]
  },
  {
    "id": "sharing",
    "heading": "Sharing information",
    "paragraphs": [
      "We may share information with suppliers or authorities only where needed to deliver a service you have asked for, for example an airline booking, or where the law requires it."
    ]
  },
  {
    "id": "retention-and-security",
    "heading": "Retention and security",
    "paragraphs": [
      "We keep inquiry information only as long as needed for the purposes above and apply reasonable technical and organisational measures to protect it. No online system can be guaranteed to be completely secure."
    ]
  },
  {
    "id": "your-choices",
    "heading": "Your choices",
    "paragraphs": [
      "You can ask us to access, correct or delete the information we hold about you by emailing info@flyzan.com."
    ]
  },
  {
    "id": "contact",
    "heading": "Contact",
    "paragraphs": [
      "Questions about this policy can be sent to info@flyzan.com."
    ]
  }
];

export const metadata = buildMetadata({ title, description, path: "/privacy-policy" });

export default function Page() {
  return (
    <PolicyPageTemplate path="/privacy-policy" title={title} description={description} updated="2026-12-12" intro="This policy explains what information we collect through flyzan.com and how we use it." sections={sections} />
  );
}
