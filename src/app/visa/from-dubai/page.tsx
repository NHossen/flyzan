import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/visa/from-dubai");

export default function Page() {
  return <CatalogPage path="/visa/from-dubai" />;
}
