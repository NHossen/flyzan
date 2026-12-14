import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/tours/family");

export default function Page() {
  return <CatalogPage path="/tours/family" />;
}
