import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/activities/limousine");

export default function Page() {
  return <CatalogPage path="/activities/limousine" />;
}
