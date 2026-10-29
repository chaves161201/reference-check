import { NextRequest, NextResponse } from "next/server";
import type {
  ReferenceSearchRequest,
  ReferenceSearchResponse,
  ReferenceResult,
} from "@/lib/types";
import { validateLinkedInUrl } from "@/lib/validation";
import { runPipeline, type ScoredReference } from "@/lib/pipeline";
import {
  hdwProfileToCandidateProfile,
  apiResponseToReferenceCandidate,
} from "@/lib/discovery";
import { fetchProfile, searchByCompany, HdwError } from "@/lib/hdw-client";
import type {
  ExperienceEntry,
  ReferenceCandidate,
} from "@/lib/linkedin-types";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = Number(process.env.RATE_LIMIT) || 5;
export const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  bucket.count++;
  return bucket.count > RATE_MAX_REQUESTS;
}

interface PreviousCompany {
  urn: string;
  name: string;
}

function extractAllPreviousCompanies(
  experience: ExperienceEntry[],
  currentCompanyUrn: string | null,
): PreviousCompany[] {
  const seen = new Set<string>();
  const companies: PreviousCompany[] = [];

  for (const e of experience) {
    if (e.endDate === null) continue;
    if (!e.company.urn || e.company.urn === currentCompanyUrn) continue;
    if (seen.has(e.company.urn)) continue;
    seen.add(e.company.urn);
    companies.push({ urn: e.company.urn, name: e.company.name });
  }

  return companies;
}

function scoredToResult(
  sr: ScoredReference,
  sourceCompany?: string,
): ReferenceResult {
  return {
    id: sr.candidate.urn || sr.candidate.url,
    name: sr.candidate.name,
    role: sr.relationship.referenceRole || "",
    company: sr.relationship.sharedCompany || "",
    sourceCompany,
    relationship: sr.relationship.type,
    period:
      sr.relationship.overlapMonths > 0
        ? `${sr.relationship.overlapMonths} meses de sobreposição`
        : "",
    linkedinUrl: sr.candidate.url || undefined,
    score: sr.score,
    overlapMonths: sr.relationship.overlapMonths,
    seniorityLevel: sr.relationship.seniorityLevel,
    reasoning: sr.relationship.reasoning,
  };
}

function deduplicateReferences(
  refs: ReferenceCandidate[],
): ReferenceCandidate[] {
  const seen = new Set<string>();
  return refs.filter((r) => {
    const key = r.urn || r.url;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        success: false,
        message: "Muitas requisições. Tente novamente em 1 minuto.",
      } satisfies ReferenceSearchResponse,
      { status: 429 },
    );
  }

  let body: ReferenceSearchRequest;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Requisição inválida.",
      } satisfies ReferenceSearchResponse,
      { status: 400 },
    );
  }

  const validation = validateLinkedInUrl(body.linkedinUrl);
  if (!validation.valid) {
    return NextResponse.json(
      {
        success: false,
        message: validation.error!,
      } satisfies ReferenceSearchResponse,
      { status: 422 },
    );
  }

  const validTypes = ["ex-leaders", "peers", "all"];
  if (!validTypes.includes(body.referenceType)) {
    return NextResponse.json(
      {
        success: false,
        message: "Tipo de referência inválido.",
      } satisfies ReferenceSearchResponse,
      { status: 422 },
    );
  }

  try {
    const hdwProfile = await fetchProfile(body.linkedinUrl);
    const candidate = hdwProfileToCandidateProfile(hdwProfile);

    const previousCompanies = extractAllPreviousCompanies(
      candidate.experience,
      candidate.currentCompany?.urn ?? null,
    );

    if (previousCompanies.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Nenhuma empresa anterior encontrada no perfil. Necessário pelo menos uma experiência encerrada com URN.",
        } satisfies ReferenceSearchResponse,
        { status: 422 },
      );
    }

    let allResults: ReferenceResult[] = [];
    let totalFound = 0;
    let totalExcluded = 0;
    let totalFilteredByOverlap = 0;
    const companyNames: string[] = [];
    // 1 credit for fetchProfile + 1 per company search
    let creditsUsed = 1;

    for (const company of previousCompanies) {
      const companyIdNumeric = company.urn.replace("company:", "");
      const hdwResults = await searchByCompany(companyIdNumeric);
      creditsUsed += 1;
      totalFound += hdwResults.length;
      companyNames.push(company.name);

      const references = hdwResults.map(apiResponseToReferenceCandidate);

      const pipelineResult = runPipeline(
        candidate,
        references,
        company.urn,
      );

      totalExcluded += pipelineResult.excluded.length;
      totalFilteredByOverlap += pipelineResult.filteredByOverlap.length;

      let scored = pipelineResult.scored;
      if (body.referenceType === "ex-leaders") {
        scored = scored.filter(
          (s) => s.relationship.type === "possible_leadership",
        );
      } else if (body.referenceType === "peers") {
        scored = scored.filter(
          (s) => s.relationship.type === "operational_overlap",
        );
      }

      const results = scored.map((sr) => scoredToResult(sr, company.name));
      allResults.push(...results);
    }

    // Deduplicate by id (same person found at multiple companies), keep highest score
    const byId = new Map<string, ReferenceResult>();
    for (const r of allResults) {
      const existing = byId.get(r.id);
      if (!existing || (r.score ?? 0) > (existing.score ?? 0)) {
        byId.set(r.id, r);
      }
    }
    allResults = Array.from(byId.values());
    allResults.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));

    return NextResponse.json({
      success: true,
      message: `${allResults.length} referência(s) encontrada(s) em ${previousCompanies.length} empresa(s).`,
      data: allResults,
      meta: {
        candidateName: candidate.name,
        targetCompanies: companyNames,
        totalFound,
        excluded: totalExcluded,
        filteredByOverlap: totalFilteredByOverlap,
        companiesSearched: previousCompanies.length,
        creditsUsed,
      },
    } satisfies ReferenceSearchResponse);
  } catch (error) {
    if (error instanceof HdwError) {
      const status =
        error.status >= 400 && error.status < 600 ? error.status : 502;
      return NextResponse.json(
        {
          success: false,
          message: `Erro na API de dados: ${error.message}`,
        } satisfies ReferenceSearchResponse,
        { status },
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Erro interno ao processar a busca.",
      } satisfies ReferenceSearchResponse,
      { status: 500 },
    );
  }
}
