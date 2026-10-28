import { NextRequest, NextResponse } from "next/server";
import type { ReferenceSearchRequest, ReferenceSearchResponse } from "@/lib/types";
import { validateLinkedInUrl } from "@/lib/validation";
import { excludeCurrentCoworkers } from "@/lib/filters";
import { excludeSelf } from "@/lib/filters";
import { runPipeline } from "@/lib/pipeline";
import { buildSearchParams, apiResponseToReferenceCandidate } from "@/lib/discovery";
import type { CompanyIdentifier, ReferenceCandidate, CandidateProfile } from "@/lib/linkedin-types";
import { extractCurrentCompany } from "@/lib/linkedin-types";

export async function POST(request: NextRequest) {
  let body: ReferenceSearchRequest;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Requisição inválida." } satisfies ReferenceSearchResponse,
      { status: 400 }
    );
  }

  const validation = validateLinkedInUrl(body.linkedinUrl);
  if (!validation.valid) {
    return NextResponse.json(
      { success: false, message: validation.error! } satisfies ReferenceSearchResponse,
      { status: 422 }
    );
  }

  const validTypes = ["ex-leaders", "peers", "all"];
  if (!validTypes.includes(body.referenceType)) {
    return NextResponse.json(
      { success: false, message: "Tipo de referência inválido." } satisfies ReferenceSearchResponse,
      { status: 422 }
    );
  }

  // Pipeline completo (HDW nao conectado ainda):
  // 1. fetchCandidateProfile(body.linkedinUrl) -> CandidateProfile
  // 2. Para cada empresa anterior do candidato:
  //    a. searchParams = buildSearchParams([companyId])  <-- usa any_company_id
  //    b. hdwResults = executeSearch(searchParams)
  //    c. references = hdwResults.map(apiResponseToReferenceCandidate)
  // 3. result = runPipeline(candidate, references, targetCompanyUrn)
  //    Internamente: excludeSelf -> excludeCurrentCoworkers (RN-001) -> overlap >= 3m -> relationship -> score
  // 4. return result.scored mapped to ReferenceResult[]

  const stubCandidate: CandidateProfile = {
    urn: "",
    name: "",
    url: body.linkedinUrl,
    currentCompany: null,
    experience: [],
  };
  const stubReferences: ReferenceCandidate[] = [];
  const pipelineResult = runPipeline(stubCandidate, stubReferences, "");

  void pipelineResult;

  await new Promise((resolve) => setTimeout(resolve, 1500));

  return NextResponse.json({
    success: true,
    message: "Pesquisa real ainda não conectada. Integração em desenvolvimento.",
    data: [],
  } satisfies ReferenceSearchResponse);
}
