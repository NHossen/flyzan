import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/visa-appointment");

export default function Page() {
  return <CatalogPage path="/visa-appointment" />;
}
