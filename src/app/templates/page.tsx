import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/templates");

export default function Page() {
  return <CatalogPage path="/templates" />;
}
