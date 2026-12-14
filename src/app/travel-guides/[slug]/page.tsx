import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetailTemplate } from "@/components/templates/ArticleDetailTemplate";
import { getTravelGuide, travelGuides } from "@/data/content/travelGuides";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => travelGuides.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getTravelGuide(slug);
  if (!p) return {};
  return buildMetadata({ title: p.metaTitle, description: p.description, path: `/travel-guides/${p.slug}`, type: "article", publishedTime: p.publishedAt, modifiedTime: p.updatedAt });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getTravelGuide(slug);
  if (!p) notFound();
  return (
    <ArticleDetailTemplate
      article={p}
      basePath="/travel-guides"
      crumbs={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: p.title, href: `/travel-guides/${p.slug}` }]}
    />
  );
}
