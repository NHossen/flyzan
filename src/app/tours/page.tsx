import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/tours");

export default function Page() {
  return <CatalogPage path="/tours" />;
}
