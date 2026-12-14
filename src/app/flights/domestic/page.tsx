import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/flights/domestic");

export default function Page() {
  return <CatalogPage path="/flights/domestic" />;
}
