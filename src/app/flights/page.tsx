import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/flights");

export default function Page() {
  return <CatalogPage path="/flights" />;
}
