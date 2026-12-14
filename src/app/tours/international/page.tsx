import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/tours/international");

export default function Page() {
  return <CatalogPage path="/tours/international" />;
}
