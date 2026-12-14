import { HubDirectoryTemplate } from "@/components/templates/HubDirectoryTemplate";
import { blogPosts } from "@/data/content/blogPosts";
import { travelGuides } from "@/data/content/travelGuides";
import { buildMetadata } from "@/lib/seo/metadata";

const description = "Practical visa guides, study abroad advice and destination travel guides from the Flyzan Holidays team.";
export const metadata = buildMetadata({ title: "Travel & Visa Blog", description, path: "/blog" });

export default function Page() {
  return (
    <HubDirectoryTemplate
      path="/blog"
      label="Blog"
      eyebrow="Guides & advice"
      h1="Travel, visa and study guides"
      intro="Clear, practical articles to help you plan with confidence. Always confirm rules with the official authority."
      metaDescription={description}
      directoryTitle="Latest articles"
      items={blogPosts.map((p) => ({ label: p.title, href: `/blog/${p.slug}`, description: p.excerpt, badge: p.category }))}
      secondaryTitle="Destination travel guides"
      secondaryItems={travelGuides.map((p) => ({ label: p.title, href: `/travel-guides/${p.slug}`, description: p.excerpt, badge: p.category }))}
      related={["/visa", "/study-abroad", "/contact"]}
    />
  );
}
