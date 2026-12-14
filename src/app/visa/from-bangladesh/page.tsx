import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/visa/from-bangladesh");

export default function Page() {
  return <CatalogPage path="/visa/from-bangladesh" />;
}
