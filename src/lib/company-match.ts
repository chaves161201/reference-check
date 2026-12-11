import type { CompanyIdentifier } from "./linkedin-types";

const MIN_NAME_LENGTH_FOR_MATCH = 8;

/**
 * Relaxed company matching: checks name/alias even when URNs differ.
 * Use for functional fit matching, NOT for RN-001 security exclusion.
 * The API can return different URNs for the same company in different profiles.
 */
export function isSameCompanyRelaxed(
  a: CompanyIdentifier | null,
  b: CompanyIdentifier | null,
): boolean {
  if (a === null || b === null) return false;

  if (a.urn && b.urn && a.urn === b.urn) return true;

  if (a.alias && b.alias && a.alias === b.alias) return true;

  const nameA = normalizeCompanyName(a.name);
  const nameB = normalizeCompanyName(b.name);

  if (!nameA || !nameB) return false;
  if (nameA === nameB) return true;
  if (nameA.includes(nameB) || nameB.includes(nameA)) {
    const shorterLen = Math.min(nameA.length, nameB.length);
    const longerLen = Math.max(nameA.length, nameB.length);
    if (shorterLen / longerLen >= 0.6) return true;
  }

  return false;
}

function normalizeCompanyName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

/**
 * Returns true if both identifiers refer to the same company,
 * false if they are definitely different, or null if it cannot be determined.
 */
export function isSameCompany(
  a: CompanyIdentifier | null,
  b: CompanyIdentifier | null,
): boolean | null {
  if (a === null || b === null) return null;

  const bothUrns = Boolean(a.urn) && Boolean(b.urn);
  if (bothUrns) {
    if (a.urn === b.urn) return true;
    // URNs differ: check if names still match (API returns inconsistent URNs)
    const na = normalizeCompanyName(a.name);
    const nb = normalizeCompanyName(b.name);
    if (na && nb && na === nb) return null;
    return false;
  }

  if (a.alias && b.alias) {
    if (a.alias === b.alias) return true;
  }

  const nameA = normalizeCompanyName(a.name);
  const nameB = normalizeCompanyName(b.name);

  if (!nameA || !nameB) return null;

  const hasAnyUrn = Boolean(a.urn) || Boolean(b.urn);
  const shorterLen = Math.min(nameA.length, nameB.length);

  if (!hasAnyUrn && shorterLen < MIN_NAME_LENGTH_FOR_MATCH) {
    return null;
  }

  if (nameA === nameB) return true;

  if (nameA.includes(nameB) || nameB.includes(nameA)) {
    const longerLen = Math.max(nameA.length, nameB.length);
    if (shorterLen / longerLen >= 0.6) return true;
  }

  return false;
}
