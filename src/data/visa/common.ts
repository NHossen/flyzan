import type { TitledText } from "@/types";
import type { SourceLink, TouristVisaInfo } from "./types";

/** Core documents that almost every student visa file needs. Country pages add their own on top. */
export const CORE_STUDY_DOCUMENTS = [
  "Passport with enough validity beyond your course end date and blank pages",
  "Offer letter or admission confirmation from the institution",
  "Academic transcripts and certificates (certified or translated where asked)",
  "English-language test result or the institution's accepted alternative",
  "Statement of purpose, study plan and CV that match your application",
  "Proof of funds and, if a sponsor pays, the sponsor's identity and income documents",
  "Passport-style photographs to the destination's exact specification",
  "Medical or police certificates only if the authority asks for them",
];

/** Core documents for a visitor visa. */
export const CORE_TOURIST_DOCUMENTS = [
  "Passport with enough validity and blank pages",
  "Completed application form or online application confirmation",
  "Recent photographs to the destination's specification",
  "Bank statements and income proof that show you can fund the trip",
  "Itinerary and accommodation details for your dates",
  "Proof of ties to your home country, such as an employment or study letter",
  "Travel medical insurance where the destination requires it",
];

/** Honest, destination-neutral answers reused on every page. */
export const NO_GUARANTEE =
  "No. Visa decisions are made only by the immigration authority. Flyzan Holidays helps you prepare a clear, complete and truthful application, but cannot guarantee approval, fees or timelines.";

/** Schengen short-stay (Type C) tourist visas follow one shared rulebook. Only the details below differ per country. */
export function schengenTourist(args: {
  country: string;
  authority: string;
  extraDocs?: string[];
  extraWatch?: string[];
  links: SourceLink[];
}): TouristVisaInfo {
  const { country, authority, extraDocs = [], extraWatch = [], links } = args;
  const steps: TitledText[] = [
    { title: "Confirm the right embassy", text: `Apply to ${country} if it is your main destination (the country where you will spend the most days). If the stays are equal, apply to the country of first entry.` },
    { title: "Check the earliest and latest dates", text: "Schengen visa applications are usually accepted within a window before travel. Check the official page for the current window and book your appointment early in peak season." },
    { title: "Prepare a consistent file", text: "Your itinerary, accommodation, insurance and funds must tell one clear story. Avoid non-refundable tickets until the visa is issued." },
    { title: "Attend the appointment", text: "Submit the form and documents at the embassy, consulate or visa application centre and give biometrics (fingerprints and photo) if you have not given them recently." },
    { title: "Track the decision", text: "Keep your receipt or tracking number. Only the issuing authority can confirm the outcome and the validity granted." },
  ];
  return {
    visaName: "Schengen short-stay visa (Type C)",
    authority,
    applyVia: `${country}'s embassy, consulate or authorised visa application centre in your country of residence`,
    intro: `A Schengen short-stay visa lets you visit ${country} and the other Schengen states for tourism or family visits within the validity and number of days the authority grants.`,
    steps,
    documents: [
      `Travel medical insurance that meets Schengen requirements and covers your whole stay`,
      `Hotel bookings or an invitation / host details for ${country}`,
      "Day-by-day itinerary and flight reservation (a reservation, not a paid ticket, where the embassy allows it)",
      "Recent bank statements and salary or business proof for the funds you will use",
      ...extraDocs,
    ],
    stay: "A short-stay visa covers visits of limited duration inside the Schengen Area. The exact days and validity are decided by the authority and printed on your visa sticker.",
    watchOuts: [
      "Applying to the wrong Schengen country for your main destination",
      "Hotel, flight and insurance dates that do not match the dates on the form",
      "Bank statements with unexplained large deposits shortly before applying",
      "Weak proof that you will return home, such as no job, study or family ties",
      ...extraWatch,
    ],
    links,
  };
}
