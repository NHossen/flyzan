import type { TitledText } from "@/types";

export interface SourceLink {
  label: string;
  url: string;
}

export interface Scholarship {
  name: string;
  /** Study level(s) the award is usually offered for. */
  level: string;
  provider: string;
  /** What it generally covers. Never a fixed amount: awards change every year. */
  covers: string;
  /** Optional eligibility / how-to-apply hint. */
  note?: string;
  url: string;
}

export interface StudyVisaInfo {
  visaName: string;
  authority: string;
  /** Where / how the application is usually lodged. */
  applyVia: string;
  intro: string;
  steps: TitledText[];
  /** Documents specific to this destination (core documents are added by the template). */
  documents: string[];
  funds: string;
  language: string;
  intakes: string;
  work: string;
  watchOuts: string[];
  links: SourceLink[];
}

export interface TouristVisaInfo {
  visaName: string;
  authority: string;
  applyVia: string;
  intro: string;
  steps: TitledText[];
  documents: string[];
  stay: string;
  watchOuts: string[];
  links: SourceLink[];
}

export interface ApplicationCountry {
  slug: string;
  name: string;
  code: string;
  region: string;
  /** One-line positioning used on cards, search and the study-abroad page. */
  blurb: string;
  whyStudy: string[];
  study: StudyVisaInfo;
  scholarships: Scholarship[];
  tourist: TouristVisaInfo;
}
