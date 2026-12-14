import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/scholarships/undergraduate");

export default function Page() {
  return <CatalogPage path="/scholarships/undergraduate" />;
}
