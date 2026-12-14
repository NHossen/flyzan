import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/activities/airport-transfer");

export default function Page() {
  return <CatalogPage path="/activities/airport-transfer" />;
}
