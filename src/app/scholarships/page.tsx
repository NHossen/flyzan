import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/scholarships");

export default function Page() {
  return <CatalogPage path="/scholarships" />;
}
