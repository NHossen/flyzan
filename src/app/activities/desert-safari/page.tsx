import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/activities/desert-safari");

export default function Page() {
  return <CatalogPage path="/activities/desert-safari" />;
}
