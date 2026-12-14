import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/templates/cover-letter");

export default function Page() {
  return <CatalogPage path="/templates/cover-letter" />;
}
