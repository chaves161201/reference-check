import type {
  CompanyIdentifier,
  ReferenceCandidate,
  FilterResult,
} from "./linkedin-types";
import { isSameCompany } from "./company-match";

/**
 * Mandatory exclusion filter: removes anyone currently working at the
 * candidate's current company. Must run BEFORE scoring, ranking or
 * relationship classification.
 *
 * Rules:
 * - Confirmed current coworker -> excluded always, no exceptions.
 * - Ambiguous (cannot determine current company) -> excluded.
 * - Confirmed ex-employee (has endDate) -> eligible.
 */
export function excludeCurrentCoworkers(
  candidateCurrentCompany: CompanyIdentifier | null,
  references: ReferenceCandidate[],
): FilterResult {
  const accepted: FilterResult["accepted"] = [];
  const excluded: FilterResult["excluded"] = [];

  for (const ref of references) {
    const reason = shouldExclude(candidateCurrentCompany, ref);
    if (reason) {
      excluded.push({ candidate: ref, reason });
    } else {
      accepted.push(ref);
    }
  }

  return { accepted, excluded };
}

function shouldExclude(
  candidateCompany: CompanyIdentifier | null,
  ref: ReferenceCandidate,
): "current_coworker" | "ambiguous_current_company" | null {
  if (candidateCompany === null) return null;

  if (ref.currentCompany === null) {
    const hasAnyExperience = ref.experience.length > 0;
    const allEnded = ref.experience.every((e) => e.endDate !== null);
    if (hasAnyExperience && allEnded) return null;
    return "ambiguous_current_company";
  }

  const match = isSameCompany(candidateCompany, ref.currentCompany);

  if (match === true) return "current_coworker";
  if (match === null) return "ambiguous_current_company";

  return null;
}
