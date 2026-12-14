export type VerificationStatus = "verified" | "pending_verification";

export interface Office {
  id: "bangladesh" | "dubai";
  name: string;
  country: string;
  city: string | null;
  path: string;
  status: VerificationStatus;
  /** Never invent addresses. Fill these only with business-verified data. */
  addressLines: string[] | null;
  phone: string | null;
  email: string | null;
  mapUrl: string | null;
  hours: string | null;
}

export const offices: Office[] = [
  {
    id: "bangladesh",
    name: "Bangladesh Office",
    country: "Bangladesh",
    city: "Dhaka",
    path: "/contact/bangladesh",
    status: "verified",
    addressLines: ["Flyzan Holidays", "Sign Board, Dhaka", "Bangladesh"],
    phone: null,
    email: "bangladesh@flyzan.com",
    mapUrl: null,
    hours: null,
  },
  {
    id: "dubai",
    name: "Dubai Office",
    country: "United Arab Emirates",
    city: "Dubai",
    path: "/contact/dubai",
    status: "verified",
    addressLines: ["Flyzan Holidays", "Business Bay, Dubai", "United Arab Emirates"],
    phone: "+971507078334",
    email: "dubai@flyzan.com",
    mapUrl: null,
    hours: null,
  },
];

export interface AccreditationSlot {
  id: string;
  group: "Accredited member" | "Licensed / authorised" | "Certified" | "Our partners";
  label: string;
  status: VerificationStatus;
  /** Official logo path + verification reference go here once the credential is confirmed. */
  logoSrc: string | null;
  reference: string | null;
}

export const accreditationSlots: AccreditationSlot[] = [
  { id: "membership", group: "Accredited member", label: "Industry association membership", status: "pending_verification", logoSrc: null, reference: null },
  { id: "license", group: "Licensed / authorised", label: "Travel agency licence", status: "pending_verification", logoSrc: null, reference: null },
  { id: "certification", group: "Certified", label: "Quality / security certification", status: "pending_verification", logoSrc: null, reference: null },
  { id: "partners", group: "Our partners", label: "Airline & supplier partners", status: "pending_verification", logoSrc: null, reference: null },
];

export const paymentMethodSlots: { id: string; label: string; status: VerificationStatus; logoSrc: string | null }[] = [
  { id: "cards", label: "Card payments", status: "pending_verification", logoSrc: null },
  { id: "mobile", label: "Mobile wallets", status: "pending_verification", logoSrc: null },
  { id: "bank", label: "Bank transfer", status: "pending_verification", logoSrc: null },
];
