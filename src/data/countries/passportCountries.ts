import { slugify } from "@/lib/utils/cn";

/** Nationality options for the passport selector. ISO 3166-1 alpha-2 codes. */
const raw: [string, string][] = [
  ["Afghanistan", "AF"], ["Australia", "AU"], ["Bahrain", "BH"], ["Bangladesh", "BD"], ["Bhutan", "BT"], ["Brazil", "BR"],
  ["Brunei", "BN"], ["Cambodia", "KH"], ["Canada", "CA"], ["China", "CN"], ["Egypt", "EG"], ["Ethiopia", "ET"],
  ["France", "FR"], ["Germany", "DE"], ["Ghana", "GH"], ["India", "IN"], ["Indonesia", "ID"], ["Iran", "IR"],
  ["Iraq", "IQ"], ["Ireland", "IE"], ["Italy", "IT"], ["Japan", "JP"], ["Jordan", "JO"], ["Kenya", "KE"],
  ["Kuwait", "KW"], ["Lebanon", "LB"], ["Malaysia", "MY"], ["Maldives", "MV"], ["Morocco", "MA"], ["Myanmar", "MM"],
  ["Nepal", "NP"], ["Netherlands", "NL"], ["New Zealand", "NZ"], ["Nigeria", "NG"], ["Oman", "OM"], ["Pakistan", "PK"],
  ["Philippines", "PH"], ["Qatar", "QA"], ["Russia", "RU"], ["Saudi Arabia", "SA"], ["Singapore", "SG"], ["South Africa", "ZA"],
  ["South Korea", "KR"], ["Spain", "ES"], ["Sri Lanka", "LK"], ["Sudan", "SD"], ["Sweden", "SE"], ["Syria", "SY"],
  ["Tanzania", "TZ"], ["Thailand", "TH"], ["Turkey", "TR"], ["Uganda", "UG"], ["United Arab Emirates", "AE"],
  ["United Kingdom", "GB"], ["United States", "US"], ["Uzbekistan", "UZ"], ["Vietnam", "VN"], ["Yemen", "YE"],
];

export interface PassportCountry {
  slug: string;
  name: string;
  code: string;
}

export const passportCountries: PassportCountry[] = raw.map(([name, code]) => ({ slug: slugify(name), name, code }));

export function getPassportCountry(slug: string | null | undefined): PassportCountry | undefined {
  if (!slug) return undefined;
  return passportCountries.find((c) => c.slug === slug);
}
