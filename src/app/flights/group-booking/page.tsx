import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/flights/group-booking");

export default function Page() {
  return <CatalogPage path="/flights/group-booking" />;
}
