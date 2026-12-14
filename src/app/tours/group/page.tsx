import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/tours/group");

export default function Page() {
  return <CatalogPage path="/tours/group" />;
}
