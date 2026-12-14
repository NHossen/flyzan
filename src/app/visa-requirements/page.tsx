import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/visa-requirements");

export default function Page() {
  return <CatalogPage path="/visa-requirements" />;
}
