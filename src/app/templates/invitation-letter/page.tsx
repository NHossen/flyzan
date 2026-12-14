import { CatalogPage, catalogMetadata } from "@/lib/pages";

export const metadata = catalogMetadata("/templates/invitation-letter");

export default function Page() {
  return <CatalogPage path="/templates/invitation-letter" />;
}
