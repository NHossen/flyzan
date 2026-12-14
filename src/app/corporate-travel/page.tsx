import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/corporate-travel");

export default function Page() {
  return <CatalogPage path="/corporate-travel" />;
}
