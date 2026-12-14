import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/study-abroad");

export default function Page() {
  return <CatalogPage path="/study-abroad" />;
}
