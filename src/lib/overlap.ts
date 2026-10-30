import type { ExperienceEntry } from "./linkedin-types";

interface YearMonth {
  year: number;
  month: number;
}

function parseYearMonth(ym: string): YearMonth | null {
  const match = ym.match(/^(\d{4})-(\d{2})$/);
  if (!match) return null;
  return { year: parseInt(match[1]), month: parseInt(match[2]) };
}

function toMonthIndex(ym: YearMonth): number {
  return ym.year * 12 + ym.month;
}

function currentYearMonth(): YearMonth {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

export function calculateOverlapMonths(
  aStart: string | null,
  aEnd: string | null,
  bStart: string | null,
  bEnd: string | null,
): number {
  if (!aStart || !bStart) return 0;

  const as = parseYearMonth(aStart);
  const bs = parseYearMonth(bStart);
  if (!as || !bs) return 0;

  const ae = aEnd ? parseYearMonth(aEnd) : currentYearMonth();
  const be = bEnd ? parseYearMonth(bEnd) : currentYearMonth();
  if (!ae || !be) return 0;

  const overlapStart = Math.max(toMonthIndex(as), toMonthIndex(bs));
  const overlapEnd = Math.min(toMonthIndex(ae), toMonthIndex(be));

  return Math.max(0, overlapEnd - overlapStart + 1);
}

export interface SharedCompanyOverlap {
  companyId: string;
  companyName: string;
  overlapMonths: number;
  candidateRole: string;
  candidateStart: string | null;
  candidateEnd: string | null;
  referenceRole: string;
  referenceStart: string | null;
  referenceEnd: string | null;
}

export function findSharedCompanyOverlaps(
  candidateExperience: ExperienceEntry[],
  referenceExperience: ExperienceEntry[],
): SharedCompanyOverlap[] {
  const overlaps: SharedCompanyOverlap[] = [];

  for (const ce of candidateExperience) {
    const ceId = ce.company.urn;
    if (!ceId) continue;

    for (const re of referenceExperience) {
      const reId = re.company.urn;
      if (!reId || ceId !== reId) continue;

      const months = calculateOverlapMonths(
        ce.startDate,
        ce.endDate,
        re.startDate,
        re.endDate,
      );

      if (months > 0) {
        overlaps.push({
          companyId: ceId,
          companyName: ce.company.name,
          overlapMonths: months,
          candidateRole: ce.position,
          candidateStart: ce.startDate,
          candidateEnd: ce.endDate,
          referenceRole: re.position,
          referenceStart: re.startDate,
          referenceEnd: re.endDate,
        });
      }
    }
  }

  overlaps.sort((a, b) => b.overlapMonths - a.overlapMonths);
  return overlaps;
}

export function bestOverlapAtCompany(
  candidateExperience: ExperienceEntry[],
  referenceExperience: ExperienceEntry[],
  companyUrn: string,
): SharedCompanyOverlap | null {
  const all = findSharedCompanyOverlaps(candidateExperience, referenceExperience);
  return all.find((o) => o.companyId === companyUrn) ?? null;
}

export function calculateTotalOverlapAtCompany(
  candidateExperience: ExperienceEntry[],
  referenceExperience: ExperienceEntry[],
  companyUrn: string,
): number {
  const candAtCo = candidateExperience.filter((e) => e.company.urn === companyUrn);
  const refAtCo = referenceExperience.filter((e) => e.company.urn === companyUrn);
  if (candAtCo.length === 0 || refAtCo.length === 0) return 0;

  const candMonths = new Set<number>();
  const refMonths = new Set<number>();
  const now = currentYearMonth();

  for (const e of candAtCo) {
    if (!e.startDate) continue;
    const s = parseYearMonth(e.startDate);
    if (!s) continue;
    const end = e.endDate ? parseYearMonth(e.endDate) : now;
    if (!end) continue;
    for (let m = toMonthIndex(s); m <= toMonthIndex(end); m++) {
      candMonths.add(m);
    }
  }

  for (const e of refAtCo) {
    if (!e.startDate) continue;
    const s = parseYearMonth(e.startDate);
    if (!s) continue;
    const end = e.endDate ? parseYearMonth(e.endDate) : now;
    if (!end) continue;
    for (let m = toMonthIndex(s); m <= toMonthIndex(end); m++) {
      refMonths.add(m);
    }
  }

  let count = 0;
  for (const m of candMonths) {
    if (refMonths.has(m)) count++;
  }
  return count;
}
