import type { DateInfo, OverlapResult, WorkExperience } from "./types";

const MONTH_MAP: Record<string, number> = {
  jan: 1, january: 1, janeiro: 1,
  feb: 2, february: 2, fevereiro: 2,
  mar: 3, march: 3, março: 3, marco: 3,
  apr: 4, april: 4, abril: 4,
  may: 5, maio: 5,
  jun: 6, june: 6, junho: 6,
  jul: 7, july: 7, julho: 7,
  aug: 8, august: 8, agosto: 8,
  sep: 9, sept: 9, september: 9, setembro: 9,
  oct: 10, october: 10, outubro: 10,
  nov: 11, november: 11, novembro: 11,
  dec: 12, december: 12, dezembro: 12,
};

export function parseDateInfo(raw?: string): DateInfo | undefined {
  if (!raw || raw.trim() === "") return undefined;

  const cleaned = raw.trim().toLowerCase();

  const fullMatch = cleaned.match(/^(\w+)\s+(\d{4})$/);
  if (fullMatch) {
    const month = MONTH_MAP[fullMatch[1]];
    const year = parseInt(fullMatch[2], 10);
    if (month && year >= 1900 && year <= 2100) {
      return { year, month, raw };
    }
  }

  const yearOnly = cleaned.match(/^(\d{4})$/);
  if (yearOnly) {
    const year = parseInt(yearOnly[1], 10);
    if (year >= 1900 && year <= 2100) {
      return { year, raw };
    }
  }

  const isoMatch = cleaned.match(/^(\d{4})-(\d{1,2})/);
  if (isoMatch) {
    const year = parseInt(isoMatch[1], 10);
    const month = parseInt(isoMatch[2], 10);
    if (year >= 1900 && year <= 2100 && month >= 1 && month <= 12) {
      return { year, month, raw };
    }
  }

  const slashMatch = cleaned.match(/^(\d{1,2})\/(\d{4})$/);
  if (slashMatch) {
    const month = parseInt(slashMatch[1], 10);
    const year = parseInt(slashMatch[2], 10);
    if (year >= 1900 && year <= 2100 && month >= 1 && month <= 12) {
      return { year, month, raw };
    }
  }

  return undefined;
}

function dateToMonths(d: DateInfo, useEnd: boolean): number {
  if (d.month) {
    return d.year * 12 + d.month;
  }
  return useEnd ? d.year * 12 + 12 : d.year * 12 + 1;
}

function currentDateMonths(): number {
  const now = new Date();
  return now.getFullYear() * 12 + (now.getMonth() + 1);
}

const MONTH_NAMES_SHORT = [
  "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
  "Jul", "Ago", "Set", "Out", "Nov", "Dez",
];

function monthsToLabel(m: number): string {
  const month = m % 12 || 12;
  const year = (m - month) / 12;
  return `${MONTH_NAMES_SHORT[month - 1]} ${year}`;
}

export function calculateOverlap(
  targetExp: WorkExperience,
  candidateExp: WorkExperience
): OverlapResult {
  const tStart = targetExp.startDate;
  const tEnd = targetExp.isCurrent ? undefined : targetExp.endDate;
  const cStart = candidateExp.startDate;
  const cEnd = candidateExp.isCurrent ? undefined : candidateExp.endDate;

  if (!tStart || !cStart) {
    return {
      months: null,
      confirmed: false,
      reason: "Datas de início ausentes para um ou ambos os perfis.",
    };
  }

  const bothHaveMonths =
    tStart.month !== undefined &&
    cStart.month !== undefined &&
    (tEnd === undefined || tEnd?.month !== undefined) &&
    (cEnd === undefined || cEnd?.month !== undefined);

  if (!bothHaveMonths) {
    const tStartY = tStart.year;
    const tEndY = tEnd?.year ?? new Date().getFullYear();
    const cStartY = cStart.year;
    const cEndY = cEnd?.year ?? new Date().getFullYear();

    const overlapStartY = Math.max(tStartY, cStartY);
    const overlapEndY = Math.min(tEndY, cEndY);

    if (overlapEndY < overlapStartY) {
      return {
        months: 0,
        confirmed: false,
        reason: "Sem sobreposição de anos.",
      };
    }

    return {
      months: null,
      confirmed: false,
      reason:
        "Datas incompletas (sem mês). Sobreposição de anos detectada, mas não pode ser confirmada com precisão de 3 meses.",
    };
  }

  const now = currentDateMonths();
  const tStartM = dateToMonths(tStart, false);
  const tEndM = tEnd ? dateToMonths(tEnd, true) : now;
  const cStartM = dateToMonths(cStart, false);
  const cEndM = cEnd ? dateToMonths(cEnd, true) : now;

  const overlapStart = Math.max(tStartM, cStartM);
  const overlapEnd = Math.min(tEndM, cEndM);
  const months = Math.max(0, overlapEnd - overlapStart);

  if (months === 0) {
    return {
      months: 0,
      confirmed: true,
      reason: "Sem sobreposição de períodos na mesma empresa.",
    };
  }

  const periodStart = monthsToLabel(overlapStart);
  const periodEnd = overlapEnd === now ? "atual" : monthsToLabel(overlapEnd);
  const periodDescription = `${periodStart} - ${periodEnd}`;

  if (months < 3) {
    return {
      months,
      confirmed: true,
      reason: `Sobreposição de ${months} mês(es), abaixo do mínimo de 3 meses.`,
      periodDescription,
    };
  }

  return {
    months,
    confirmed: true,
    reason: `Sobreposição confirmada de ${months} meses (${periodDescription}).`,
    periodDescription,
  };
}

export const MIN_OVERLAP_MONTHS = 3;
