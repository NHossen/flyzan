import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/flights/corporate");

export default function Page() {
  return <CatalogPage path="/flights/corporate" />;
}
