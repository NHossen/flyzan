import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/scholarships/masters");

export default function Page() {
  return <CatalogPage path="/scholarships/masters" />;
}
