export type ReferenceType = "ex-leaders" | "peers" | "all";

export interface ReferenceSearchRequest {
  linkedinUrl: string;
  referenceType: ReferenceType;
}

export interface ReferenceSearchResponse {
  success: boolean;
  message: string;
  data?: ReferenceResult[];
  meta?: {
    candidateName: string;
    targetCompanies: string[];
    totalFound: number;
    excluded: number;
    filteredByOverlap: number;
    companiesSearched: number;
    creditsUsed: number;
  };
}

export interface ReferenceResult {
  id: string;
  name: string;
  role: string;
  company: string;
  sourceCompany?: string;
  relationship: string;
  period: string;
  linkedinUrl?: string;
  score?: number;
  overlapMonths?: number;
  seniorityLevel?: string;
  reasoning?: string;
}

export interface SearchFormState {
  url: string;
  referenceType: ReferenceType;
  status: "idle" | "validating" | "processing" | "done" | "error";
  errorMessage?: string;
  results?: ReferenceResult[];
  meta?: ReferenceSearchResponse["meta"];
}
