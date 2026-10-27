export type ReferenceType = "ex-leaders" | "peers" | "all";

export type EvidenceType = "verified" | "inferred";

export interface Evidence {
  fact: string;
  type: EvidenceType;
}

export type RelationshipClassification =
  | "same-company"
  | "leadership-title";

export interface ReferenceSearchRequest {
  linkedinUrl: string;
  referenceType: ReferenceType;
}

export interface ReferenceSearchResponse {
  success: boolean;
  message: string;
  profileName?: string;
  data?: ReferenceResult[];
  limitations?: string[];
}

export interface ReferenceResult {
  id: string;
  name: string;
  headline: string;
  company: string;
  classification: RelationshipClassification;
  classificationLabel: string;
  targetPeriod: string;
  evidences: Evidence[];
  linkedinUrl?: string;
}

export interface SearchFormState {
  url: string;
  referenceType: ReferenceType;
  status: "idle" | "validating" | "processing" | "done" | "error";
  errorMessage?: string;
  profileName?: string;
  results?: ReferenceResult[];
  limitations?: string[];
}
