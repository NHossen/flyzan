import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/b2b");

export default function Page() {
  return <CatalogPage path="/b2b" />;
}
