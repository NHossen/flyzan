import { canada, unitedStates, australia } from "./worldB";
import { serbia, ireland, unitedKingdom } from "./worldA";
import { hungary, netherlands, germany, france } from "./europeA";
import { finland, sweden, denmark, poland, lithuania, italy } from "./europeB";
import { czechRepublic, bulgaria, romania, latvia, malta, cyprus } from "./europeC";
import { newZealand, japan, southKorea, malaysia } from "./asiaPacific";
import type { ApplicationCountry } from "./types";

export * from "./types";
export { CORE_STUDY_DOCUMENTS, CORE_TOURIST_DOCUMENTS, NO_GUARANTEE } from "./common";

/**
 * The destinations that get a student-visa page, a tourist-visa page and a scholarship section.
 * Order = display order in menus and hubs: the four most requested first.
 */
export const applicationCountries: ApplicationCountry[] = [
  hungary, canada, netherlands, unitedStates,
  unitedKingdom, australia, germany, ireland, france,
  finland, sweden, denmark, newZealand, japan,
  southKorea, malaysia, poland, lithuania, italy, serbia,
  czechRepublic, bulgaria, romania, latvia, malta, cyprus,
];

export const DATA_REVIEWED = "2026-12-12";

export function getApplicationCountry(slug: string): ApplicationCountry | undefined {
  return applicationCountries.find((c) => c.slug === slug);
}
