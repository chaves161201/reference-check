import type { CompanyIdentifier } from "./linkedin-types";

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

  if (a.urn && b.urn && a.urn === b.urn) return true;

  if (a.alias && b.alias && a.alias === b.alias) return true;

  const nameA = normalizeCompanyName(a.name);
  const nameB = normalizeCompanyName(b.name);

  if (!nameA || !nameB) return null;

  if (nameA === nameB) return true;

  if (nameA.includes(nameB) || nameB.includes(nameA)) {
    const shorter = Math.min(nameA.length, nameB.length);
    const longer = Math.max(nameA.length, nameB.length);
    if (shorter / longer >= 0.6) return true;
  }

  return false;
}
