export type ReferenceType = "ex-leaders" | "peers" | "all";

export interface ReferenceSearchRequest {
  linkedinUrl: string;
  referenceType: ReferenceType;
}

export interface ReferenceSearchResponse {
  success: boolean;
  message: string;
  profileName?: string;
  data?: ReferenceResult[];
}

export interface ReferenceResult {
  id: string;
  name: string;
  role: string;
  company: string;
  relationship: string;
  period: string;
  linkedinUrl?: string;
}

export interface SearchFormState {
  url: string;
  referenceType: ReferenceType;
  status: "idle" | "validating" | "processing" | "done" | "error";
  errorMessage?: string;
  profileName?: string;
  results?: ReferenceResult[];
}
