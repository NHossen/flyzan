import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/flights/international");

export default function Page() {
  return <CatalogPage path="/flights/international" />;
}
