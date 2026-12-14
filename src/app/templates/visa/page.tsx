import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/templates/visa");

export default function Page() {
  return <CatalogPage path="/templates/visa" />;
}
