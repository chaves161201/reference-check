export interface DensityInfo {
  companySize: number | null;
  modifier: number;
  applied: boolean;
}

export function calculateDensityModifier(
  companySize: number | null,
  evidenceTier: number,
): DensityInfo {
  if (companySize === null || companySize <= 0) {
    return { companySize, modifier: 1.0, applied: false };
  }

  if (evidenceTier >= 4) {
    return { companySize, modifier: 1.0, applied: false };
  }

  let modifier: number;
  if (companySize <= 10) modifier = 1.25;
  else if (companySize <= 30) modifier = 1.15;
  else if (companySize <= 100) modifier = 1.05;
  else if (companySize <= 500) modifier = 1.0;
  else if (companySize <= 2000) modifier = 0.9;
  else if (companySize <= 8000) modifier = 0.8;
  else modifier = 0.75;

  return { companySize, modifier, applied: true };
}
