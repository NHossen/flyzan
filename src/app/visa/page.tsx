import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/visa");

export default function Page() {
  return <CatalogPage path="/visa" />;
}
