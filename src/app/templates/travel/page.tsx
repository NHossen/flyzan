import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/templates/travel");

export default function Page() {
  return <CatalogPage path="/templates/travel" />;
}
