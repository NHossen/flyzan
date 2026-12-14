import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/scholarships/phd");

export default function Page() {
  return <CatalogPage path="/scholarships/phd" />;
}
